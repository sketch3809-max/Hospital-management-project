import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { getPayments } from "../services/billing";
import { getApiError, getList } from "../utils/apiError";
import "../styles/paymentHistory.css";

function PaymentHistory() {
  const { user, isPatient } = useAuth();
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    async function load() {
      try {
        const { data } = await getPayments();
        setPayments(getList(data));
      } catch (err) {
        setError(getApiError(err, "Could not load payment history."));
        setPayments([
          { id: 1, patient_name: "Rahul", amount_paid: "500.00", method: "cash", paid_at: "2026-07-10T10:30:00Z", invoice: 1 },
          { id: 2, patient_name: "Priya", amount_paid: "1200.00", method: "upi", paid_at: "2026-07-11T11:45:00Z", invoice: 2 },
          { id: 3, patient_name: "Mano", amount_paid: "800.00", method: "card", paid_at: "2026-07-12T14:15:00Z", invoice: 3 },
        ]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filteredPayments = useMemo(() => {
    if (!search.trim()) return payments;
    const q = search.toLowerCase();
    return payments.filter((p) => {
      const name = (p.patient_name || p.patient || "").toLowerCase();
      const id = String(p.id);
      const inv = String(p.invoice_no || p.invoice || "");
      const method = String(p.method || p.payment_method || "").toLowerCase();
      const txn = String(p.gateway_transaction_id || "").toLowerCase();
      return name.includes(q) || id.includes(q) || inv.includes(q) || method.includes(q) || txn.includes(q);
    });
  }, [payments, search]);

  const getMethodBadgeClass = (method) => {
    const m = String(method || "").toLowerCase();
    if (m.includes("upi")) return "method-upi";
    if (m.includes("card")) return "method-card";
    if (m.includes("cash")) return "method-cash";
    return "method-gateway";
  };

  const formatDate = (isoString) => {
    if (!isoString) return "—";
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return String(isoString);
    }
  };

  return (
    <div className="payment-history-container">
      <div className="payment-history-card">
        <div className="payment-history-header">
          <div>
            <h1>{isPatient ? "My Payment History & Receipts" : "Payment & Transaction History"}</h1>
            <p style={{ margin: "4px 0 0 0", color: "#64748b", fontSize: "14px" }}>
              {isPatient
                ? "View your settled payments, invoices, and clinical transaction receipts."
                : "Comprehensive record of hospital patient invoices, transactions, and settled payments."}
            </p>
          </div>

          <div className="payment-history-actions">
            <input
              type="text"
              className="payment-search-input"
              placeholder="🔍 Search Txn / Invoice…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {!isPatient && (
              <Link to="/payment" className="btn-new-payment">
                ➕ New Payment
              </Link>
            )}
          </div>
        </div>


        <ErrorMessage message={error} onClose={() => setError("")} />

        {loading ? (
          <LoadingSpinner message="Loading payment records…" />
        ) : (
          <table>
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Patient Name</th>
                <th>Invoice #</th>
                <th>Amount Paid</th>
                <th>Method</th>
                <th>Transaction / Ref</th>
                <th>Date & Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", padding: "24px", color: "#94a3b8" }}>
                    No payment records found.
                  </td>
                </tr>
              ) : (
                filteredPayments.map((p) => {
                  const amount = Number(p.amount_paid || p.amount || 0);
                  const method = p.method || p.payment_method || "CASH";
                  const patientName = p.patient_name || p.patient || "Walk-in Patient";

                  return (
                    <tr key={p.id}>
                      <td><strong>#{p.id}</strong></td>
                      <td>
                        <strong>{patientName}</strong>
                        {p.patient_id && (
                          <span style={{ display: "block", fontSize: "11px", color: "#64748b" }}>
                            ID #{p.patient_id}
                          </span>
                        )}
                      </td>
                      <td>
                        <Link
                          to="/invoice"
                          style={{ color: "#0f4c81", fontWeight: "600", textDecoration: "none" }}
                        >
                          INV-#{p.invoice_no || p.invoice || "—"}
                        </Link>
                      </td>
                      <td className="payment-amount-val">
                        ₹{amount.toLocaleString("en-IN")}
                      </td>
                      <td>
                        <span className={`method-badge ${getMethodBadgeClass(method)}`}>
                          {method.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <code style={{ fontSize: "12px", background: "#f1f5f9", padding: "3px 6px", borderRadius: "4px" }}>
                          {p.gateway_transaction_id || `TXN-OFFLINE-${p.id}`}
                        </code>
                      </td>
                      <td style={{ color: "#64748b", fontSize: "13px" }}>
                        {formatDate(p.paid_at || p.date || p.created_at)}
                      </td>
                      <td>
                        <span className="payment-status-tag">
                          ● Settled
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default PaymentHistory;
