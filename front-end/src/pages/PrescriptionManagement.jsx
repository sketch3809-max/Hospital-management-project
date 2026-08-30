import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  createPrescription,
  getAppointments,
} from "../services/appointments";
import { getApiError, getList } from "../utils/apiError";
import { appointmentLabel } from "../utils/labels";
import { required, firstError } from "../utils/validation";
import "../styles/prescription.css";

function PrescriptionManagement() {
  const [form, setForm] = useState({
    appointment: "",
    diagnosis: "",
    medicines: "",
    dosage: "",
    advice: "",
  });
  const [appointments, setAppointments] = useState([]);
  const [bootLoading, setBootLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getAppointments()
      .then((res) => {
        // Prefer appointments that don't already have a prescription
        const list = getList(res.data).filter((a) => !a.prescription);
        setAppointments(list.length ? list : getList(res.data));
      })
      .catch((err) => setError(getApiError(err, "Could not load appointments.")))
      .finally(() => setBootLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = firstError({
      appointment: required(form.appointment, "Appointment"),
      diagnosis: required(form.diagnosis, "Diagnosis"),
      medicines: required(form.medicines, "Medicines"),
      dosage: required(form.dosage, "Dosage"),
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await createPrescription({
        appointment: Number(form.appointment),
        diagnosis: form.diagnosis,
        medicines: `${form.medicines}\nDosage: ${form.dosage}`,
        notes: form.advice,
      });
      setSuccess("Prescription saved successfully!");
      setAppointments((prev) => prev.filter((a) => String(a.id) !== String(form.appointment)));
      setForm({
        appointment: "",
        diagnosis: "",
        medicines: "",
        dosage: "",
        advice: "",
      });
    } catch (err) {
      setError(getApiError(err, "Could not save prescription."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="prescription-container">
      <div className="prescription-form">
        <h1>Prescription Management</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />
        {bootLoading && <LoadingSpinner message="Loading appointments…" />}

        <form onSubmit={handleSubmit} noValidate>
          <label>Appointment</label>
          <select
            name="appointment"
            value={form.appointment}
            onChange={handleChange}
            required
          >
            <option value="">Select Appointment</option>
            {appointments.map((a) => (
              <option key={a.id} value={a.id}>
                {appointmentLabel(a)}
              </option>
            ))}
          </select>

          <label>Diagnosis</label>
          <textarea
            name="diagnosis"
            rows="3"
            placeholder="Enter Diagnosis"
            value={form.diagnosis}
            onChange={handleChange}
            required
          />

          <label>Medicines</label>
          <textarea
            name="medicines"
            rows="3"
            placeholder="Enter Medicines"
            value={form.medicines}
            onChange={handleChange}
            required
          />

          <label>Dosage</label>
          <textarea
            name="dosage"
            rows="2"
            placeholder="Enter Dosage"
            value={form.dosage}
            onChange={handleChange}
            required
          />

          <label>Advice / Notes</label>
          <textarea
            name="advice"
            rows="3"
            placeholder="Additional Advice"
            value={form.advice}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading || appointments.length === 0}>
            {loading ? "Saving…" : "Save Prescription"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PrescriptionManagement;
