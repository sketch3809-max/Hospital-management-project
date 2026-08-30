import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  createLabReport,
  getLabReports,
  getLabTests,
  updateLabReport,
} from "../services/laboratory";
import { getPatients } from "../services/patients";
import { getDoctors } from "../services/doctors";
import { getApiError, getList } from "../utils/apiError";
import { doctorLabel, patientLabel } from "../utils/labels";
import { required, firstError } from "../utils/validation";
import "../styles/labreport.css";

function LabReport() {
  const [mode, setMode] = useState("update"); // update existing | create new
  const [form, setForm] = useState({
    report: "",
    patient: "",
    doctor: "",
    test: "",
    result: "",
  });
  const [reports, setReports] = useState([]);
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
        const [rRes, pRes, dRes, tRes] = await Promise.all([
          getLabReports(),
          getPatients(),
          getDoctors(),
          getLabTests(),
        ]);
        setReports(getList(rRes.data));
        setPatients(getList(pRes.data));
        setDoctors(getList(dRes.data));
        setTests(getList(tRes.data));
      } catch (err) {
        setError(getApiError(err, "Could not load lab data."));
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

    if (mode === "update") {
      const validationError = firstError({
        report: required(form.report, "Report"),
        result: required(form.result, "Result"),
      });
      if (validationError) {
        setError(validationError);
        return;
      }
      setLoading(true);
      try {
        await updateLabReport(Number(form.report), {
          result: form.result,
          status: "completed",
          completed_at: new Date().toISOString(),
        });
        setSuccess("Lab report updated successfully!");
        setForm((prev) => ({ ...prev, report: "", result: "" }));
        const { data } = await getLabReports();
        setReports(getList(data));
      } catch (err) {
        setError(getApiError(err, "Could not update lab report."));
      } finally {
        setLoading(false);
      }
      return;
    }

    const validationError = firstError({
      patient: required(form.patient, "Patient"),
      doctor: required(form.doctor, "Doctor"),
      test: required(form.test, "Test"),
      result: required(form.result, "Result"),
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
        result: form.result,
        status: "completed",
        completed_at: new Date().toISOString(),
      });
      setSuccess("Lab report uploaded successfully!");
      setForm({ report: "", patient: "", doctor: "", test: "", result: "" });
    } catch (err) {
      setError(getApiError(err, "Could not upload lab report."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="labreport-container">
      <div className="labreport-form">
        <h1>Lab Report</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />
        {bootLoading && <LoadingSpinner message="Loading…" />}

        <label>Mode</label>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          style={{ marginBottom: 12 }}
        >
          <option value="update">Update existing request</option>
          <option value="create">Create completed report</option>
        </select>

        <form onSubmit={handleSubmit} noValidate>
          {mode === "update" ? (
            <>
              <label>Pending / Existing Report</label>
              <select name="report" value={form.report} onChange={handleChange} required>
                <option value="">Select Report</option>
                {reports.map((r) => (
                  <option key={r.id} value={r.id}>
                    #{r.id} — {r.patient_name || "Patient"} / {r.test_name || `Test ${r.test}`} (
                    {r.status})
                  </option>
                ))}
              </select>
            </>
          ) : (
            <>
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

              <label>Test</label>
              <select name="test" value={form.test} onChange={handleChange} required>
                <option value="">Select Test</option>
                {tests.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </>
          )}

          <label>Result</label>
          <textarea
            name="result"
            rows="4"
            placeholder="Enter Test Result"
            value={form.result}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Saving…" : mode === "update" ? "Update Report" : "Upload Report"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LabReport;
