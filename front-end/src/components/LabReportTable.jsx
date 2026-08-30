import { useState, useEffect } from "react";
import { getLabReports } from "../services/laboratory";
import { getList } from "../utils/apiError";
import "../styles/labreport.css";

function LabReportTable() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getLabReports();
        const list = getList(res.data);
        setReports(list);
      } catch (err) {
        console.error("Failed to load lab reports", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p style={{ padding: "1rem", color: "#94a3b8" }}>Loading lab reports...</p>;

  return (
    <div className="labreport-table">
      <h2>Lab Report Records</h2>
      {reports.length === 0 ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>No lab reports found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Test Name</th>
              <th>Date</th>
              <th>Result</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.id}>
                <td>{report.patient_name || report.patient || "—"}</td>
                <td>{report.test_name || `Test #${report.test}`}</td>
                <td>{report.requested_at ? new Date(report.requested_at).toLocaleDateString() : report.date || "—"}</td>
                <td>{report.result || "Awaiting result"}</td>
                <td>
                  <span className={`status-badge status-${String(report.status).toLowerCase()}`}>
                    {report.status || "—"}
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

export default LabReportTable;

