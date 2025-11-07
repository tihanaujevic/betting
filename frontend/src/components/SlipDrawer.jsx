import React, { useState, useMemo } from "react";
import { useBetSlip } from "../context/BetSlip.jsx";

const API = import.meta.env.VITE_API_URL || "";

export default function SlipDrawer() {
    const { items, removeSlipIndex, clearSlip } = useBetSlip();
    const [stake, setStake] = useState("");

    const totalOdds = useMemo(() => {
        if (items.length === 0) return 0;
        return items.reduce((acc, item) => acc * Number(item.odd.value), 1);
    }, [items]);

    const stakeNum = Number(stake) || 0;
    const fee = stakeNum * 0.05;
    const netStake = stakeNum - fee;
    const possibleWin = netStake * totalOdds;


    async function placeBet() {
        if (!stake || Number(stake) <= 0) {
            alert("Enter stake first");
            return;
        }

        const payload = {
            stake: Number(stake),
            selections: items.map(i => ({
                matchId: i.match._id,
                type: i.odd.type,
                value: Number(i.odd.value),
            }))
        };

        console.log("bet submit payload:", payload);
        alert("backend next");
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
            >
                Place Bet
            </button>

            <button
                style={{ marginTop: 6, width: "100%", background: "#eee" }}
                onClick={clearSlip}
            >
                Clear Slip
            </button>
        </div>
    );
}
