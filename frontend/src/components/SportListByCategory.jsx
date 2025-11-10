import React, { useEffect, useState } from "react";
import MatchCard from "./MatchCard.jsx";

const API = import.meta.env.VITE_API_URL || "";

export default function SportListByCategory({ sportId }) {
  const [matches, setMatches] = useState([]);
  const [hideTopOffers, setHideTopOffers] = useState(false);

  useEffect(() => {
    if (!sportId) return;

    async function load() {
      const res = await fetch(`${API}/match/sport/${sportId}`);
      const data = await res.json();
      setMatches(data);
    }
    load();
  }, [sportId]);

  if (!sportId) return null;

  if (!matches || matches.length === 0) {
    return <div style={{ marginTop: 20, color: "black" }}>No events currently</div>;
  }

  const displayedMatches = hideTopOffers
    ? matches.filter(m => !m.topOffer)
    : matches;

  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 14, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={hideTopOffers}
            onChange={() => setHideTopOffers(prev => !prev)}
          />
          Hide top offer matches
        </label>
      </div>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {displayedMatches.map(m => (
          <MatchCard key={m._id} match={m} />
        ))}
      </div>

      {displayedMatches.length === 0 && (
        <div style={{ marginTop: 20, color: "black" }}>No events currently</div>
      )}
    </div>
  );
}
