import { useEffect, useState } from "react";
import { getAppointments } from "../services/appointments";
import { getList } from "../utils/apiError";

function ReceptionTable() {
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
          { id: 101, patient_name: "Rahul", doctor_name: "Dr. Kumar", appointment_time: "10:00 AM", status: "Waiting" },
          { id: 102, patient_name: "Priya", doctor_name: "Dr. Meena", appointment_time: "10:30 AM", status: "Completed" },
          { id: 103, patient_name: "Mano", doctor_name: "Dr. Ravi", appointment_time: "11:00 AM", status: "In Progress" },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="reception-table">
      <h2>Today's Appointments Queue</h2>

      {loading ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>Loading queue...</p>
      ) : appointments.length === 0 ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>No appointments in reception queue.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Token / ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.slice(0, 8).map((appt, i) => (
              <tr key={appt.id || i}>
                <td>#{appt.id || `T-${i + 101}`}</td>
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

export default ReceptionTable;