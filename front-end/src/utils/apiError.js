/**
 * Extract a readable error string from an Axios / DRF error response.
 */
export function getApiError(err, fallback = "Something went wrong. Please try again.") {
  // No response = backend down, wrong URL, or CORS blocked
  if (!err?.response) {
    if (err?.code === "ERR_NETWORK" || err?.message === "Network Error") {
      return "Cannot reach the backend server. Please make sure your Django backend is running and connected.";
    }
    return err?.message || fallback;
  }

  const { status, data } = err.response;

  if (status === 404) {
    return "Backend API endpoint not found (404). Please ensure the Django backend is running/deployed and VITE_API_URL is set.";
  }

  if (status === 502 || status === 503 || status === 504) {
    return `Backend server is temporarily unavailable (${status}). Please check if the backend is live.`;
  }

  if (!data) return fallback;

  if (typeof data === "string") {
    if (data.includes("<!DOCTYPE") || data.includes("<html")) {
      return `Server returned HTTP ${status}. Please check your backend API URL.`;
    }
    return data;
  }

  if (data.detail) return Array.isArray(data.detail) ? data.detail.join(", ") : String(data.detail);
  if (data.message) return String(data.message);
  if (data.error) return String(data.error);

  if (typeof data === "object") {
    const messages = Object.entries(data)
      .map(([field, msgs]) => {
        const text = Array.isArray(msgs) ? msgs.join(", ") : String(msgs);
        return `${field.replace("_", " ")}: ${text}`;
      });
    if (messages.length > 0) return messages.join(" | ");
  }

  return fallback;
}

/** Normalize list responses (DRF paginated or plain array). */
export function getList(data) {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.results)) return data.results;
  return [];
}

export function getCount(data) {
  if (!data) return 0;
  if (typeof data.count === "number") return data.count;
  if (Array.isArray(data)) return data.length;
  if (Array.isArray(data.results)) return data.results.length;
  return 0;
}
