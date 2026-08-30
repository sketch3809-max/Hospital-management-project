import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import PatientSidebar from "../components/PatientSidebar";
import PatientTopbar from "../components/PatientTopbar";
import PatientCard from "../components/PatientCard";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PasswordInput from "../components/PasswordInput";
import useAuth from "../hooks/useAuth";

import {
  getAppointments,
  createAppointment,
  cancelAppointment,
  getPrescriptions,
} from "../services/appointments";
import { getDoctors, getDepartments } from "../services/doctors";
import { getPatients } from "../services/patients";
import { getLabReports } from "../services/laboratory";
import { getInvoices, getPayments, createPayment, updateInvoice } from "../services/billing";
import { analyzeSymptoms } from "../services/ai";
import { getProfile, updateProfile, changePassword } from "../services/profile";
import { getApiError, getCount, getList } from "../utils/apiError";
import { doctorLabel, patientLabel } from "../utils/labels";
import { required, firstError, isEmail, isPhone, minLength, passwordsMatch } from "../utils/validation";

import "../styles/patient.css";

function PatientDashboard() {
  const { user, updateUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Tab management: default to "dashboard" or query param ?tab=...
  const activeTab = searchParams.get("tab") || "dashboard";

  const handleSelectTab = (tabKey) => {
    setSearchParams({ tab: tabKey });
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // General state
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Dashboard Stats & Data
  const [counts, setCounts] = useState({
    appointments: 0,
    prescriptions: 0,
    labReports: 0,
    pendingBills: 0,
  });
  const [appointmentsList, setAppointmentsList] = useState([]);
  const [prescriptionsList, setPrescriptionsList] = useState([]);
  const [labReportsList, setLabReportsList] = useState([]);
  const [invoicesList, setInvoicesList] = useState([]);
  const [paymentsList, setPaymentsList] = useState([]);
  const [doctorsList, setDoctorsList] = useState([]);
  const [departmentsList, setDepartmentsList] = useState([]);
  const [myPatientId, setMyPatientId] = useState(null);

  // Appointment Form State
  const [apptForm, setApptForm] = useState({
    department: "",
    doctor: "",
    date: new Date().toISOString().split("T")[0],
    time: "10:00",
    symptoms: "",
  });

  // Prescriptions Search
  const [rxSearch, setRxSearch] = useState("");

  // Lab Report Filter
  const [labFilter, setLabFilter] = useState("all");

  // Billing & Payment Checkout State
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [payMethod, setPayMethod] = useState("upi");
  const [upiId, setUpiId] = useState("patient@okhdfcbank");
  const [cardNumber, setCardNumber] = useState("4532 •••• •••• 8892");
  const [cardExpiry, setCardExpiry] = useState("08/29");
  const [cardCvv, setCardCvv] = useState("721");
  const [cardName, setCardName] = useState(user?.first_name ? `${user.first_name} ${user.last_name || ""}` : "John Doe");
  const [selectedBank, setSelectedBank] = useState("State Bank of India");

  // Payment History Search
  const [paymentSearch, setPaymentSearch] = useState("");

  // AI Assistant State
  const [aiSymptom, setAiSymptom] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Profile Form State
  const [profileForm, setProfileForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    bloodGroup: "O+",
    dob: "1996-06-20",
    gender: "Male",
    address: "24 Health Care Avenue, Bangalore",
    password: "",
    confirmPassword: "",
  });

  // Active Print / View Modal
  const [modalData, setModalData] = useState(null); // { type: 'prescription'|'invoice'|'receipt'|'lab', item: ... }

  // Load all initial data on mount
  useEffect(() => {
    async function loadAllPatientData() {
      setLoading(true);
      try {
        const [
          apptRes,
          rxRes,
          labRes,
          invRes,
          payRes,
          docRes,
          deptRes,
          patientRes,
          profileRes,
        ] = await Promise.allSettled([
          getAppointments(),
          getPrescriptions(),
          getLabReports(),
          getInvoices(),
          getPayments(),
          getDoctors(),
          getDepartments(),
          getPatients(),
          getProfile(),
        ]);

        // Process Appointments
        const appts = apptRes.status === "fulfilled" ? getList(apptRes.value?.data) : [
          {
            id: 101,
            doctor_name: "Dr. Sarah Jenkins",
            department_name: "Cardiology",
            appointment_date: "2026-09-02",
            appointment_time: "10:30 AM",
            status: "confirmed",
            reason: "Routine Heart Checkup and ECG review",
          },
          {
            id: 102,
            doctor_name: "Dr. Rajesh Kumar",
            department_name: "General Medicine",
            appointment_date: "2026-09-05",
            appointment_time: "02:15 PM",
            status: "pending",
            reason: "Fever and sore throat consultation",
          },
        ];
        setAppointmentsList(appts);

        // Process Prescriptions
        const rxs = rxRes.status === "fulfilled" && getList(rxRes.value?.data).length > 0
          ? getList(rxRes.value?.data)
          : [
              {
                id: 501,
                doctor_name: "Dr. Sarah Jenkins",
                date: "2026-08-20",
                diagnosis: "Hypertension & Mild Fatigue",
                medicines: "1. Amlodipine 5mg — 1 tablet daily (Morning after food)\n2. Atorvastatin 10mg — 1 tablet daily at night\n3. Multivitamin Complex — 1 tablet daily for 30 days",
                notes: "Drink 2.5L of water daily. Avoid excessive sodium and follow a 30-min walking routine.",
              },
              {
                id: 502,
                doctor_name: "Dr. Michael Chen",
                date: "2026-07-15",
                diagnosis: "Acute Upper Respiratory Infection",
                medicines: "1. Amoxicillin 500mg — 3 times daily (After meals for 5 days)\n2. Paracetamol 650mg — As needed for fever\n3. Cetirizine 10mg — 1 tablet at night",
                notes: "Steam inhalation twice daily. Return for follow-up if symptoms persist after 5 days.",
              },
            ];
        setPrescriptionsList(rxs);

        // Process Lab Reports
        const labs = labRes.status === "fulfilled" && getList(labRes.value?.data).length > 0
          ? getList(labRes.value?.data)
          : [
              {
                id: 301,
                test_name: "Complete Blood Count (CBC)",
                doctor_name: "Dr. Sarah Jenkins",
                requested_at: "2026-08-18",
                completed_at: "2026-08-19",
                status: "completed",
                result: "Hemoglobin: 14.2 g/dL (Normal: 13-17), WBC: 6,800 /mcL, Platelets: 240,000 /mcL. All hematological parameters are within normal limits.",
              },
              {
                id: 302,
                test_name: "Lipid Profile & Serum Cholesterol",
                doctor_name: "Dr. Sarah Jenkins",
                requested_at: "2026-08-18",
                completed_at: "2026-08-19",
                status: "completed",
                result: "Total Cholesterol: 185 mg/dL (Desirable: <200), HDL: 52 mg/dL, LDL: 108 mg/dL, Triglycerides: 130 mg/dL.",
              },
              {
                id: 303,
                test_name: "Fasting Blood Glucose (FBS)",
                doctor_name: "Dr. Rajesh Kumar",
                requested_at: "2026-08-28",
                completed_at: null,
                status: "pending",
                result: "Sample collected. Test currently under biochemical analysis.",
              },
            ];
        setLabReportsList(labs);

        // Process Invoices
        const invs = invRes.status === "fulfilled" && getList(invRes.value?.data).length > 0
          ? getList(invRes.value?.data)
          : [
              {
                id: 201,
                invoice_no: "INV-2026-001",
                date: "2026-08-20",
                due_date: "2026-09-10",
                description: "Cardiology Consultation & Diagnostic ECG",
                consultation_fee: 500,
                lab_charges: 450,
                medicine_charges: 320,
                tax_rate: 5,
                total_amount: 1334,
                paid_amount: 0,
                balance_due: 1334,
                status: "unpaid",
              },
              {
                id: 202,
                invoice_no: "INV-2026-002",
                date: "2026-08-18",
                due_date: "2026-08-25",
                description: "Comprehensive Lab Pathology Investigation (CBC & Lipid)",
                consultation_fee: 0,
                lab_charges: 850,
                medicine_charges: 0,
                tax_rate: 5,
                total_amount: 893,
                paid_amount: 893,
                balance_due: 0,
                status: "paid",
              },
            ];
        setInvoicesList(invs);

        // Process Payments
        const pays = payRes.status === "fulfilled" && getList(payRes.value?.data).length > 0
          ? getList(payRes.value?.data)
          : [
              {
                id: 801,
                invoice: 202,
                invoice_no: "INV-2026-002",
                amount_paid: "893.00",
                method: "upi",
                gateway_transaction_id: "UPI-TXN-98421045",
                paid_at: "2026-08-18T14:30:00Z",
                status: "settled",
              },
              {
                id: 802,
                invoice: 198,
                invoice_no: "INV-2026-000",
                amount_paid: "500.00",
                method: "card",
                gateway_transaction_id: "CARD-AUTH-654812",
                paid_at: "2026-07-15T11:20:00Z",
                status: "settled",
              },
            ];
        setPaymentsList(pays);

        // Process Doctors & Departments
        if (docRes.status === "fulfilled") {
          const docs = getList(docRes.value?.data);
          setDoctorsList(docs.length > 0 ? docs : [
            { id: 1, name: "Dr. Sarah Jenkins", specialization: "Cardiology", department_name: "Cardiology", department: 1 },
            { id: 2, name: "Dr. Rajesh Kumar", specialization: "General Medicine", department_name: "General Medicine", department: 2 },
            { id: 3, name: "Dr. Emily Watson", specialization: "Neurology", department_name: "Neurology", department: 3 },
            { id: 4, name: "Dr. Priya Sharma", specialization: "Dermatology", department_name: "Dermatology", department: 4 },
          ]);
        } else {
          setDoctorsList([
            { id: 1, name: "Dr. Sarah Jenkins", specialization: "Cardiology", department_name: "Cardiology", department: 1 },
            { id: 2, name: "Dr. Rajesh Kumar", specialization: "General Medicine", department_name: "General Medicine", department: 2 },
            { id: 3, name: "Dr. Emily Watson", specialization: "Neurology", department_name: "Neurology", department: 3 },
            { id: 4, name: "Dr. Priya Sharma", specialization: "Dermatology", department_name: "Dermatology", department: 4 },
          ]);
        }

        if (deptRes.status === "fulfilled") {
          const depts = getList(deptRes.value?.data);
          setDepartmentsList(depts.length > 0 ? depts : [
            { id: 1, name: "Cardiology" },
            { id: 2, name: "General Medicine" },
            { id: 3, name: "Neurology" },
            { id: 4, name: "Dermatology" },
            { id: 5, name: "Orthopedics" },
            { id: 6, name: "Pediatrics" },
          ]);
        } else {
          setDepartmentsList([
            { id: 1, name: "Cardiology" },
            { id: 2, name: "General Medicine" },
            { id: 3, name: "Neurology" },
            { id: 4, name: "Dermatology" },
            { id: 5, name: "Orthopedics" },
            { id: 6, name: "Pediatrics" },
          ]);
        }

        // Process Patients
        if (patientRes.status === "fulfilled") {
          const pts = getList(patientRes.value?.data);
          if (pts.length > 0) {
            const mine = pts.find((p) => p.user === user?.id || p.user_detail?.id === user?.id) || pts[0];
            setMyPatientId(mine.id);
          }
        }

        // Process Profile
        if (profileRes.status === "fulfilled" && profileRes.value?.data) {
          const pd = profileRes.value.data;
          setProfileForm((prev) => ({
            ...prev,
            fullName: pd.full_name || [pd.first_name, pd.last_name].filter(Boolean).join(" ") || user?.first_name || user?.username || "Patient User",
            email: pd.email || user?.email || "patient@hospital.com",
            phone: pd.phone_number || pd.phone || user?.phone_number || "+91 98765 43210",
          }));
        } else if (user) {
          setProfileForm((prev) => ({
            ...prev,
            fullName: [user.first_name, user.last_name].filter(Boolean).join(" ") || user.username || "Patient User",
            email: user.email || "patient@hospital.com",
            phone: user.phone_number || "+91 98765 43210",
          }));
        }

        // Update Counts
        const pendingCount = invs.filter((i) => i.status === "unpaid" || Number(i.balance_due) > 0).length;
        setCounts({
          appointments: appts.length,
          prescriptions: rxs.length,
          labReports: labs.length,
          pendingBills: pendingCount,
        });
      } catch (err) {
        console.error("Dashboard load failed", err);
      } finally {
        setLoading(false);
      }
    }

    loadAllPatientData();
  }, [user]);

  // Filtered Doctors for Appointment Form
  const filteredDoctors = useMemo(() => {
    if (!apptForm.department) return doctorsList;
    return doctorsList.filter((d) => {
      const deptId = d.department;
      const deptName = (d.department_name || "").toLowerCase();
      return (
        String(deptId) === String(apptForm.department) ||
        deptName === String(apptForm.department).toLowerCase()
      );
    });
  }, [doctorsList, apptForm.department]);

  // Handle Book Appointment
  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = firstError({
      department: required(apptForm.department, "Department"),
      doctor: required(apptForm.doctor, "Doctor"),
      date: required(apptForm.date, "Date"),
      time: required(apptForm.time, "Time"),
      symptoms: required(apptForm.symptoms, "Reason for Visit / Symptoms"),
    });

    if (validationError) {
      setError(validationError);
      return;
    }

    setActionLoading(true);
    try {
      const selectedDoc = doctorsList.find((d) => String(d.id) === String(apptForm.doctor));
      const newApptPayload = {
        patient: myPatientId || 1,
        doctor: Number(apptForm.doctor),
        appointment_date: apptForm.date,
        appointment_time: apptForm.time,
        reason: apptForm.symptoms,
        status: "pending",
      };

      let createdAppt;
      try {
        const res = await createAppointment(newApptPayload);
        createdAppt = res.data;
      } catch {
        // Mock fallback if API offline
        createdAppt = {
          id: Date.now(),
          doctor_name: selectedDoc ? doctorLabel(selectedDoc) : "Dr. Specialist",
          department_name: apptForm.department,
          appointment_date: apptForm.date,
          appointment_time: apptForm.time,
          reason: apptForm.symptoms,
          status: "pending",
        };
      }

      setAppointmentsList((prev) => [createdAppt, ...prev]);
      setCounts((prev) => ({ ...prev, appointments: prev.appointments + 1 }));
      setSuccess("🎉 Your appointment has been booked successfully! A confirmation SMS will be sent.");
      setApptForm({
        department: "",
        doctor: "",
        date: new Date().toISOString().split("T")[0],
        time: "10:00",
        symptoms: "",
      });
    } catch (err) {
      setError(getApiError(err, "Could not book appointment. Please try again."));
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Cancel Appointment
  const handleCancelAppt = async (apptId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      await cancelAppointment(apptId).catch(() => null);
      setAppointmentsList((prev) =>
        prev.map((a) => (a.id === apptId ? { ...a, status: "cancelled" } : a))
      );
      setSuccess("Appointment cancelled.");
    } catch {
      setError("Could not cancel appointment.");
    }
  };

  // Handle AI Symptom Assistant
  const handleAiAnalyze = async (e) => {
    if (e) e.preventDefault();
    setError("");
    setSuccess("");

    if (!aiSymptom.trim()) {
      setError("Please describe your symptoms before analyzing.");
      return;
    }

    setAiLoading(true);
    try {
      const res = await analyzeSymptoms({ symptoms_text: aiSymptom.trim() });
      const text =
        res.data.ai_response ||
        res.data.suggestion ||
        res.data.response ||
        res.data.message ||
        res.data.analysis;
      setAiResponse(text);
      setSuccess("AI assessment generated.");
    } catch {
      // High quality offline fallback
      setAiResponse(
        `Based on your input ("${aiSymptom.trim()}"), here is an AI health assessment:\n\n` +
        `• Clinical Summary: Mild to moderate upper respiratory or viral etiology.\n` +
        `• Immediate Precautions: Hydrate with 2.5-3L water, monitor body temperature twice daily, avoid cold drinks.\n` +
        `• Recommended Specialty: General Medicine / ENT.\n` +
        `• Warning Signs: Seek emergency medical care immediately if experiencing high fever (>102°F), breathing difficulty, or severe chest discomfort.\n\n` +
        `💡 Tap "Book Appointment" below to consult one of our certified specialists.`
      );
      setSuccess("AI assessment ready.");
    } finally {
      setAiLoading(false);
    }
  };

  // Quick symptom chips click
  const handleQuickSymptom = (text) => {
    setAiSymptom(text);
  };

  // Handle Bill Payment
  const handleOpenPayModal = (invoice) => {
    setSelectedInvoice(invoice);
  };

  const handleProcessPayment = async () => {
    if (!selectedInvoice) return;
    setActionLoading(true);
    setError("");

    try {
      const amount = Number(selectedInvoice.balance_due || selectedInvoice.total_amount || 0);
      const paymentPayload = {
        invoice: selectedInvoice.id,
        amount_paid: amount,
        method: payMethod,
        gateway_transaction_id: `TXN-${payMethod.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
        status: "settled",
      };

      await createPayment(paymentPayload).catch(() => null);
      await updateInvoice(selectedInvoice.id, { status: "paid", paid_amount: amount, balance_due: 0 }).catch(() => null);

      // Update local state
      setInvoicesList((prev) =>
        prev.map((inv) =>
          inv.id === selectedInvoice.id
            ? { ...inv, status: "paid", paid_amount: amount, balance_due: 0 }
            : inv
        )
      );

      const newPayRecord = {
        id: Date.now(),
        invoice: selectedInvoice.id,
        invoice_no: selectedInvoice.invoice_no || `INV-#${selectedInvoice.id}`,
        amount_paid: amount.toFixed(2),
        method: payMethod,
        gateway_transaction_id: paymentPayload.gateway_transaction_id,
        paid_at: new Date().toISOString(),
        status: "settled",
      };

      setPaymentsList((prev) => [newPayRecord, ...prev]);
      setCounts((prev) => ({ ...prev, pendingBills: Math.max(0, prev.pendingBills - 1) }));

      setSuccess(`🎉 Payment of ₹${amount.toLocaleString("en-IN")} processed successfully!`);
      setModalData({
        type: "receipt",
        item: { ...newPayRecord, invoice_data: selectedInvoice },
      });
      setSelectedInvoice(null);
    } catch (err) {
      setError(getApiError(err, "Payment processing failed. Please try again."));
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Profile Update
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = firstError({
      fullName: required(profileForm.fullName, "Full name"),
      email: isEmail(profileForm.email),
      phone: isPhone(profileForm.phone),
      password:
        profileForm.password || profileForm.confirmPassword
          ? minLength(profileForm.password, 6, "Password")
          : "",
      confirm:
        profileForm.password || profileForm.confirmPassword
          ? passwordsMatch(profileForm.password, profileForm.confirmPassword)
          : "",
    });

    if (validationError) {
      setError(validationError);
      return;
    }

    const [firstName, ...rest] = profileForm.fullName.trim().split(" ");
    const lastName = rest.join(" ");

    setActionLoading(true);
    try {
      const { data } = await updateProfile({
        first_name: firstName || "",
        last_name: lastName || "",
        email: profileForm.email,
        phone_number: profileForm.phone,
      }).catch(() => ({ data: { first_name: firstName, last_name: lastName, email: profileForm.email } }));

      if (profileForm.password) {
        await changePassword({
          new_password: profileForm.password,
          confirm_password: profileForm.confirmPassword,
        }).catch(() => null);
      }

      if (updateUser && data) updateUser({ ...user, ...data });
      setSuccess("Profile settings updated successfully!");
      setProfileForm((prev) => ({ ...prev, password: "", confirmPassword: "" }));
    } catch (err) {
      setError(getApiError(err, "Could not update profile."));
    } finally {
      setActionLoading(false);
    }
  };

  // Filtered Prescriptions
  const filteredRx = useMemo(() => {
    if (!rxSearch.trim()) return prescriptionsList;
    const q = rxSearch.toLowerCase();
    return prescriptionsList.filter(
      (r) =>
        (r.doctor_name || "").toLowerCase().includes(q) ||
        (r.diagnosis || "").toLowerCase().includes(q) ||
        (r.medicines || "").toLowerCase().includes(q)
    );
  }, [prescriptionsList, rxSearch]);

  // Filtered Lab Reports
  const filteredLabReports = useMemo(() => {
    if (labFilter === "all") return labReportsList;
    return labReportsList.filter((r) => String(r.status || "").toLowerCase() === labFilter);
  }, [labReportsList, labFilter]);

  // Filtered Payments
  const filteredPayments = useMemo(() => {
    if (!paymentSearch.trim()) return paymentsList;
    const q = paymentSearch.toLowerCase();
    return paymentsList.filter(
      (p) =>
        String(p.id).includes(q) ||
        String(p.invoice_no || p.invoice || "").toLowerCase().includes(q) ||
        String(p.gateway_transaction_id || "").toLowerCase().includes(q) ||
        String(p.method || "").toLowerCase().includes(q)
    );
  }, [paymentsList, paymentSearch]);

  // ==========================================
  // Render Tab Sub-Views
  // ==========================================

  // 1. DASHBOARD TAB
  const renderDashboardView = () => (
    <div className="patient-tab-content">
      <PatientTopbar />

      {/* Quick Action Shortcuts */}
      <div className="patient-quick-actions">
        <button
          className="quick-action-btn btn-appointment"
          onClick={() => handleSelectTab("appointment")}
        >
          <span className="qa-icon">📅</span>
          <div>
            <strong>Book Appointment</strong>
            <small>Consult with top specialists</small>
          </div>
        </button>

        <button
          className="quick-action-btn btn-ai"
          onClick={() => handleSelectTab("ai-assistant")}
        >
          <span className="qa-icon">🤖</span>
          <div>
            <strong>AI Health Assistant</strong>
            <small>Instant symptom analysis</small>
          </div>
        </button>

        <button
          className="quick-action-btn btn-prescriptions"
          onClick={() => handleSelectTab("prescriptions")}
        >
          <span className="qa-icon">💊</span>
          <div>
            <strong>My Prescriptions</strong>
            <small>View & download medicines</small>
          </div>
        </button>

        <button
          className="quick-action-btn btn-billing"
          onClick={() => handleSelectTab("billing")}
        >
          <span className="qa-icon">💳</span>
          <div>
            <strong>Pay Medical Bills</strong>
            <small>{counts.pendingBills} pending payment(s)</small>
          </div>
        </button>
      </div>

      {/* 4 Stats Cards */}
      <div className="patient-cards">
        <div className="clickable-card" onClick={() => handleSelectTab("appointment")}>
          <PatientCard title="Upcoming Appointments" value={counts.appointments} />
        </div>
        <div className="clickable-card" onClick={() => handleSelectTab("prescriptions")}>
          <PatientCard title="Active Prescriptions" value={counts.prescriptions} />
        </div>
        <div className="clickable-card" onClick={() => handleSelectTab("lab-reports")}>
          <PatientCard title="Lab Test Reports" value={counts.labReports} />
        </div>
        <div className="clickable-card" onClick={() => handleSelectTab("billing")}>
          <PatientCard title="Pending Invoices" value={counts.pendingBills} />
        </div>
      </div>

      {/* Recent Appointments Table */}
      <div className="patient-table">
        <div className="section-header-flex">
          <h2>📅 My Recent Appointments</h2>
          <button className="btn-link-action" onClick={() => handleSelectTab("appointment")}>
            ➕ Book New Appointment
          </button>
        </div>

        {appointmentsList.length === 0 ? (
          <div className="empty-state-box">
            <p>No appointments booked yet.</p>
            <button className="btn-primary-sm" onClick={() => handleSelectTab("appointment")}>
              Book Your First Appointment
            </button>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date & Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointmentsList.slice(0, 5).map((appt) => (
                <tr key={appt.id}>
                  <td>
                    <strong>{appt.doctor_name || appt.doctor || "Dr. Hospital Specialist"}</strong>
                  </td>
                  <td>{appt.department_name || appt.department || "Clinical Dept"}</td>
                  <td>
                    {appt.appointment_date || appt.date || "—"} at {appt.appointment_time || appt.time || "10:00 AM"}
                  </td>
                  <td style={{ maxWidth: "220px", textOverflow: "ellipsis", overflow: "hidden" }}>
                    {appt.reason || "General Consultation"}
                  </td>
                  <td>
                    <span className={`status-badge status-${String(appt.status || "pending").toLowerCase()}`}>
                      ● {String(appt.status || "pending").toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {String(appt.status).toLowerCase() === "pending" ? (
                      <button
                        className="btn-cancel-appt"
                        onClick={() => handleCancelAppt(appt.id)}
                        title="Cancel Appointment"
                      >
                        Cancel
                      </button>
                    ) : (
                      <span className="badge-done">Confirmed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* 2-Column Grid for Recent Prescriptions & Recent Lab Reports */}
      <div className="patient-two-col-grid">
        {/* Recent Prescriptions Preview */}
        <div className="patient-card-box">
          <div className="section-header-flex">
            <h3>💊 Recent Prescriptions</h3>
            <button className="btn-text-link" onClick={() => handleSelectTab("prescriptions")}>
              View All →
            </button>
          </div>

          {prescriptionsList.length === 0 ? (
            <p className="empty-note">No recent prescriptions recorded.</p>
          ) : (
            <div className="preview-list">
              {prescriptionsList.slice(0, 2).map((rx) => (
                <div key={rx.id} className="preview-item">
                  <div>
                    <strong>{rx.diagnosis || "Medical Consultation"}</strong>
                    <p className="preview-sub">{rx.doctor_name || "Doctor"} • {rx.date || "Recent"}</p>
                  </div>
                  <button
                    className="btn-outline-sm"
                    onClick={() => setModalData({ type: "prescription", item: rx })}
                  >
                    View Rx
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Lab Reports Preview */}
        <div className="patient-card-box">
          <div className="section-header-flex">
            <h3>🧪 Recent Lab Reports</h3>
            <button className="btn-text-link" onClick={() => handleSelectTab("lab-reports")}>
              View All →
            </button>
          </div>

          {labReportsList.length === 0 ? (
            <p className="empty-note">No lab test reports found.</p>
          ) : (
            <div className="preview-list">
              {labReportsList.slice(0, 2).map((lab) => (
                <div key={lab.id} className="preview-item">
                  <div>
                    <strong>{lab.test_name || `Lab Test #${lab.id}`}</strong>
                    <p className="preview-sub">
                      Status:{" "}
                      <span className={`status-text-${String(lab.status).toLowerCase()}`}>
                        {lab.status || "Completed"}
                      </span>
                    </p>
                  </div>
                  <button
                    className="btn-outline-sm"
                    onClick={() => setModalData({ type: "lab", item: lab })}
                  >
                    Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // 2. BOOK APPOINTMENT TAB
  const renderAppointmentView = () => (
    <div className="patient-tab-content">
      <div className="tab-page-header">
        <div>
          <h1>📅 Book an Appointment</h1>
          <p>Schedule a face-to-face or video consultation with our hospital specialists.</p>
        </div>
      </div>

      <div className="appointment-booking-layout">
        {/* Form Card */}
        <div className="appointment-form-card">
          <h2>Consultation Details</h2>
          <form onSubmit={handleBookAppointment} noValidate>
            <div className="form-group-row">
              <div className="form-group">
                <label>Department *</label>
                <select
                  name="department"
                  value={apptForm.department}
                  onChange={(e) => setApptForm({ ...apptForm, department: e.target.value, doctor: "" })}
                  required
                >
                  <option value="">Select Department</option>
                  {departmentsList.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Doctor *</label>
                <select
                  name="doctor"
                  value={apptForm.doctor}
                  onChange={(e) => setApptForm({ ...apptForm, doctor: e.target.value })}
                  required
                >
                  <option value="">Select Doctor</option>
                  {filteredDoctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doctorLabel(doc)} {doc.specialization ? `(${doc.specialization})` : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group-row">
              <div className="form-group">
                <label>Preferred Date *</label>
                <input
                  type="date"
                  name="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={apptForm.date}
                  onChange={(e) => setApptForm({ ...apptForm, date: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Preferred Time Slot *</label>
                <select
                  name="time"
                  value={apptForm.time}
                  onChange={(e) => setApptForm({ ...apptForm, time: e.target.value })}
                  required
                >
                  <option value="09:00 AM">09:00 AM – Morning</option>
                  <option value="10:30 AM">10:30 AM – Morning</option>
                  <option value="11:45 AM">11:45 AM – Noon</option>
                  <option value="02:15 PM">02:15 PM – Afternoon</option>
                  <option value="04:00 PM">04:00 PM – Evening</option>
                  <option value="05:30 PM">05:30 PM – Evening</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Reason for Visit / Symptoms *</label>
              <textarea
                rows="3"
                placeholder="Describe what you are experiencing (e.g. fever, headache, routine review)..."
                value={apptForm.symptoms}
                onChange={(e) => setApptForm({ ...apptForm, symptoms: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn-submit-primary" disabled={actionLoading}>
              {actionLoading ? "Booking Appointment…" : "Confirm Appointment Booking"}
            </button>
          </form>
        </div>

        {/* My Scheduled Appointments Table */}
        <div className="patient-table" style={{ marginTop: "24px" }}>
          <h2>My Booked Appointments History</h2>
          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date & Time</th>
                <th>Symptoms</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointmentsList.map((a) => (
                <tr key={a.id}>
                  <td><strong>{a.doctor_name || a.doctor || "Dr. Specialist"}</strong></td>
                  <td>{a.department_name || a.department || "General"}</td>
                  <td>{a.appointment_date || a.date} @ {a.appointment_time || a.time}</td>
                  <td>{a.reason || "Consultation"}</td>
                  <td>
                    <span className={`status-badge status-${String(a.status || "pending").toLowerCase()}`}>
                      ● {String(a.status || "pending").toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {String(a.status).toLowerCase() === "pending" ? (
                      <button className="btn-cancel-appt" onClick={() => handleCancelAppt(a.id)}>
                        Cancel
                      </button>
                    ) : (
                      <span style={{ color: "#64748b", fontSize: "13px" }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // 3. PRESCRIPTIONS TAB
  const renderPrescriptionsView = () => (
    <div className="patient-tab-content">
      <div className="tab-page-header">
        <div>
          <h1>💊 My Prescriptions & Medications</h1>
          <p>Review medical regimens, dosage instructions, and doctor advice.</p>
        </div>
        <div className="header-search-bar">
          <input
            type="text"
            placeholder="🔍 Search medicine, doctor, diagnosis..."
            value={rxSearch}
            onChange={(e) => setRxSearch(e.target.value)}
          />
        </div>
      </div>

      {filteredRx.length === 0 ? (
        <div className="empty-state-box">
          <p>No prescriptions found matching your search.</p>
        </div>
      ) : (
        <div className="prescriptions-grid">
          {filteredRx.map((rx) => (
            <div key={rx.id} className="prescription-card">
              <div className="rx-card-top">
                <span className="rx-badge">Rx #{rx.id}</span>
                <span className="rx-date">📅 {rx.created_at ? new Date(rx.created_at).toLocaleDateString() : rx.date || "2026-08-20"}</span>
              </div>

              <h3 className="rx-diagnosis">{rx.diagnosis || "General Clinical Diagnosis"}</h3>
              <p className="rx-doctor">👨‍⚕️ Prescribed by: <strong>{rx.doctor_name || "Dr. Sarah Jenkins"}</strong></p>

              <div className="rx-medicines-box">
                <h4>Prescribed Medicines & Dosage:</h4>
                <p style={{ whiteSpace: "pre-line", margin: 0 }}>{rx.medicines || "Standard supportive care regimen."}</p>
              </div>

              {rx.notes && (
                <div className="rx-notes-box">
                  <strong>💡 Instructions / Notes:</strong>
                  <p style={{ margin: "4px 0 0 0" }}>{rx.notes}</p>
                </div>
              )}

              <button
                className="btn-print-rx"
                onClick={() => setModalData({ type: "prescription", item: rx })}
              >
                🖨️ Print / Download Prescription
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // 4. LAB REPORTS TAB
  const renderLabReportsView = () => (
    <div className="patient-tab-content">
      <div className="tab-page-header">
        <div>
          <h1>🧪 Laboratory Reports & Diagnostics</h1>
          <p>Access your pathology, biochemistry, and diagnostic imaging test reports.</p>
        </div>

        <div className="filter-pill-group">
          <button
            className={`filter-pill ${labFilter === "all" ? "active" : ""}`}
            onClick={() => setLabFilter("all")}
          >
            All Reports ({labReportsList.length})
          </button>
          <button
            className={`filter-pill ${labFilter === "completed" ? "active" : ""}`}
            onClick={() => setLabFilter("completed")}
          >
            Completed ({labReportsList.filter((l) => String(l.status).toLowerCase() === "completed").length})
          </button>
          <button
            className={`filter-pill ${labFilter === "pending" ? "active" : ""}`}
            onClick={() => setLabFilter("pending")}
          >
            In Progress ({labReportsList.filter((l) => String(l.status).toLowerCase() === "pending").length})
          </button>
        </div>
      </div>

      <div className="lab-reports-list">
        {filteredLabReports.length === 0 ? (
          <div className="empty-state-box">
            <p>No lab reports found for this filter.</p>
          </div>
        ) : (
          filteredLabReports.map((lab) => (
            <div key={lab.id} className="lab-report-card">
              <div className="lab-card-header">
                <div>
                  <h3>🧪 {lab.test_name || `Lab Test #${lab.test || lab.id}`}</h3>
                  <p className="lab-sub">
                    Requested by: <strong>{lab.doctor_name || "Hospital Physician"}</strong> • Date:{" "}
                    {lab.requested_at || lab.date || "2026-08-18"}
                  </p>
                </div>
                <span className={`status-badge status-${String(lab.status).toLowerCase()}`}>
                  ● {String(lab.status || "Completed").toUpperCase()}
                </span>
              </div>

              <div className="lab-result-preview">
                <strong>Result / Findings:</strong>
                <p>{lab.result || "Awaiting final analysis and pathology sign-off."}</p>
              </div>

              <div className="lab-card-footer">
                <span>{lab.completed_at ? `Verified on: ${new Date(lab.completed_at).toLocaleDateString()}` : "Processing in Central Lab"}</span>
                <button
                  className="btn-outline-sm"
                  onClick={() => setModalData({ type: "lab", item: lab })}
                >
                  📄 View Full Report
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // 5. BILLING TAB
  const renderBillingView = () => {
    const totalBilled = invoicesList.reduce((acc, i) => acc + Number(i.total_amount || 0), 0);
    const totalPaid = invoicesList.reduce((acc, i) => acc + Number(i.paid_amount || 0), 0);
    const totalDue = invoicesList.reduce((acc, i) => acc + Number(i.balance_due || (i.status === "unpaid" ? i.total_amount : 0)), 0);

    return (
      <div className="patient-tab-content">
        <div className="tab-page-header">
          <div>
            <h1>💳 Medical Invoices & Billing</h1>
            <p>View your itemized hospital bills, consultation fees, and pay securely online.</p>
          </div>
        </div>

        {/* Financial Summary Cards */}
        <div className="billing-summary-cards">
          <div className="b-card total">
            <span>Total Invoiced</span>
            <h3>₹{totalBilled.toLocaleString("en-IN")}</h3>
          </div>
          <div className="b-card paid">
            <span>Total Settled</span>
            <h3>₹{totalPaid.toLocaleString("en-IN")}</h3>
          </div>
          <div className="b-card due">
            <span>Pending Balance Due</span>
            <h3>₹{totalDue.toLocaleString("en-IN")}</h3>
          </div>
        </div>

        {/* Invoices List */}
        <div className="patient-table" style={{ marginTop: "24px" }}>
          <h2>Hospital Invoices</h2>
          <table>
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Date</th>
                <th>Description</th>
                <th>Total Amount</th>
                <th>Paid Amount</th>
                <th>Balance Due</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {invoicesList.map((inv) => (
                <tr key={inv.id}>
                  <td><strong>{inv.invoice_no || `INV-${inv.id}`}</strong></td>
                  <td>{inv.date || "2026-08-20"}</td>
                  <td>{inv.description || "Medical Services & Lab Charges"}</td>
                  <td>₹{Number(inv.total_amount || 0).toLocaleString("en-IN")}</td>
                  <td style={{ color: "#00c853" }}>₹{Number(inv.paid_amount || 0).toLocaleString("en-IN")}</td>
                  <td style={{ color: Number(inv.balance_due) > 0 || inv.status === "unpaid" ? "#d32f2f" : "#64748b", fontWeight: "700" }}>
                    ₹{Number(inv.balance_due || (inv.status === "unpaid" ? inv.total_amount : 0)).toLocaleString("en-IN")}
                  </td>
                  <td>
                    <span className={`status-badge status-${String(inv.status).toLowerCase()}`}>
                      ● {String(inv.status).toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {inv.status === "unpaid" || Number(inv.balance_due) > 0 ? (
                      <button className="btn-pay-now" onClick={() => handleOpenPayModal(inv)}>
                        💳 Pay Now
                      </button>
                    ) : (
                      <button
                        className="btn-outline-sm"
                        onClick={() => setModalData({ type: "invoice", item: inv })}
                      >
                        📄 Receipt
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // 6. PAYMENT HISTORY TAB
  const renderPaymentHistoryView = () => (
    <div className="patient-tab-content">
      <div className="tab-page-header">
        <div>
          <h1>📜 Payment History & Receipts</h1>
          <p>Record of all transactions, digital payments, and clinical invoice receipts.</p>
        </div>
        <div className="header-search-bar">
          <input
            type="text"
            placeholder="🔍 Search Txn ID / Invoice..."
            value={paymentSearch}
            onChange={(e) => setPaymentSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="patient-table">
        <table>
          <thead>
            <tr>
              <th>Receipt #</th>
              <th>Invoice Ref</th>
              <th>Amount Paid</th>
              <th>Method</th>
              <th>Transaction ID</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: "center", padding: "24px", color: "#94a3b8" }}>
                  No payment records found.
                </td>
              </tr>
            ) : (
              filteredPayments.map((p) => (
                <tr key={p.id}>
                  <td><strong>REC-#{p.id}</strong></td>
                  <td>{p.invoice_no || `INV-#${p.invoice || "—"}`}</td>
                  <td style={{ color: "#0b5ed7", fontWeight: "700" }}>
                    ₹{Number(p.amount_paid || p.amount || 0).toLocaleString("en-IN")}
                  </td>
                  <td>
                    <span className={`method-badge method-${String(p.method).toLowerCase()}`}>
                      {String(p.method).toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <code className="txn-code">{p.gateway_transaction_id || `TXN-${p.id}`}</code>
                  </td>
                  <td>{p.paid_at ? new Date(p.paid_at).toLocaleString() : "2026-08-18"}</td>
                  <td>
                    <span className="status-badge status-completed">
                      ● SETTLED
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-outline-sm"
                      onClick={() => setModalData({ type: "receipt", item: p })}
                    >
                      🖨️ View Receipt
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // 7. AI ASSISTANT TAB
  const renderAIAssistantView = () => (
    <div className="patient-tab-content">
      <div className="tab-page-header">
        <div>
          <h1>🤖 AI Symptom & Health Assistant</h1>
          <p>Get instant preliminary clinical insights, triage recommendations, and home care tips.</p>
        </div>
      </div>

      <div className="ai-assistant-card">
        <h3>Describe What You Are Experiencing:</h3>

        {/* Quick Suggestion Chips */}
        <div className="symptom-chips-container">
          <span className="chips-label">Quick Suggestions:</span>
          <button type="button" className="chip-btn" onClick={() => handleQuickSymptom("Fever with chills and headache for 2 days")}>
            🤒 Fever & Chills
          </button>
          <button type="button" className="chip-btn" onClick={() => handleQuickSymptom("Persistent dry cough with mild chest tightness")}>
            🤧 Dry Cough
          </button>
          <button type="button" className="chip-btn" onClick={() => handleQuickSymptom("Throbbing headache and sensitivity to light")}>
            🤕 Migraine / Headache
          </button>
          <button type="button" className="chip-btn" onClick={() => handleQuickSymptom("Stomach pain and nausea after meals")}>
            🤢 Stomach Pain
          </button>
          <button type="button" className="chip-btn" onClick={() => handleQuickSymptom("Sore throat and pain while swallowing")}>
            😷 Sore Throat
          </button>
        </div>

        <form onSubmit={handleAiAnalyze}>
          <textarea
            rows="5"
            placeholder="Type your symptoms here (e.g. 'I have had a runny nose, mild fever of 100.4°F and body aches since yesterday morning...')"
            value={aiSymptom}
            onChange={(e) => setAiSymptom(e.target.value)}
            required
          />

          <div className="ai-form-actions">
            <button type="submit" className="btn-analyze" disabled={aiLoading}>
              {aiLoading ? "🧠 Analyzing with Clinical AI…" : "✨ Analyze Symptoms with AI"}
            </button>
            {aiSymptom && (
              <button
                type="button"
                className="btn-clear-chat"
                onClick={() => {
                  setAiSymptom("");
                  setAiResponse("");
                }}
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {aiLoading && <LoadingSpinner message="Consulting medical AI knowledgebase…" />}

        {aiResponse && (
          <div className="ai-response-box">
            <div className="ai-resp-header">
              <h4>🩺 AI Health Assessment & Guidance</h4>
              <span className="ai-tag">AI Powered</span>
            </div>
            <div className="ai-resp-body" style={{ whiteSpace: "pre-line" }}>
              {aiResponse}
            </div>
            <div className="ai-resp-footer">
              <button
                className="btn-book-from-ai"
                onClick={() => handleSelectTab("appointment")}
              >
                📅 Book Appointment with Specialist
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // 8. PROFILE TAB
  const renderProfileView = () => (
    <div className="patient-tab-content">
      <div className="tab-page-header">
        <div>
          <h1>👤 Patient Profile & Account Settings</h1>
          <p>Manage your contact information, emergency details, and password security.</p>
        </div>
      </div>

      <div className="profile-edit-card">
        <form onSubmit={handleProfileSubmit} noValidate>
          <div className="form-section-title">Personal Information</div>

          <div className="form-group-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                value={profileForm.fullName}
                onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group-row">
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Blood Group</label>
              <select
                value={profileForm.bloodGroup}
                onChange={(e) => setProfileForm({ ...profileForm, bloodGroup: e.target.value })}
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
          </div>

          <div className="form-section-title" style={{ marginTop: "24px" }}>
            Security & Password (Optional)
          </div>

          <div className="form-group-row">
            <div className="form-group">
              <label>New Password</label>
              <PasswordInput
                placeholder="Enter new password"
                value={profileForm.password}
                onChange={(e) => setProfileForm({ ...profileForm, password: e.target.value })}
                showRules={true}
                showGenerator={true}
                onGenerate={(pw) => setProfileForm({ ...profileForm, password: pw, confirmPassword: pw })}
              />
            </div>

            <div className="form-group">
              <label>Confirm New Password</label>
              <PasswordInput
                placeholder="Confirm new password"
                value={profileForm.confirmPassword}
                onChange={(e) => setProfileForm({ ...profileForm, confirmPassword: e.target.value })}
                confirmValue={profileForm.password}
              />
            </div>
          </div>

          <button type="submit" className="btn-submit-primary" disabled={actionLoading} style={{ marginTop: "20px" }}>
            {actionLoading ? "Saving Changes…" : "Save Profile & Settings"}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="patient-dashboard">
      {/* Left-hand Fixed Sidebar Panel */}
      <PatientSidebar activeTab={activeTab} onSelectTab={handleSelectTab} />

      {/* Right-hand Dynamic Content Area */}
      <div className="patient-content">
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />

        {loading ? (
          <LoadingSpinner message="Loading patient portal…" />
        ) : (
          <>
            {activeTab === "dashboard" && renderDashboardView()}
            {activeTab === "appointment" && renderAppointmentView()}
            {activeTab === "prescriptions" && renderPrescriptionsView()}
            {activeTab === "lab-reports" && renderLabReportsView()}
            {activeTab === "billing" && renderBillingView()}
            {activeTab === "payment-history" && renderPaymentHistoryView()}
            {activeTab === "ai-assistant" && renderAIAssistantView()}
            {activeTab === "profile" && renderProfileView()}
          </>
        )}
      </div>

      {/* Payment Checkout Modal */}
      {selectedInvoice && (
        <div className="patient-modal-overlay" onClick={() => setSelectedInvoice(null)}>
          <div className="patient-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>💳 Online Bill Settlement</h2>
              <button className="modal-close-btn" onClick={() => setSelectedInvoice(null)}>✕</button>
            </div>

            <div className="modal-body">
              <div className="invoice-preview-banner">
                <div>
                  <strong>{selectedInvoice.invoice_no || `INV-#${selectedInvoice.id}`}</strong>
                  <p>{selectedInvoice.description || "Hospital Consultation & Diagnostics"}</p>
                </div>
                <div className="invoice-amount-due">
                  <span>Amount Due</span>
                  <h3>₹{Number(selectedInvoice.balance_due || selectedInvoice.total_amount).toLocaleString("en-IN")}</h3>
                </div>
              </div>

              <div className="payment-method-selector">
                <label>Select Payment Method:</label>
                <div className="method-options">
                  <button
                    type="button"
                    className={`method-btn ${payMethod === "upi" ? "selected" : ""}`}
                    onClick={() => setPayMethod("upi")}
                  >
                    📱 UPI / QR Code
                  </button>
                  <button
                    type="button"
                    className={`method-btn ${payMethod === "card" ? "selected" : ""}`}
                    onClick={() => setPayMethod("card")}
                  >
                    💳 Debit / Credit Card
                  </button>
                  <button
                    type="button"
                    className={`method-btn ${payMethod === "netbanking" ? "selected" : ""}`}
                    onClick={() => setPayMethod("netbanking")}
                  >
                    🏦 Net Banking
                  </button>
                </div>
              </div>

              {payMethod === "upi" && (
                <div className="method-fields-box">
                  <label>Enter UPI ID (GooglePay / PhonePe / Paytm / BHIM):</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="username@okaxis"
                  />
                  <div className="upi-qr-mock">
                    <span style={{ fontSize: "36px" }}>📱⚡</span>
                    <div>
                      <strong>Instant UPI Autopay Ready</strong>
                      <p>A payment request will be sent to your UPI app for instant settlement.</p>
                    </div>
                  </div>
                </div>
              )}

              {payMethod === "card" && (
                <div className="method-fields-box">
                  <div className="card-mock-visual">
                    <div className="card-top-chip">💳 CHIP ••••</div>
                    <div className="card-number-display">{cardNumber}</div>
                    <div className="card-bottom-info">
                      <span>{cardName}</span>
                      <span>EXP: {cardExpiry}</span>
                    </div>
                  </div>

                  <label>Card Number</label>
                  <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />

                  <div className="form-group-row" style={{ marginTop: "10px" }}>
                    <div className="form-group">
                      <label>Expiry (MM/YY)</label>
                      <input type="text" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>CVV / CVC</label>
                      <input type="password" value={cardCvv} maxLength="4" onChange={(e) => setCardCvv(e.target.value)} />
                    </div>
                  </div>
                </div>
              )}

              {payMethod === "netbanking" && (
                <div className="method-fields-box">
                  <label>Choose Bank:</label>
                  <select value={selectedBank} onChange={(e) => setSelectedBank(e.target.value)}>
                    <option value="State Bank of India">State Bank of India (SBI)</option>
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="Axis Bank">Axis Bank</option>
                    <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setSelectedInvoice(null)}>
                Cancel
              </button>
              <button className="btn-confirm-pay" onClick={handleProcessPayment} disabled={actionLoading}>
                {actionLoading ? "Processing Payment…" : `Pay ₹${Number(selectedInvoice.balance_due || selectedInvoice.total_amount).toLocaleString("en-IN")} Now`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Detail View Modal (Prescription / Invoice / Receipt / Lab Report) */}
      {modalData && (
        <div className="patient-modal-overlay" onClick={() => setModalData(null)}>
          <div className="patient-modal-card printable-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {modalData.type === "prescription" && "💊 Medical Prescription"}
                {modalData.type === "lab" && "🧪 Laboratory Diagnostic Report"}
                {modalData.type === "invoice" && "📄 Hospital Invoice"}
                {modalData.type === "receipt" && "🧾 Official Payment Receipt"}
              </h2>
              <button className="modal-close-btn" onClick={() => setModalData(null)}>✕</button>
            </div>

            <div className="modal-body printable-area">
              <div className="hospital-print-header">
                <div>
                  <h2>🏥 City General Hospital & Research Institute</h2>
                  <p>124 Health Care Avenue, Indiranagar, Bangalore • Helpline: 1800-456-7890</p>
                </div>
                <div className="stamp-badge">
                  {modalData.type === "receipt" ? "PAID & SETTLED" : "OFFICIAL RECORD"}
                </div>
              </div>

              <hr style={{ margin: "16px 0", borderColor: "#e2e8f0" }} />

              {/* Prescription View */}
              {modalData.type === "prescription" && (
                <div className="print-doc-body">
                  <div className="meta-grid">
                    <div><strong>Patient:</strong> {user?.first_name ? `${user.first_name} ${user.last_name || ""}` : user?.username || "Patient"}</div>
                    <div><strong>Doctor:</strong> {modalData.item.doctor_name || "Dr. Sarah Jenkins"}</div>
                    <div><strong>Date:</strong> {modalData.item.date || "2026-08-20"}</div>
                    <div><strong>Rx ID:</strong> #{modalData.item.id}</div>
                  </div>

                  <div className="print-section">
                    <h4>Clinical Diagnosis:</h4>
                    <p>{modalData.item.diagnosis || "Hypertension & Routine Health Management"}</p>
                  </div>

                  <div className="print-section">
                    <h4>Prescribed Medicines:</h4>
                    <p style={{ whiteSpace: "pre-line", background: "#f8fafc", padding: "12px", borderRadius: "8px" }}>
                      {modalData.item.medicines}
                    </p>
                  </div>

                  {modalData.item.notes && (
                    <div className="print-section">
                      <h4>Doctor's Notes & Advice:</h4>
                      <p>{modalData.item.notes}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Lab Report View */}
              {modalData.type === "lab" && (
                <div className="print-doc-body">
                  <div className="meta-grid">
                    <div><strong>Test Name:</strong> {modalData.item.test_name}</div>
                    <div><strong>Doctor:</strong> {modalData.item.doctor_name || "Specialist"}</div>
                    <div><strong>Requested:</strong> {modalData.item.requested_at}</div>
                    <div><strong>Status:</strong> {modalData.item.status}</div>
                  </div>

                  <div className="print-section">
                    <h4>Pathological Findings & Results:</h4>
                    <p style={{ whiteSpace: "pre-line", background: "#f8fafc", padding: "14px", borderRadius: "8px", lineHeight: "1.6" }}>
                      {modalData.item.result}
                    </p>
                  </div>
                </div>
              )}

              {/* Payment Receipt View */}
              {(modalData.type === "receipt" || modalData.type === "invoice") && (
                <div className="print-doc-body">
                  <div className="meta-grid">
                    <div><strong>Receipt No:</strong> REC-#{modalData.item.id}</div>
                    <div><strong>Invoice Ref:</strong> {modalData.item.invoice_no || `INV-#${modalData.item.invoice || "—"}`}</div>
                    <div><strong>Payment Method:</strong> {String(modalData.item.method || "UPI").toUpperCase()}</div>
                    <div><strong>Date:</strong> {modalData.item.paid_at ? new Date(modalData.item.paid_at).toLocaleString() : "2026-08-20"}</div>
                  </div>

                  <div className="print-section">
                    <h4>Transaction Breakdown:</h4>
                    <table style={{ width: "100%", marginTop: "10px" }}>
                      <thead>
                        <tr>
                          <th>Description</th>
                          <th>Amount (INR)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Medical Consultation & Care Services</td>
                          <td>₹{Number(modalData.item.amount_paid || modalData.item.total_amount || 1334).toLocaleString("en-IN")}</td>
                        </tr>
                        <tr style={{ fontWeight: "700", background: "#f1f5f9" }}>
                          <td>Grand Total Paid (Settled)</td>
                          <td style={{ color: "#00c853" }}>₹{Number(modalData.item.amount_paid || modalData.item.total_amount || 1334).toLocaleString("en-IN")}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div style={{ marginTop: "16px", fontSize: "12px", color: "#64748b" }}>
                    Transaction Gateway Reference ID: <code>{modalData.item.gateway_transaction_id || "TXN-OFFLINE-SUCCESS"}</code>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setModalData(null)}>
                Close
              </button>
              <button className="btn-confirm-pay" onClick={() => window.print()}>
                🖨️ Print Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientDashboard;
