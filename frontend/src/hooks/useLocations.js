import { useState, useEffect } from "react";

export function useLocations(cityId, API_BASE) {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!cityId) return;

    setLoading(true);

    fetch(`${API_BASE}/locations/by-city/${cityId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setLocations(data.data);
      })
      .finally(() => setLoading(false));
  }, [cityId]);

  return { locations, loading };
}