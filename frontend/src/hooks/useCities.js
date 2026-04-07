import { useState, useEffect } from "react";

export function useCities(API_BASE) {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/cities`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setCities(data.data);
        else setError("Failed to load cities");
      })
      .catch(() => setError("API error"))
      .finally(() => setLoading(false));
  }, []);

  return { cities, loading, error };
}