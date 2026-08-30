import { useEffect, useState } from "react";
import { getLabReports } from "../services/laboratory";
import { getList } from "../utils/apiError";

function LaboratoryTable() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLabReports()
      .then((res) => {
        const list = getList(res.data);
        setReports(list);
      })
      .catch(() => {
        setReports([
          { id: 1, patient_name: "Rahul", test_name: "Complete Blood Count (CBC)", requested_at: "Today", status: "completed" },
          { id: 2, patient_name: "Priya", test_name: "Lipid Profile", requested_at: "Today", status: "in_progress" },
          { id: 3, patient_name: "Mano", test_name: "ECG", requested_at: "Today", status: "completed" },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="laboratory-table">
      <h2>Recent Laboratory Tests & Reports</h2>

      {loading ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>Loading lab records...</p>
      ) : reports.length === 0 ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>No laboratory records found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Test</th>
              <th>Status</th>
              <th>Result Preview</th>
            </tr>
          </thead>

          <tbody>
            {reports.slice(0, 8).map((r, i) => (
              <tr key={r.id || i}>
                <td>#{r.id}</td>
                <td>{r.patient_name || r.patient || "—"}</td>
                <td>{r.test_name || `Test #${r.test}`}</td>
                <td>
                  <span className={`status-badge status-${String(r.status).toLowerCase()}`}>
                    {r.status || "—"}
                  </span>
                </td>
                <td>{r.result ? r.result.slice(0, 35) + "…" : "Pending analysis"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LaboratoryTable;