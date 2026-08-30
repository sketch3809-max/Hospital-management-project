import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import PasswordInput from "../components/PasswordInput";
import { register as registerUser } from "../services/auth";
import { getPatients, updatePatient } from "../services/patients";
import { createAppointment } from "../services/appointments";
import { getDoctors } from "../services/doctors";
import { getApiError, getList } from "../utils/apiError";
import { doctorLabel } from "../utils/labels";
import { required, isPhone, firstError, isEmail, minLength } from "../utils/validation";
import "../styles/registerPatient.css";


function RegisterPatient() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
    gender: "",
    phone: "",
    address: "",
    blood_group: "",
    symptoms: "",
    doctor: "",
    date: "",
    time: "",
  });
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getDoctors()
      .then((res) => setDoctors(getList(res.data)))
      .catch(() => setDoctors([]));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const [firstName, ...rest] = form.name.trim().split(" ");
    const lastName = rest.join(" ");

    const validationError = firstError({
      username: required(form.username, "Username"),
      email: isEmail(form.email),
      password: minLength(form.password, 6, "Password"),
      name: required(form.name, "Patient name"),
      gender: required(form.gender, "Gender"),
      phone: isPhone(form.phone),
      address: required(form.address, "Address"),
      blood_group: required(form.blood_group, "Blood group"),
      doctor: required(form.doctor, "Doctor"),
      date: required(form.date, "Appointment date"),
      time: required(form.time, "Appointment time"),
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      // 1) Create user (signal auto-creates Patient profile)
      await registerUser({
        username: form.username,
        email: form.email,
        password: form.password,
        password2: form.password,
        first_name: firstName || "",
        last_name: lastName || "",
        role: "patient",
        phone_number: form.phone,
      });

      // 2) Find patient profile and update medical fields + address/gender on user via patient list
      const { data: patientData } = await getPatients({ search: firstName || form.username });
      const patients = getList(patientData);
      const patient =
        patients.find((p) => p.user_detail?.username === form.username) || patients[0];

      if (!patient) {
        throw new Error("Patient profile was not created. Check backend signals.");
      }

      await updatePatient(patient.id, {
        blood_group: form.blood_group,
        allergies: form.symptoms,
      });

      // 3) Book first appointment with selected doctor
      await createAppointment({
        patient: patient.id,
        doctor: Number(form.doctor),
        appointment_date: form.date,
        appointment_time: form.time,
        reason: form.symptoms,
        status: "pending",
      });

      setSuccess("Patient registered and appointment booked!");
      setForm({
        username: "",
        email: "",
        password: "",
        name: "",
        gender: "",
        phone: "",
        address: "",
        blood_group: "",
        symptoms: "",
        doctor: "",
        date: "",
        time: "",
      });
    } catch (err) {
      setError(getApiError(err, "Could not register patient."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-patient-container">
      <div className="register-patient-card">
        <h1>Register Patient</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />

        <form onSubmit={handleSubmit} noValidate>
          <label>Username</label>
          <input
            type="text"
            name="username"
            placeholder="Login username"
            value={form.username}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Temporary Password</label>
          <PasswordInput
            name="password"
            placeholder="Temporary password"
            value={form.password}
            onChange={handleChange}
            showRules={true}
            showGenerator={true}
            onGenerate={(pwd) => setForm((prev) => ({ ...prev, password: pwd }))}
            required
          />


          <label>Patient Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Patient Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Gender</label>
          <select name="gender" value={form.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label>Address</label>
          <textarea
            name="address"
            rows="3"
            placeholder="Enter Address"
            value={form.address}
            onChange={handleChange}
            required
          />

          <label>Blood Group</label>
          <select
            name="blood_group"
            value={form.blood_group}
            onChange={handleChange}
            required
          >
            <option value="">Select Blood Group</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </select>

          <label>Symptoms</label>
          <textarea
            name="symptoms"
            rows="3"
            placeholder="Enter Symptoms"
            value={form.symptoms}
            onChange={handleChange}
          />

          <label>Doctor</label>
          <select name="doctor" value={form.doctor} onChange={handleChange} required>
            <option value="">Select Doctor</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {doctorLabel(d)}
              </option>
            ))}
          </select>

          <label>Appointment Date</label>
          <input type="date" name="date" value={form.date} onChange={handleChange} required />

          <label>Appointment Time</label>
          <input type="time" name="time" value={form.time} onChange={handleChange} required />

          <button type="submit" disabled={loading || doctors.length === 0}>
            {loading ? "Registering…" : "Register Patient"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPatient;
