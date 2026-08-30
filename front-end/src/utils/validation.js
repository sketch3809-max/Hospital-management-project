/** Shared form validation helpers */

export function required(value, label = "This field") {
  if (value === null || value === undefined || String(value).trim() === "") {
    return `${label} is required`;
  }
  return "";
}

export function isEmail(value) {
  if (!value) return "Email is required";
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
  return ok ? "" : "Enter a valid email address";
}

export function isPhone(value) {
  if (!value) return "Phone number is required";
  const digits = String(value).replace(/\D/g, "");
  if (digits.length < 10) return "Enter a valid phone number (at least 10 digits)";
  return "";
}

export function minLength(value, min, label = "Value") {
  if (!value || String(value).length < min) {
    return `${label} must be at least ${min} characters`;
  }
  return "";
}

export function passwordsMatch(password, confirm) {
  if (password !== confirm) return "Passwords do not match";
  return "";
}

export function isPositiveNumber(value, label = "Value") {
  const n = Number(value);
  if (value === "" || value === null || Number.isNaN(n) || n < 0) {
    return `${label} must be a valid non-negative number`;
  }
  return "";
}

/**
 * Run a map of field -> error string. Returns first error or "".
 */
export function firstError(errors) {
  for (const msg of Object.values(errors)) {
    if (msg) return msg;
  }
  return "";
}
