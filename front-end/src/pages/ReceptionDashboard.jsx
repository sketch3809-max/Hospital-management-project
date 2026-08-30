import { useEffect, useState } from "react";
import ReceptionSidebar from "../components/ReceptionSidebar";
import ReceptionTopbar from "../components/ReceptionTopbar";
import ReceptionCard from "../components/ReceptionCard";
import ReceptionTable from "../components/ReceptionTable";
import ErrorMessage from "../components/ErrorMessage";
import { getReceptionDashboard } from "../services/dashboard";
import { getApiError } from "../utils/apiError";
import "../styles/reception.css";

function ReceptionDashboard() {
  const [stats, setStats] = useState({
    appointments: 35,
    newPatients: 12,
    doctors: 18,
    tokens: 9,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    getReceptionDashboard()
      .then(({ data }) => {
        setStats({
          appointments: data.appointments_today ?? data.appointments ?? 35,
          newPatients: data.new_patients ?? data.newPatients ?? 12,
          doctors: data.doctors_available ?? data.doctors ?? 18,
          tokens: data.token_queue ?? data.tokens ?? 9,
        });
      })
      .catch((err) => setError(getApiError(err, "")));
  }, []);

  return (
    <div className="reception-dashboard">
      <ReceptionSidebar />
      <div className="reception-content">
        <ReceptionTopbar />
        <ErrorMessage message={error} onClose={() => setError("")} />
        <div className="reception-cards">
          <ReceptionCard title="Today's Appointments" value={stats.appointments} />
          <ReceptionCard title="New Patients" value={stats.newPatients} />
          <ReceptionCard title="Doctors Available" value={stats.doctors} />
          <ReceptionCard title="Token Queue" value={String(stats.tokens).padStart(2, "0")} />
        </div>
        <ReceptionTable />
      </div>
    </div>
  );
}

export default ReceptionDashboard;
