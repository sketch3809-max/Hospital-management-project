import { useState, useEffect, useCallback } from "react";

/**
 * Reusable data-fetching hook.
 * @param {Function} fetchFn - async function that returns Axios response { data }
 * @returns {{ data, loading, error, refetch }}
 */
export default function useFetch(fetchFn) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refetch = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchFn();
      setData(res.data);
      return res.data;
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Something went wrong. Please try again.";
      setError(typeof msg === "string" ? msg : "Request failed.");
      throw err;
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function doFetch() {
      setLoading(true);
      setError("");
      try {
        const res = await fetchFn();
        if (!cancelled) setData(res.data);
      } catch (err) {
        if (!cancelled) {
          const msg =
            err.response?.data?.detail ||
            err.response?.data?.message ||
            "Something went wrong. Please try again.";
          setError(typeof msg === "string" ? msg : "Request failed.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    doFetch();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data, loading, error, refetch };
}
