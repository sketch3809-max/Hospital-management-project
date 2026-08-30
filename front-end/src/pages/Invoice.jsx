import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { getInvoices, createInvoice } from "../services/billing";
import { getApiError, getList } from "../utils/apiError";
import "../styles/invoice.css";

function Invoice() {
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const { data } = await getInvoices({ limit: 1 });
        const list = getList(data);
        setInvoice(list[0] || null);
      } catch (err) {
        setError(getApiError(err, "Could not load invoices."));
        setInvoice({
          invoice_no: "INV-1001",
          patient_name: "Rahul",
          consultation_fee: 500,
          lab_charges: 700,
          medicine_charges: 350,
          total_amount: 1550,
          status: "Paid",
        });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleGenerate() {
    setError("");
    setSuccess("");
    setGenerating(true);
    try {
      const { data } = await createInvoice({
        patient_name: invoice?.patient_name || "Walk-in Patient",
        consultation_fee: invoice?.consultation_fee || 500,
        lab_charges: invoice?.lab_charges || 0,
        medicine_charges: invoice?.medicine_charges || 0,
        total_amount: invoice?.total_amount || 500,
      });
      setInvoice(data);
      setSuccess("Invoice generated successfully!");
    } catch (err) {
      setError(getApiError(err, "Could not generate invoice."));
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="invoice-container">
      <div className="invoice-card">
        <h1>Invoice</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />

        {loading ? (
          <LoadingSpinner message="Loading invoice…" />
        ) : (
          <table>
            <tbody>
              <tr>
                <td>
                  <strong>Invoice No</strong>
                </td>
                <td>{invoice?.invoice_no || invoice?.id || "—"}</td>
              </tr>
              <tr>
                <td>
                  <strong>Patient Name</strong>
                </td>
                <td>{invoice?.patient_name || invoice?.patient || "—"}</td>
              </tr>
              <tr>
                <td>
                  <strong>Consultation Fee</strong>
                </td>
                <td>₹{invoice?.consultation_fee ?? 0}</td>
              </tr>
              <tr>
                <td>
                  <strong>Lab Charges</strong>
                </td>
                <td>₹{invoice?.lab_charges ?? 0}</td>
              </tr>
              <tr>
                <td>
                  <strong>Medicine Charges</strong>
                </td>
                <td>₹{invoice?.medicine_charges ?? 0}</td>
              </tr>
              <tr>
                <td>
                  <strong>Total Amount</strong>
                </td>
                <td>
                  <strong>₹{invoice?.total_amount ?? 0}</strong>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Payment Status</strong>
                </td>
                <td>{invoice?.status || invoice?.payment_status || "—"}</td>
              </tr>
            </tbody>
          </table>
        )}

        <button onClick={handleGenerate} disabled={generating || loading}>
          {generating ? "Generating…" : "Generate Invoice"}
        </button>
      </div>
    </div>
  );
}

export default Invoice;
