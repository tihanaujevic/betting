import React, { useState, useMemo, useEffect } from "react";
import { useBetSlip } from "../context/BetSlip.jsx";

const API = import.meta.env.VITE_API_URL || "";

export default function SlipDrawer() {
  const { items, removeSlipIndex, clearSlip } = useBetSlip();
  const [stake, setStake] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (error) setError(null);
    if (success) setSuccess(null);
  }, [items]);

  const totalOdds = useMemo(() => {
    if (items.length === 0) return 0;
    return items.reduce((acc, item) => acc * Number(item.odd.value), 1);
  }, [items]);

  const stakeNum = Number(stake) || 0;
  const fee = stakeNum * 0.05;
  const netStake = stakeNum - fee;
  const possibleWin = netStake * totalOdds;

  async function placeBet() {
    if (!stakeNum || stakeNum <= 0) {
      alert("Enter a valid stake");
      return;
    }

    if (items.length === 0) {
      setError("No selections on slip");
      return;
    }

    if (stakeNum <= 0) {
      setError("Stake must be positive");
      return;
    }

    const disabled = items.filter(i => Number(i.odd.value) <= 1);
    if (disabled.length > 0) {
      setError("You have disabled odds on slip");
      return;
    }

    const top = items.filter(i => i.match.topOffer === true);
    if (top.length === 1) {
      const nonTopEligible = items.filter(i => !i.match.topOffer && Number(i.odd.value) >= 1.1);
      if (nonTopEligible.length < 5) {
        setError("Top offer requires 5 non-top matches with odds ≥1.1");
        return;
      }
    }

    if (top.length > 1) {
      setError("Cannot combine multiple top offers");
      return;
    }


    setLoading(true);
    setError(null);
    setSuccess(null);

    const payload = {
      stake: stakeNum,
      selections: items.map(i => i.odd._id)
    };

    try {
      const res = await fetch(`${API}/bet`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Bet failed");

      setSuccess(`Bet placed! Possible win: €${data.possibleWin.toFixed(2)}`);
      setTimeout(function () { clearSlip() }, 3000);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) return null;

  return (
    <div style={{
      position: "fixed",
      right: 20,
      bottom: 20,
      width: 280,
      background: "#fff",
      border: "1px solid #aaa",
      borderRadius: 12,
      padding: 16,
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      zIndex: 9999,
    }}>
      <h4>Bet Slip</h4>

      {items.map((it, i) => (
        <div key={i} style={{ marginBottom: 8 }}>
          <div style={{ fontWeight: "bold" }}>{it.match.home} – {it.match.away}</div>
          <div style={{ fontSize: 12, color: "#444" }}>
            {it.odd.type} @ {it.odd.value}
          </div>
          <button style={{ marginTop: 2 }} onClick={() => removeSlipIndex(i)}>remove</button>
          <hr />
        </div>
      ))}

      <div style={{ marginTop: 10 }}>
        <div>Total odds: <strong>{totalOdds.toFixed(2)}</strong></div>
        <div>Fee (5%): <strong>{fee.toFixed(2)}</strong></div>
        <div>Net stake: <strong>{netStake.toFixed(2)}</strong></div>
        <div>Possible win: <strong>{possibleWin.toFixed(2)}</strong></div>
      </div>

      <input
        style={{ width: "100%", marginTop: 10, padding: 6 }}
        type="number"
        placeholder="Stake..."
        value={stake}
        onChange={e => setStake(e.target.value)}
      />

      <button
        style={{ marginTop: 10, width: "100%" }}
        onClick={placeBet}
        disabled={loading}
      >
        {loading ? "Placing..." : "Place Bet"}
      </button>

      {error && <div style={{ color: "crimson", marginTop: 6 }}>{error}</div>}
      {success && <div style={{ color: "green", marginTop: 6 }}>{success}</div>}

      <button
        style={{ marginTop: 6, width: "100%", background: "#eee" }}
        onClick={clearSlip}
      >
        Clear Slip
      </button>
    </div>
  );
}
