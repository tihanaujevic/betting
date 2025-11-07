import React, { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "";

export default function SportList() {
  const [sports, setSports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchSports() {
      try {
        setLoading(true);
        const res = await fetch(`${API}/sport`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) setSports(data);
      } catch (err) {
        if (!cancelled) setError(err.message || String(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchSports();
    return () => (cancelled = true);
  }, []);

  if (loading) return <div>Loading sports…</div>;
  if (error) return <div style={{ color: "crimson" }}>Error: {error}</div>;
  if (!sports || sports.length === 0) return <div>No sports found</div>;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      {sports.map((s) => (
        <div
          key={s._id}
          style={{
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 6,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div>
            <strong>{s.name}</strong>
            <div style={{ fontSize: 13, color: "#666" }}>
              Markets: {s.betTypes?.join(", ") || "—"}
            </div>
          </div>
          <div>
            <button
              onClick={() => {
                console.log(s);
                alert(`Open sport: ${s.name}`);
              }}
            >
              Open
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
