import { useState, useEffect } from "react";
import { getPrescriptions } from "../services/appointments";
import { getList } from "../utils/apiError";
import "../styles/prescription.css";

function PrescriptionTable() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getPrescriptions();
        const list = getList(res.data);
        setPrescriptions(list);
      } catch (err) {
        console.error("Failed to load prescriptions", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p style={{ padding: "1rem", color: "#94a3b8" }}>Loading prescriptions...</p>;

  return (
    <div className="prescription-table">
      <h2>Prescription Records</h2>
      {prescriptions.length === 0 ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>No prescriptions found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Diagnosis</th>
              <th>Prescribed Medicines</th>
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((rx) => (
              <tr key={rx.id}>
                <td>#{rx.id}</td>
                <td>{rx.diagnosis || "Clinical Diagnosis"}</td>
                <td style={{ whiteSpace: "pre-line" }}>{rx.medicines || "—"}</td>
                <td>{rx.created_at ? new Date(rx.created_at).toLocaleDateString() : rx.date || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PrescriptionTable;

