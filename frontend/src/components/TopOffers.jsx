import React, { useEffect, useState } from "react";
import MatchCard from "./MatchCard.jsx";

const API = import.meta.env.VITE_API_URL || "";

export default function TopOffers() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    async function load() {
      const r = await fetch(`${API}/match/top`);
      const data = await r.json();
      setMatches(data);
    }
    load();
  }, []);

  if (!matches || matches.length === 0) {
    return <div style={{ marginTop: 20, color: "black" }}>No top offers currently</div>;
  }

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 20 }}>
      {matches.map(m => (
        <MatchCard key={m._id} match={m} />
      ))}
    </div>
  );
}
