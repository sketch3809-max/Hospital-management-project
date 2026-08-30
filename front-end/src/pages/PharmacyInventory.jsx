import { useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import { createMedicine } from "../services/pharmacy";
import { getApiError } from "../utils/apiError";
import { required, isPositiveNumber, firstError } from "../utils/validation";
import "../styles/pharmacyInventory.css";

function PharmacyInventory() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    price: "",
    expiry_date: "",
    supplier: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = firstError({
      name: required(form.name, "Medicine name"),
      category: required(form.category, "Category"),
      quantity: isPositiveNumber(form.quantity, "Quantity"),
      price: isPositiveNumber(form.price, "Price"),
      expiry_date: required(form.expiry_date, "Expiry date"),
      supplier: required(form.supplier, "Supplier"),
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await createMedicine({
        name: form.name,
        category: form.category,
        stock_quantity: Number(form.quantity),
        unit_price: Number(form.price),
        expiry_date: form.expiry_date,
        manufacturer: form.supplier,
      });
      setSuccess("Medicine added successfully!");
      setForm({
        name: "",
        category: "",
        quantity: "",
        price: "",
        expiry_date: "",
        supplier: "",
      });
    } catch (err) {
      setError(getApiError(err, "Could not add medicine."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inventory-container">
      <div className="inventory-form">
        <h1>Pharmacy Inventory</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />

        <form onSubmit={handleSubmit} noValidate>
          <label>Medicine Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Medicine Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select Category</option>
            <option value="Tablet">Tablet</option>
            <option value="Syrup">Syrup</option>
            <option value="Injection">Injection</option>
            <option value="Capsule">Capsule</option>
          </select>

          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            placeholder="Enter Quantity"
            value={form.quantity}
            onChange={handleChange}
            required
          />

          <label>Price</label>
          <input
            type="number"
            name="price"
            placeholder="Enter Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <label>Expiry Date</label>
          <input
            type="date"
            name="expiry_date"
            value={form.expiry_date}
            onChange={handleChange}
            required
          />

          <label>Supplier</label>
          <input
            type="text"
            name="supplier"
            placeholder="Enter Supplier Name"
            value={form.supplier}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding…" : "Add Medicine"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PharmacyInventory;
