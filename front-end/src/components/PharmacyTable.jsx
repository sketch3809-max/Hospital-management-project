import { useEffect, useState } from "react";
import { getMedicines } from "../services/pharmacy";
import { getList } from "../utils/apiError";

function PharmacyTable() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMedicines()
      .then((res) => {
        const list = getList(res.data);
        setMedicines(list);
      })
      .catch(() => {
        setMedicines([
          { id: 1, name: "Paracetamol 650mg", category: "Tablet", stock_quantity: 150, unit_price: 25.00 },
          { id: 2, name: "Amoxicillin 500mg", category: "Capsule", stock_quantity: 80, unit_price: 85.00 },
          { id: 3, name: "Cough Syrup DX", category: "Syrup", stock_quantity: 8, unit_price: 110.00 },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pharmacy-table">
      <h2>Pharmacy Inventory & Stock Overview</h2>

      {loading ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>Loading medicines...</p>
      ) : medicines.length === 0 ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>No medicines in pharmacy stock.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Medicine</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Unit Price</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {medicines.slice(0, 8).map((m, i) => {
              const isLow = (m.stock_quantity ?? m.quantity ?? 0) <= (m.reorder_level ?? 10);
              return (
                <tr key={m.id || i}>
                  <td>{m.name}</td>
                  <td>{m.category || "General"}</td>
                  <td>{m.stock_quantity ?? m.quantity ?? "—"}</td>
                  <td>₹{m.unit_price ?? m.price ?? "—"}</td>
                  <td>
                    <span className={`status-badge ${isLow ? "status-pending" : "status-completed"}`}>
                      {isLow ? "Low Stock" : "In Stock"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PharmacyTable;