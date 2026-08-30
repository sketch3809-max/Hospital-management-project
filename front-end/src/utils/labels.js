/** Shared display helpers for API objects */

export function doctorLabel(d) {
  if (!d) return "";
  const u = d.user_detail || {};
  const name =
    [u.first_name, u.last_name].filter(Boolean).join(" ") ||
    u.username ||
    d.name ||
    `Doctor #${d.id}`;
  return name.startsWith("Dr") ? name : `Dr. ${name}`;
}

export function patientLabel(p) {
  if (!p) return "";
  const u = p.user_detail || {};
  return (
    [u.first_name, u.last_name].filter(Boolean).join(" ") ||
    u.username ||
    `Patient #${p.id}`
  );
}

export function appointmentLabel(a) {
  if (!a) return "";
  return `#${a.id} — ${a.patient_name || "Patient"} with ${a.doctor_name || "Doctor"} (${a.appointment_date || ""})`;
}

export function medicineLabel(m) {
  if (!m) return "";
  return `${m.name}${m.stock_quantity != null ? ` (stock: ${m.stock_quantity})` : ""}`;
}
