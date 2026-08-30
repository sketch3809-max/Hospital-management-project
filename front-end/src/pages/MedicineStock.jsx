import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { getMedicines } from "../services/pharmacy";
import { getApiError, getList } from "../utils/apiError";
import "../styles/medicineStock.css";

function MedicineStock() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const { data } = await getMedicines();
        setMedicines(getList(data));
      } catch (err) {
        setError(getApiError(err, "Could not load medicine stock."));
        // Demo fallback so UI remains usable offline
        setMedicines([
          { id: 1, name: "Paracetamol", quantity: 120, expiry_date: "2027-12-01" },
          { id: 2, name: "Amoxicillin", quantity: 75, expiry_date: "2027-08-01" },
          { id: 3, name: "Vitamin C", quantity: 200, expiry_date: "2028-10-01" },
          { id: 4, name: "Insulin", quantity: 35, expiry_date: "2027-05-01" },
        ]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="medicine-stock-container">
      <div className="medicine-stock-card">
        <h1>Medicine Stock</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        {loading ? (
          <LoadingSpinner message="Loading stock…" />
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Medicine</th>
                <th>Quantity</th>
                <th>Expiry Date</th>
              </tr>
            </thead>
            <tbody>
              {medicines.length === 0 ? (
                <tr>
                  <td colSpan="4">No medicines in stock.</td>
                </tr>
              ) : (
                medicines.map((medicine) => (
                  <tr key={medicine.id}>
                    <td>{medicine.id}</td>
                    <td>{medicine.name}</td>
                    <td>{medicine.stock_quantity ?? medicine.quantity ?? "—"}</td>
                    <td>{medicine.expiry_date || medicine.expiry || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default MedicineStock;
