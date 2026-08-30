import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { createInvoice, createPayment, updateInvoice } from "../services/billing";
import { getPatients } from "../services/patients";
import { getApiError, getList } from "../utils/apiError";
import { patientLabel } from "../utils/labels";
import "../styles/billingPayment.css";

function BillingPayment() {
  const { user } = useAuth();

  // Wizard state
  const [currentStep, setCurrentStep] = useState(1);
  const [isSummaryOpen, setIsSummaryOpen] = useState(true);
  const [bootLoading, setBootLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [completedData, setCompletedData] = useState(null);

  // Available patients from API
  const [patients, setPatients] = useState([]);

  // Form State
  const [form, setForm] = useState({
    // Step 1: Bill & Services
    patientId: "",
    consultationFee: 500,
    labCharges: 0,
    medicineCharges: 0,
    taxRate: 5, // 5% GST
    notes: "",

    // Step 2: Patient & Contact Details
    title: "Mr",
    firstName: "",
    lastName: "",
    dob: "1995-05-15",
    bloodGroup: "O+",
    email: "",
    confirmEmail: "",
    countryCode: "+91 (India)",
    phone: "",
    hasEmergencyContact: false,
    emergencyName: "",
    emergencyPhone: "",

    // Step 2: Payment Method
    paymentMethod: "upi", // upi | card | cash | netbanking
    upiId: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    bankName: "State Bank of India",
  });

  // Calculate live financial totals
  const subtotal = useMemo(() => {
    const a = Number(form.consultationFee) || 0;
    const b = Number(form.labCharges) || 0;
    const c = Number(form.medicineCharges) || 0;
    return a + b + c;
  }, [form.consultationFee, form.labCharges, form.medicineCharges]);

  const taxAmount = useMemo(() => {
    return Math.round((subtotal * (Number(form.taxRate) || 0)) / 100);
  }, [subtotal, form.taxRate]);

  const grandTotal = useMemo(() => {
    return subtotal + taxAmount;
  }, [subtotal, taxAmount]);

  // Load patients on mount
  useEffect(() => {
    getPatients()
      .then((res) => {
        const list = getList(res.data);
        setPatients(list);

        // Auto-select if logged in user is a patient or if list has patients
        if (list.length > 0) {
          const matched = user
            ? list.find((p) => p.user?.id === user.id || p.user?.username === user.username)
            : null;
          const target = matched || list[0];

          selectPatient(target);
        }
      })
      .catch((err) => setError(getApiError(err, "Could not load patients list.")))
      .finally(() => setBootLoading(false));
  }, [user]);

  // Populate patient information
  const selectPatient = (p) => {
    if (!p) return;
    const u = p.user || {};
    setForm((prev) => ({
      ...prev,
      patientId: p.id,
      firstName: u.first_name || p.first_name || (u.username ? u.username.split("_")[0] : "Patient"),
      lastName: u.last_name || p.last_name || "",
      email: u.email || `${u.username || "patient"}@hospital.com`,
      confirmEmail: u.email || `${u.username || "patient"}@hospital.com`,
      phone: p.emergency_contact_number || u.phone || "9876543210",
      bloodGroup: p.blood_group || "O+",
      emergencyName: p.emergency_contact_name || "",
      emergencyPhone: p.emergency_contact_number || "",
    }));
  };

  const handlePatientSelectChange = (e) => {
    const id = e.target.value;
    const found = patients.find((p) => String(p.id) === String(id));
    if (found) {
      selectPatient(found);
    } else {
      setForm((prev) => ({ ...prev, patientId: id }));
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Step 1 Validation & Proceed
  const handleProceedToStep2 = () => {
    setError("");
    if (!form.patientId) {
      setError("Please select a patient to generate the bill.");
      return;
    }
    if (grandTotal <= 0) {
      setError("Please enter valid service charges (total must be greater than ₹0).");
      return;
    }
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Step 2 Validation & Proceed
  const handleProceedToStep3 = () => {
    setError("");
    if (!form.firstName.trim()) {
      setError("Please enter the patient's first name.");
      return;
    }
    if (!form.phone.trim()) {
      setError("Please enter a valid mobile contact number.");
      return;
    }
    if (form.email && form.confirmEmail && form.email !== form.confirmEmail) {
      setError("Email addresses do not match. Please verify.");
      return;
    }
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Step 3 Final Bill Generation & Payment
  const handleConfirmAndPay = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    const patientFullName = `${form.title ? form.title + ". " : ""}${form.firstName} ${form.lastName}`.trim();

    try {
      // 1. Create Invoice in backend
      const { data: invoice } = await createInvoice({
        patient: Number(form.patientId),
        description: `Hospital Services (${patientFullName}): Consult ₹${form.consultationFee}, Lab ₹${form.labCharges}, Pharmacy ₹${form.medicineCharges}`,
        amount: subtotal,
        tax: taxAmount,
        total_amount: grandTotal,
        status: "unpaid",
      });

      // 2. Map Payment Method to backend choices
      const methodChoice =
        form.paymentMethod === "upi"
          ? "upi"
          : form.paymentMethod === "card"
          ? "card"
          : form.paymentMethod === "cash"
          ? "cash"
          : "gateway";

      // 3. Record Payment
      const { data: payment } = await createPayment({
        invoice: invoice.id,
        amount_paid: grandTotal,
        method: methodChoice,
        gateway_transaction_id: `TXN-${Date.now().toString().slice(-8)}`,
      });

      // 4. Mark Invoice as Paid
      await updateInvoice(invoice.id, { status: "paid" });

      setCompletedData({
        invoice,
        payment,
        patientName: patientFullName,
        date: new Date().toLocaleString(),
        method: form.paymentMethod.toUpperCase(),
        total: grandTotal,
      });

      setSuccess("Bill successfully generated & payment confirmed!");
    } catch (err) {
      setError(getApiError(err, "Payment processing failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  // Reset to create another bill
  const handleReset = () => {
    setCompletedData(null);
    setCurrentStep(1);
    setSuccess("");
    setError("");
    setForm((prev) => ({
      ...prev,
      consultationFee: 500,
      labCharges: 0,
      medicineCharges: 0,
      notes: "",
    }));
  };

  return (
    <div className="billing-payment-page">
      <div className="billing-wizard-container">
        {/* Brand / Header */}
        <div className="wizard-header">
          <h1>Hospital Billing & Payment</h1>
          <p>Generate consultation & clinical invoices and process secure patient payments</p>
        </div>

        {/* 1. Stepper Progress Bar (1 -> 2 -> 3) */}
        {!completedData && (
          <div className="stepper-container">
            <div className="stepper-bar">
              {/* Step 1 */}
              <button
                type="button"
                className={`stepper-step ${currentStep === 1 ? "active" : currentStep > 1 ? "completed" : ""}`}
                onClick={() => setCurrentStep(1)}
              >
                <div className="step-circle">{currentStep > 1 ? "✓" : "1"}</div>
                <span className="step-label">1. Bill & Services</span>
              </button>

              <div className={`stepper-line ${currentStep > 1 ? "completed" : ""}`} />

              {/* Step 2 */}
              <button
                type="button"
                className={`stepper-step ${currentStep === 2 ? "active" : currentStep > 2 ? "completed" : ""}`}
                onClick={() => (currentStep > 2 ? setCurrentStep(2) : null)}
              >
                <div className="step-circle">{currentStep > 2 ? "✓" : "2"}</div>
                <span className="step-label">2. Patient & Payment</span>
              </button>

              <div className={`stepper-line ${currentStep > 2 ? "completed" : ""}`} />

              {/* Step 3 */}
              <button
                type="button"
                className={`stepper-step ${currentStep === 3 ? "active" : ""}`}
              >
                <div className="step-circle">3</div>
                <span className="step-label">3. Review & Pay</span>
              </button>
            </div>
          </div>
        )}

        {/* 2. Collapsible Bill Summary Card (Like Reference Image) */}
        {!completedData && (
          <div className="bill-summary-card">
            <div
              className="bill-summary-header"
              onClick={() => setIsSummaryOpen(!isSummaryOpen)}
            >
              <h3>
                📋 Bill & Booking Summary
              </h3>
              <span className={`bill-summary-toggle ${isSummaryOpen ? "open" : ""}`}>
                ▼
              </span>
            </div>

            {isSummaryOpen && (
              <div className="bill-summary-content">
                <div className="bill-summary-meta">
                  <div>
                    <span>Patient: </span>
                    <strong>{form.firstName ? `${form.title}. ${form.firstName} ${form.lastName}` : "Select Patient"}</strong>
                  </div>
                  <div>
                    <span>Date: </span>
                    <strong>{new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</strong>
                  </div>
                </div>

                <div className="bill-summary-total-row">
                  <span className="bill-summary-total-label">
                    Total Amount Due (Incl. 5% GST):
                  </span>
                  <span className="bill-summary-total-val">
                    INR ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Alerts & Loaders */}
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />
        {bootLoading && <LoadingSpinner message="Loading hospital billing data…" />}

        {/* =========================================================
            POST-PAYMENT SUCCESS SCREEN
           ========================================================= */}
        {completedData && (
          <div className="wizard-content-card payment-success-card">
            <div className="success-badge-icon">✓</div>
            <h2>Payment & Invoice Completed!</h2>
            <p>The patient invoice has been recorded and marked as paid.</p>

            <div className="receipt-details-box">
              <div className="receipt-row">
                <span>Invoice Number:</span>
                <strong>#{completedData.invoice.id} (INV-{completedData.invoice.id + 1000})</strong>
              </div>
              <div className="receipt-row">
                <span>Patient Name:</span>
                <strong>{completedData.patientName}</strong>
              </div>
              <div className="receipt-row">
                <span>Transaction ID:</span>
                <code>{completedData.payment?.gateway_transaction_id || `TXN-${completedData.payment?.id}`}</code>
              </div>
              <div className="receipt-row">
                <span>Payment Mode:</span>
                <strong>{completedData.method}</strong>
              </div>
              <div className="receipt-row">
                <span>Payment Date:</span>
                <span>{completedData.date}</span>
              </div>
              <div className="receipt-row">
                <span>Status:</span>
                <span style={{ color: "#059669", fontWeight: "bold" }}>● PAID</span>
              </div>
              <div className="receipt-row">
                <span>Total Amount Paid:</span>
                <span>INR ₹{completedData.total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="success-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => window.print()}
              >
                🖨️ Print Receipt
              </button>
              <Link to="/invoice" className="btn-secondary" style={{ textDecoration: "none" }}>
                📄 View All Invoices
              </Link>
              <button
                type="button"
                className="btn-primary"
                onClick={handleReset}
              >
                ➕ Generate Another Bill
              </button>
            </div>
          </div>
        )}

        {/* =========================================================
            STEP 1: BILL & SERVICES
           ========================================================= */}
        {!completedData && currentStep === 1 && (
          <div className="wizard-content-card">
            <div className="section-title">
              🏥 Select Patient & Hospital Services
            </div>

            <div className="form-grid-1">
              <div className="form-group">
                <label>
                  Patient <span className="req">*</span>
                </label>
                <select
                  name="patientId"
                  value={form.patientId}
                  onChange={handlePatientSelectChange}
                  required
                >
                  <option value="">-- Choose Registered Patient --</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {patientLabel(p)} (ID #{p.id})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="section-title">
              💰 Service Charges & Fee Breakdown
            </div>

            <div className="form-grid-3">
              {/* Consultation Fee */}
              <div className="form-group">
                <label>
                  Doctor Consultation (₹) <span className="req">*</span>
                </label>
                <input
                  type="number"
                  name="consultationFee"
                  min="0"
                  value={form.consultationFee}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                />
                <div className="preset-chips">
                  <span className="preset-chip" onClick={() => setForm({ ...form, consultationFee: 300 })}>₹300</span>
                  <span className="preset-chip" onClick={() => setForm({ ...form, consultationFee: 500 })}>₹500</span>
                  <span className="preset-chip" onClick={() => setForm({ ...form, consultationFee: 1000 })}>₹1000</span>
                </div>
              </div>

              {/* Lab Charges */}
              <div className="form-group">
                <label>Laboratory / Tests (₹)</label>
                <input
                  type="number"
                  name="labCharges"
                  min="0"
                  value={form.labCharges}
                  onChange={handleChange}
                  placeholder="e.g. 700"
                />
                <div className="preset-chips">
                  <span className="preset-chip" onClick={() => setForm({ ...form, labCharges: 0 })}>₹0</span>
                  <span className="preset-chip" onClick={() => setForm({ ...form, labCharges: 500 })}>₹500</span>
                  <span className="preset-chip" onClick={() => setForm({ ...form, labCharges: 1200 })}>₹1200</span>
                </div>
              </div>

              {/* Pharmacy Charges */}
              <div className="form-group">
                <label>Pharmacy / Medicines (₹)</label>
                <input
                  type="number"
                  name="medicineCharges"
                  min="0"
                  value={form.medicineCharges}
                  onChange={handleChange}
                  placeholder="e.g. 350"
                />
                <div className="preset-chips">
                  <span className="preset-chip" onClick={() => setForm({ ...form, medicineCharges: 0 })}>₹0</span>
                  <span className="preset-chip" onClick={() => setForm({ ...form, medicineCharges: 350 })}>₹350</span>
                  <span className="preset-chip" onClick={() => setForm({ ...form, medicineCharges: 750 })}>₹750</span>
                </div>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Clinical / Billing Notes (Optional)</label>
                <input
                  type="text"
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="e.g. General OPD checkup and routine CBC panel"
                />
              </div>

              <div className="form-group">
                <label>Subtotal (Before GST)</label>
                <input type="text" value={`₹${subtotal.toLocaleString("en-IN")}`} readOnly />
              </div>
            </div>

            <div className="wizard-actions">
              <span style={{ fontSize: "14px", color: "#64748b" }}>
                Step 1 of 3
              </span>
              <button
                type="button"
                className="btn-primary"
                onClick={handleProceedToStep2}
              >
                Continue to Patient Details ➔
              </button>
            </div>
          </div>
        )}

        {/* =========================================================
            STEP 2: PATIENT & PAYMENT DETAILS (Like Reference Image)
           ========================================================= */}
        {!completedData && currentStep === 2 && (
          <div className="wizard-content-card">
            {/* Section 1: Passenger / Patient Details */}
            <div className="section-title">
              👤 Please Enter Patient Details
            </div>

            <div className="form-grid-3">
              <div className="form-group">
                <label>Title <span className="req">*</span></label>
                <select name="title" value={form.title} onChange={handleChange}>
                  <option value="Mr">Mr.</option>
                  <option value="Mrs">Mrs.</option>
                  <option value="Ms">Ms.</option>
                  <option value="Dr">Dr.</option>
                  <option value="Master">Master</option>
                </select>
              </div>

              <div className="form-group">
                <label>First Name <span className="req">*</span></label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Last / Surname</label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={form.dob}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Blood Group</label>
                <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
            </div>

            {/* Section 2: Contact Details */}
            <div className="section-title">
              📞 Contact & Communication Details
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="patient@example.com"
                />
              </div>

              <div className="form-group">
                <label>Confirm Email Address</label>
                <input
                  type="email"
                  name="confirmEmail"
                  value={form.confirmEmail}
                  onChange={handleChange}
                  placeholder="Confirm email address"
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label>Country Code <span className="req">*</span></label>
                <select name="countryCode" value={form.countryCode} onChange={handleChange}>
                  <option value="+91 (India)">+91 (India)</option>
                  <option value="+1 (USA)">+1 (USA)</option>
                  <option value="+44 (UK)">+44 (UK)</option>
                  <option value="+971 (UAE)">+971 (UAE)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Mobile Number <span className="req">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  required
                />
              </div>
            </div>

            {/* Emergency Contact Option */}
            <div className="checkbox-row">
              <input
                type="checkbox"
                id="emergencyCheck"
                name="hasEmergencyContact"
                checked={form.hasEmergencyContact}
                onChange={handleChange}
              />
              <label htmlFor="emergencyCheck">
                Include emergency contact information on this clinical receipt
              </label>
            </div>

            {form.hasEmergencyContact && (
              <div className="form-grid-2" style={{ marginTop: "12px" }}>
                <div className="form-group">
                  <label>Emergency Contact Name</label>
                  <input
                    type="text"
                    name="emergencyName"
                    value={form.emergencyName}
                    onChange={handleChange}
                    placeholder="e.g. Next of kin"
                  />
                </div>
                <div className="form-group">
                  <label>Emergency Contact Phone</label>
                  <input
                    type="tel"
                    name="emergencyPhone"
                    value={form.emergencyPhone}
                    onChange={handleChange}
                    placeholder="Emergency phone number"
                  />
                </div>
              </div>
            )}

            {/* Section 3: Payment Method Selection */}
            <div className="section-title">
              💳 Select Payment Method
            </div>

            <div className="payment-methods-grid">
              {/* UPI */}
              <div
                className={`payment-method-card ${form.paymentMethod === "upi" ? "selected" : ""}`}
                onClick={() => setForm({ ...form, paymentMethod: "upi" })}
              >
                <div className="payment-method-icon">📱</div>
                <div className="payment-method-name">UPI / QR</div>
                <div className="payment-method-sub">GPay, PhonePe, Paytm</div>
              </div>

              {/* Card */}
              <div
                className={`payment-method-card ${form.paymentMethod === "card" ? "selected" : ""}`}
                onClick={() => setForm({ ...form, paymentMethod: "card" })}
              >
                <div className="payment-method-icon">💳</div>
                <div className="payment-method-name">Card</div>
                <div className="payment-method-sub">Credit / Debit Card</div>
              </div>

              {/* Cash */}
              <div
                className={`payment-method-card ${form.paymentMethod === "cash" ? "selected" : ""}`}
                onClick={() => setForm({ ...form, paymentMethod: "cash" })}
              >
                <div className="payment-method-icon">💵</div>
                <div className="payment-method-name">Cash</div>
                <div className="payment-method-sub">Hospital Desk Counter</div>
              </div>

              {/* Net Banking */}
              <div
                className={`payment-method-card ${form.paymentMethod === "netbanking" ? "selected" : ""}`}
                onClick={() => setForm({ ...form, paymentMethod: "netbanking" })}
              >
                <div className="payment-method-icon">🏦</div>
                <div className="payment-method-name">Net Banking</div>
                <div className="payment-method-sub">All Major Indian Banks</div>
              </div>
            </div>

            {/* Method-specific inputs */}
            {form.paymentMethod === "upi" && (
              <div className="form-group">
                <label>Enter UPI ID / VPA</label>
                <input
                  type="text"
                  name="upiId"
                  value={form.upiId}
                  onChange={handleChange}
                  placeholder="e.g. mobile@upi or name@oksbi"
                />
              </div>
            )}

            {form.paymentMethod === "card" && (
              <div className="form-grid-3">
                <div className="form-group" style={{ gridColumn: "span 2" }}>
                  <label>Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={handleChange}
                    placeholder="4532 •••• •••• 8890"
                    maxLength={19}
                  />
                </div>
                <div className="form-group">
                  <label>Expiry (MM/YY)</label>
                  <input
                    type="text"
                    name="cardExpiry"
                    value={form.cardExpiry}
                    onChange={handleChange}
                    placeholder="12/28"
                    maxLength={5}
                  />
                </div>
              </div>
            )}

            {form.paymentMethod === "netbanking" && (
              <div className="form-group">
                <label>Select Bank</label>
                <select name="bankName" value={form.bankName} onChange={handleChange}>
                  <option value="State Bank of India">State Bank of India (SBI)</option>
                  <option value="HDFC Bank">HDFC Bank</option>
                  <option value="ICICI Bank">ICICI Bank</option>
                  <option value="Axis Bank">Axis Bank</option>
                  <option value="Punjab National Bank">Punjab National Bank</option>
                </select>
              </div>
            )}

            <div className="notice-box">
              By providing contact information, you agree to receive digital billing invoices and medical updates from our hospital system in compliance with Healthcare Data Privacy Standards.
            </div>

            <div className="wizard-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setCurrentStep(1);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                ⬅ Back to Bill
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={handleProceedToStep3}
              >
                Review & Confirm ➔
              </button>
            </div>
          </div>
        )}

        {/* =========================================================
            STEP 3: REVIEW & PAYMENT CONFIRMATION
           ========================================================= */}
        {!completedData && currentStep === 3 && (
          <div className="wizard-content-card">
            <div className="section-title">
              📝 Step 3: Review Invoice & Confirm Payment
            </div>

            {/* Patient overview */}
            <div className="patient-review-summary">
              <div>
                <p><strong>Patient Name:</strong> {form.title}. {form.firstName} {form.lastName}</p>
                <p><strong>Patient ID:</strong> #{form.patientId}</p>
                <p><strong>Blood Group:</strong> {form.bloodGroup}</p>
              </div>
              <div>
                <p><strong>Mobile:</strong> {form.countryCode} {form.phone}</p>
                <p><strong>Email:</strong> {form.email || "—"}</p>
                <p><strong>Payment Mode:</strong> <span style={{ textTransform: "uppercase", fontWeight: "bold", color: "#0f4c81" }}>{form.paymentMethod}</span></p>
              </div>
            </div>

            {/* Itemized Table */}
            <table className="review-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th style={{ textAlign: "right" }}>Amount (INR)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Doctor Consultation Fee</td>
                  <td style={{ textAlign: "right" }}>₹{Number(form.consultationFee).toLocaleString("en-IN")}</td>
                </tr>
                <tr>
                  <td>Laboratory & Diagnostic Tests</td>
                  <td style={{ textAlign: "right" }}>₹{Number(form.labCharges).toLocaleString("en-IN")}</td>
                </tr>
                <tr>
                  <td>Pharmacy & Prescribed Medicines</td>
                  <td style={{ textAlign: "right" }}>₹{Number(form.medicineCharges).toLocaleString("en-IN")}</td>
                </tr>
                <tr>
                  <td>Subtotal</td>
                  <td style={{ textAlign: "right" }}>₹{subtotal.toLocaleString("en-IN")}</td>
                </tr>
                <tr>
                  <td>Goods & Services Tax (GST 5%)</td>
                  <td style={{ textAlign: "right" }}>₹{taxAmount.toLocaleString("en-IN")}</td>
                </tr>
                <tr className="total-row">
                  <td>TOTAL AMOUNT PAYABLE</td>
                  <td style={{ textAlign: "right" }}>INR ₹{grandTotal.toLocaleString("en-IN")}</td>
                </tr>
              </tbody>
            </table>

            <div className="wizard-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={loading}
                onClick={() => {
                  setCurrentStep(2);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                ⬅ Back to Details
              </button>

              <button
                type="button"
                className="btn-confirm-pay"
                disabled={loading}
                onClick={handleConfirmAndPay}
              >
                {loading ? "Processing Payment…" : `CONFIRM & PAY INR ₹${grandTotal.toLocaleString("en-IN")} 🔒`}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BillingPayment;
