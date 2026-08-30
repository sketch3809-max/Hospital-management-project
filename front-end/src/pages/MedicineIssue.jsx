import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { getMedicines, issueMedicine } from "../services/pharmacy";
import { getPatients } from "../services/patients";
import { getPrescriptions } from "../services/appointments";
import { getApiError, getList } from "../utils/apiError";
import { medicineLabel, patientLabel } from "../utils/labels";
import { required, isPositiveNumber, firstError } from "../utils/validation";
import "../styles/medicineIssue.css";

function MedicineIssue() {
  const [form, setForm] = useState({
    patient: "",
    prescription: "",
    medicine: "",
    quantity: "",
  });
  const [patients, setPatients] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [bootLoading, setBootLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [pRes, mRes, rxRes] = await Promise.all([
          getPatients(),
          getMedicines(),
          getPrescriptions().catch(() => ({ data: [] })),
        ]);
        setPatients(getList(pRes.data));
        setMedicines(getList(mRes.data));
        setPrescriptions(getList(rxRes.data));
      } catch (err) {
        setError(getApiError(err, "Could not load pharmacy data."));
      } finally {
        setBootLoading(false);
      }
    }
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = firstError({
      patient: required(form.patient, "Patient"),
      medicine: required(form.medicine, "Medicine"),
      quantity: isPositiveNumber(form.quantity, "Quantity"),
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        patient: Number(form.patient),
        medicine: Number(form.medicine),
        quantity: Number(form.quantity),
        status: "dispensed",
      };
      if (form.prescription) payload.prescription = Number(form.prescription);

      await issueMedicine(payload);
      setSuccess("Medicine issued successfully!");
      setForm({ patient: "", prescription: "", medicine: "", quantity: "" });
    } catch (err) {
      setError(getApiError(err, "Could not issue medicine."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="medicine-issue-container">
      <div className="medicine-issue-card">
        <h1>Medicine Issue</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />
        {bootLoading && <LoadingSpinner message="Loading…" />}

        <form onSubmit={handleSubmit} noValidate>
          <label>Patient</label>
          <select name="patient" value={form.patient} onChange={handleChange} required>
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {patientLabel(p)}
              </option>
            ))}
          </select>

          <label>Prescription (optional)</label>
          <select name="prescription" value={form.prescription} onChange={handleChange}>
            <option value="">None</option>
            {prescriptions.map((rx) => (
              <option key={rx.id} value={rx.id}>
                #{rx.id} — {rx.diagnosis?.slice(0, 40) || "Prescription"}
              </option>
            ))}
          </select>

          <label>Medicine</label>
          <select name="medicine" value={form.medicine} onChange={handleChange} required>
            <option value="">Select Medicine</option>
            {medicines.map((m) => (
              <option key={m.id} value={m.id}>
                {medicineLabel(m)}
              </option>
            ))}
          </select>

          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            placeholder="Enter Quantity"
            value={form.quantity}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading || medicines.length === 0}>
            {loading ? "Issuing…" : "Issue Medicine"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default MedicineIssue;
