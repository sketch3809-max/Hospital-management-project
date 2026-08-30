import { useEffect, useState } from "react";
import LaboratorySidebar from "../components/LaboratorySidebar";
import LaboratoryTopbar from "../components/LaboratoryTopbar";
import LaboratoryCard from "../components/LaboratoryCard";
import LaboratoryTable from "../components/LaboratoryTable";
import ErrorMessage from "../components/ErrorMessage";
import { getLaboratoryDashboard } from "../services/dashboard";
import { getApiError } from "../utils/apiError";
import "../styles/laboratory.css";

function LaboratoryDashboard() {
  const [stats, setStats] = useState({
    pending: 25,
    completed: 40,
    reports: 18,
    emergency: 5,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    getLaboratoryDashboard()
      .then(({ data }) => {
        setStats({
          pending: data.pending_tests ?? data.pending ?? 25,
          completed: data.completed_tests ?? data.completed ?? 40,
          reports: data.todays_reports ?? data.reports ?? 18,
          emergency: data.emergency_tests ?? data.emergency ?? 5,
        });
      })
      .catch((err) => setError(getApiError(err, "")));
  }, []);

  return (
    <div className="laboratory-dashboard">
      <LaboratorySidebar />
      <div className="laboratory-content">
        <LaboratoryTopbar />
        <ErrorMessage message={error} onClose={() => setError("")} />
        <div className="laboratory-cards">
          <LaboratoryCard title="Pending Tests" value={stats.pending} />
          <LaboratoryCard title="Completed Tests" value={stats.completed} />
          <LaboratoryCard title="Today's Reports" value={stats.reports} />
          <LaboratoryCard
            title="Emergency Tests"
            value={String(stats.emergency).padStart(2, "0")}
          />
        </div>
        <LaboratoryTable />
      </div>
    </div>
  );
}

export default LaboratoryDashboard;
