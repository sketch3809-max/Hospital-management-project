import { useEffect, useState } from "react";
import PatientSidebar from "../components/PatientSidebar";
import PatientTopbar from "../components/PatientTopbar";
import PatientCard from "../components/PatientCard";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { getAppointments, getPrescriptions } from "../services/appointments";
import { getLabReports } from "../services/laboratory";
import { getInvoices } from "../services/billing";
import { getCount, getList } from "../utils/apiError";
import "../styles/patient.css";

function PatientDashboard() {
  const [counts, setCounts] = useState({
    appointments: "…",
    prescriptions: "…",
    labReports: "…",
    pendingBills: "…",
  });
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [appointmentsRes, prescriptionsRes, labReportsRes, invoicesRes] =
          await Promise.all([
            getAppointments(),
            getPrescriptions(),
            getLabReports(),
            getInvoices({ status: "unpaid" }),
          ]);

        setCounts({
          appointments: getCount(appointmentsRes.data),
          prescriptions: getCount(prescriptionsRes.data),
          labReports: getCount(labReportsRes.data),
          pendingBills: getCount(invoicesRes.data),
        });

        setRecentAppointments(getList(appointmentsRes.data).slice(0, 5));
      } catch (err) {
        setError("Couldn't load dashboard data. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="patient-dashboard">
      <PatientSidebar />
      <div className="patient-content">
        <PatientTopbar />

        <ErrorMessage message={error} onClose={() => setError("")} />

        <div className="patient-cards">
          <PatientCard title="Upcoming Appointments" value={counts.appointments} />
          <PatientCard title="Prescriptions" value={counts.prescriptions} />
          <PatientCard title="Lab Reports" value={counts.labReports} />
          <PatientCard title="Pending Bills" value={counts.pendingBills} />
        </div>

        <div className="patient-table">
          <h2>My Recent Appointments</h2>
          {loading ? (
            <LoadingSpinner message="Loading appointments…" />
          ) : recentAppointments.length === 0 ? (
            <p>No appointments yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map((appt) => (
                  <tr key={appt.id}>
                    <td>{appt.doctor_name || appt.doctor || "—"}</td>
                    <td>{appt.appointment_date || appt.date || "—"}</td>
                    <td>{appt.appointment_time || appt.time || "—"}</td>
                    <td>{appt.status || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;
