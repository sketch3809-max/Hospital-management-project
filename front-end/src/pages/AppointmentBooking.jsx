import { useEffect, useMemo, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { createAppointment } from "../services/appointments";
import { getDoctors, getDepartments } from "../services/doctors";
import { getPatients } from "../services/patients";
import useAuth from "../hooks/useAuth";
import { getApiError, getList } from "../utils/apiError";
import { required, firstError } from "../utils/validation";
import "../styles/appointment.css";

function doctorLabel(d) {
  const u = d.user_detail || {};
  const name =
    [u.first_name, u.last_name].filter(Boolean).join(" ") ||
    u.username ||
    d.name ||
    `Doctor #${d.id}`;
  return name.startsWith("Dr") ? name : `Dr. ${name}`;
}

function patientLabel(p) {
  const u = p.user_detail || {};
  return (
    [u.first_name, u.last_name].filter(Boolean).join(" ") ||
    u.username ||
    `Patient #${p.id}`
  );
}

function AppointmentBooking() {
  const { user, isPatient, isReceptionist, isAdmin } = useAuth();
  const [form, setForm] = useState({
    patient: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    symptoms: "",
  });
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [myPatientId, setMyPatientId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bootLoading, setBootLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const canPickPatient = isReceptionist || isAdmin;

  useEffect(() => {
    async function load() {
      try {
        const [docRes, deptRes, patientRes] = await Promise.all([
          getDoctors(),
          getDepartments(),
          getPatients(),
        ]);

        const doctorList = getList(docRes.data);
        setDoctors(doctorList);
        setDepartments(getList(deptRes.data));

        const patientList = getList(patientRes.data);
        setPatients(patientList);

        if (isPatient && patientList.length > 0) {
          const mine =
            patientList.find((p) => p.user === user?.id || p.user_detail?.id === user?.id) ||
            patientList[0];
          setMyPatientId(mine.id);
          setForm((prev) => ({ ...prev, patient: String(mine.id) }));
        }
      } catch (err) {
        setError(getApiError(err, "Could not load booking data. Are you logged in?"));
      } finally {
        setBootLoading(false);
      }
    }
    load();
  }, [user, isPatient]);

  const filteredDoctors = useMemo(() => {
    if (!form.department) return doctors;
    return doctors.filter((d) => {
      const deptId = d.department;
      const deptName = (d.department_name || "").toLowerCase();
      return (
        String(deptId) === String(form.department) ||
        deptName === String(form.department).toLowerCase()
      );
    });
  }, [doctors, form.department]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      // Reset doctor when department changes
      if (name === "department") next.doctor = "";
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const patientId = canPickPatient ? form.patient : myPatientId || form.patient;

    const validationError = firstError({
      patient: required(patientId, "Patient"),
      department: required(form.department, "Department"),
      doctor: required(form.doctor, "Doctor"),
      date: required(form.date, "Date"),
      time: required(form.time, "Time"),
      symptoms: required(form.symptoms, "Symptoms"),
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    // Backend expects integer PKs for patient & doctor
    const payload = {
      patient: Number(patientId),
      doctor: Number(form.doctor),
      appointment_date: form.date,
      appointment_time: form.time,
      reason: form.symptoms,
      status: "pending",
    };

    setLoading(true);
    try {
      await createAppointment(payload);
      setSuccess("Appointment booked successfully!");
      setForm((prev) => ({
        ...prev,
        department: "",
        doctor: "",
        date: "",
        time: "",
        symptoms: "",
        patient: canPickPatient ? "" : prev.patient,
      }));
    } catch (err) {
      setError(getApiError(err, "Could not book appointment."));
    } finally {
      setLoading(false);
    }
  };

  const selectedPatientName = (() => {
    const id = Number(myPatientId || form.patient);
    const p = patients.find((x) => x.id === id);
    return p ? patientLabel(p) : user?.first_name || user?.username || "";
  })();

  return (
    <div className="appointment-container">
      <div className="appointment-form">
        <h1>Book an Appointment</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />
        {bootLoading && <LoadingSpinner message="Loading doctors…" />}

        <form onSubmit={handleSubmit} noValidate>
          {canPickPatient ? (
            <>
              <label>Patient</label>
              <select
                name="patient"
                value={form.patient}
                onChange={handleChange}
                required
              >
                <option value="">Select Patient</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {patientLabel(p)}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <>
              <label>Patient</label>
              <input type="text" value={selectedPatientName} readOnly />
            </>
          )}

          <label>Department</label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          <label>Doctor</label>
          <select name="doctor" value={form.doctor} onChange={handleChange} required>
            <option value="">Select Doctor</option>
            {filteredDoctors.length === 0 ? (
              <option value="" disabled>
                No doctors in this department
              </option>
            ) : (
              filteredDoctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {doctorLabel(d)}
                  {d.specialization ? ` — ${d.specialization}` : ""}
                </option>
              ))
            )}
          </select>

          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <label>Time</label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />

          <label>Symptoms</label>
          <textarea
            name="symptoms"
            rows="4"
            placeholder="Describe your symptoms..."
            value={form.symptoms}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading || bootLoading || doctors.length === 0}>
            {loading ? "Booking…" : "Book Appointment"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AppointmentBooking;
