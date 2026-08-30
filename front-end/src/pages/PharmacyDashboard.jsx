import { useEffect, useState } from "react";
import PharmacySidebar from "../components/PharmacySidebar";
import PharmacyTopbar from "../components/PharmacyTopbar";
import PharmacyCard from "../components/PharmacyCard";
import PharmacyTable from "../components/PharmacyTable";
import ErrorMessage from "../components/ErrorMessage";
import { getPharmacyDashboard } from "../services/dashboard";
import { getApiError } from "../utils/apiError";
import "../styles/pharmacy.css";

function PharmacyDashboard() {
  const [stats, setStats] = useState({
    medicines: 450,
    lowStock: 15,
    sales: 120,
    prescriptions: 68,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    getPharmacyDashboard()
      .then(({ data }) => {
        setStats({
          medicines: data.available_medicines ?? data.medicines ?? 450,
          lowStock: data.low_stock ?? data.lowStock ?? 15,
          sales: data.todays_sales ?? data.sales ?? 120,
          prescriptions: data.prescriptions ?? 68,
        });
      })
      .catch((err) => setError(getApiError(err, "")));
  }, []);

  return (
    <div className="pharmacy-dashboard">
      <PharmacySidebar />
      <div className="pharmacy-content">
        <PharmacyTopbar />
        <ErrorMessage message={error} onClose={() => setError("")} />
        <div className="pharmacy-cards">
          <PharmacyCard title="Available Medicines" value={stats.medicines} />
          <PharmacyCard title="Low Stock" value={stats.lowStock} />
          <PharmacyCard title="Today's Sales" value={stats.sales} />
          <PharmacyCard title="Prescriptions" value={stats.prescriptions} />
        </div>
        <PharmacyTable />
      </div>
    </div>
  );
}

export default PharmacyDashboard;
