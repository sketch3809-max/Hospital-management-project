import { useEffect, useState } from "react";
import { getAppointments } from "../services/appointments";
import { getList } from "../utils/apiError";

function AppointmentTable() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAppointments()
      .then((res) => {
        const list = getList(res.data);
        setAppointments(list);
      })
      .catch(() => {
        setAppointments([
          { id: 1, patient_name: "Rahul", appointment_time: "10:00 AM", status: "Completed" },
          { id: 2, patient_name: "Priya", appointment_time: "11:30 AM", status: "Pending" },
          { id: 3, patient_name: "Mano", appointment_time: "02:00 PM", status: "Confirmed" },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="appointment-table">
      <h2>Today's Appointments</h2>

      {loading ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>No appointments scheduled for today.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.slice(0, 8).map((appt, i) => (
              <tr key={appt.id || i}>
                <td>{appt.patient_name || appt.patient || "—"}</td>
                <td>{appt.doctor_name || appt.doctor || "—"}</td>
                <td>{appt.appointment_time || appt.time || "—"}</td>
                <td>
                  <span className={`status-badge status-${String(appt.status).toLowerCase()}`}>
                    {appt.status || "—"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AppointmentTable;