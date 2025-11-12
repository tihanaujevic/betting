import React from "react";
import { useBetSlip } from "../context/BetSlip.jsx";

export default function MatchCard({ match }) {
  const { addToSlip, items } = useBetSlip();

  // check which odd is selected for this match
  const selectedOddId = items.find(i => i.match._id === match._id)?.odd._id;

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: 16,
        borderRadius: 12,
        width: 240,
        background: "#fff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
      }}
    >
      <strong style={{ fontSize: 16 }}>
        {match.home} – {match.away}
      </strong>

      <div style={{ margin: "6px 0", fontSize: 12, color: "#666" }}>
        {new Date(match.kickoff).toLocaleString()}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap", justifyContent: "center" }}>
        {match.odds?.map(o => {

          const selected = o._id === selectedOddId;
          const disabled = o.value == null || o.value < 1;

          return (
            <div
              key={o._id}
              onClick={() => !disabled && addToSlip({ match, odd: o })}
              style={{
                padding: "6px 8px",
                borderRadius: 6,
                border: selected ? "2px solid #007bff" : "1px solid #bbb",
                fontSize: 12,
                minWidth: 40,
                textAlign: "center",
                cursor: disabled ? "not-allowed" : "pointer",
                background: disabled
                  ? "#ddd"
                  : selected
                  ? "#e0f0ff"
                  : "#fafafa",
                opacity: disabled ? 0.5 : 1
              }}
            >
              <div style={{ fontWeight: "bold" }}>{o.type}</div>
              <div>{o.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
