import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { createLabReport, getLabTests } from "../services/laboratory";
import { getPatients } from "../services/patients";
import { getDoctors } from "../services/doctors";
import { getApiError, getList } from "../utils/apiError";
import { doctorLabel, patientLabel } from "../utils/labels";
import { required, firstError } from "../utils/validation";
import "../styles/labTests.css";

/**
 * Creates a LabReport with status=requested.
 * (Backend LabTest model is the catalog; requests are LabReport rows.)
 */
function LabTests() {
  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    test: "",
    remarks: "",
  });
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [tests, setTests] = useState([]);
  const [bootLoading, setBootLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [pRes, dRes, tRes] = await Promise.all([
          getPatients(),
          getDoctors(),
          getLabTests(),
        ]);
        setPatients(getList(pRes.data));
        setDoctors(getList(dRes.data));
        setTests(getList(tRes.data));
      } catch (err) {
        setError(getApiError(err, "Could not load lab request data."));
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
      doctor: required(form.doctor, "Doctor"),
      test: required(form.test, "Test"),
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await createLabReport({
        patient: Number(form.patient),
        doctor: Number(form.doctor),
        test: Number(form.test),
        status: "requested",
        result: form.remarks || "",
      });
      setSuccess("Lab test requested successfully!");
      setForm({ patient: "", doctor: "", test: "", remarks: "" });
    } catch (err) {
      setError(getApiError(err, "Could not request lab test."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lab-tests-container">
      <div className="lab-tests-card">
        <h1>Lab Test Request</h1>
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

          <label>Doctor</label>
          <select name="doctor" value={form.doctor} onChange={handleChange} required>
            <option value="">Select Doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {doctorLabel(d)}
              </option>
            ))}
          </select>

          <label>Test Type</label>
          <select name="test" value={form.test} onChange={handleChange} required>
            <option value="">Select Test</option>
            {tests.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
                {t.price != null ? ` — ₹${t.price}` : ""}
              </option>
            ))}
          </select>

          <label>Remarks</label>
          <textarea
            name="remarks"
            rows="4"
            placeholder="Enter Remarks"
            value={form.remarks}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading || tests.length === 0}>
            {loading ? "Requesting…" : "Request Lab Test"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LabTests;
