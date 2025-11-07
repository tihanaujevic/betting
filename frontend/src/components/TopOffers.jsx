import React, { useEffect, useState } from "react";
import { useBetSlip } from "../context/BetSlip.jsx";


const API = import.meta.env.VITE_API_URL || "";

export default function TopOffers() {
  const [matches, setMatches] = useState([]);
  const { addSlipItem } = useBetSlip();

  useEffect(() => {
    async function load() {
      const r = await fetch(`${API}/match/top`);
      const data = await r.json();
      setMatches(data);
    }
    load();
  }, []);

  return (
    <div style={{ display:"flex", gap:20, flexWrap:"wrap", marginTop:20 }}>
      {matches.map(m => (
        <div
          key={m._id}
          style={{
            border:"1px solid #ddd",
            padding:16,
            borderRadius:12,
            width:240,
            background:"#fff",
            boxShadow:"0 2px 4px rgba(0,0,0,0.05)"
          }}
        >
          <strong style={{ fontSize:16 }}>
            {m.home} – {m.away}
          </strong>

          <div style={{ margin:"6px 0", fontSize:12, color:"#666" }}>
            {new Date(m.kickoff).toLocaleString()}
          </div>

          <div style={{
            display:"flex",
            gap:8,
            marginTop:10,
            flexWrap:"wrap"
          }}>
            {m.odds?.map(o => (
              <div
                key={o._id}
                onClick={() => addSlipItem(m, o)}
                style={{
                  padding:"6px 8px",
                  borderRadius:6,
                  border:"1px solid #bbb",
                  fontSize:12,
                  minWidth:40,
                  textAlign:"center",
                  background:"#fafafa"
                }}
              >
                <div style={{fontWeight:"bold"}}>{o.type}</div>
                <div>{o.value}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
