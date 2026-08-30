/**
 * Extract a readable error string from an Axios / DRF error response.
 */
export function getApiError(err, fallback = "Something went wrong. Please try again.") {
  // No response = backend down, wrong URL, or CORS blocked
  if (!err?.response) {
    if (err?.code === "ERR_NETWORK" || err?.message === "Network Error") {
      return "Cannot reach the server. Start the Django backend on port 8000, then try again.";
    }
    return err?.message || fallback;
  }

  const data = err.response.data;
  if (!data) return fallback;

  if (typeof data === "string") return data;
  if (data.detail) return Array.isArray(data.detail) ? data.detail.join(", ") : String(data.detail);
  if (data.message) return String(data.message);
  if (data.error) return String(data.error);

  if (typeof data === "object") {
    return Object.entries(data)
      .map(([field, msgs]) => {
        const text = Array.isArray(msgs) ? msgs.join(", ") : String(msgs);
        return `${field}: ${text}`;
      })
      .join("\n");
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
