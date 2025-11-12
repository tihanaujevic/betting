import React, { useEffect, useState } from "react";
const API = import.meta.env.VITE_API_URL || "";

export default function WalletModal({ onClose }) {
  const [wallet, setWallet] = useState(null);
  const [depositAmount, setDepositAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState({});

  function loadWallet() {
    fetch(`${API}/wallet`)
      .then(r => r.json())
      .then(setWallet)
      .catch(err => console.error(err));
  }

  useEffect(() => {
    loadWallet();
  }, []);

  async function deposit() {
    const amount = Number(depositAmount);
    if (!amount || amount <= 0) return;

    setLoading(true);    
    try {
      await fetch(`${API}/wallet/deposit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount })
      });
      setDepositAmount("");
      loadWallet();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  function toggleExpand(i) {
    setExpanded((prev) => ({ ...prev, [i]: !prev[i] }));
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: 20,
          borderRadius: 8,
          minWidth: 320,
          maxHeight: "80%",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <strong>Wallet</strong>
          <button onClick={onClose}>X</button>
        </div>

        {!wallet && <div>loading...</div>}

        {wallet && (
          <>
            <div>Balance:</div>
            <div
              style={{ fontSize: 28, fontWeight: 700, margin: "10px 0" }}
            >
              € {wallet.balance.toFixed(2)}
            </div>

            <div style={{ marginTop: 10 }}>
              <input
                type="number"
                placeholder="Deposit amount"
                value={depositAmount}
                onChange={e => setDepositAmount(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  marginBottom: 6,
                  boxSizing: "border-box",
                  borderRadius: 4,
                  border: "1px solid #ccc"
                }}
              />
              <button
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: 4,
                  border: "none",
                  background: "#007bff",
                  color: "#fff",
                  cursor: loading ? "not-allowed" : "pointer"
                }}
                onClick={deposit}
              >
                {loading ? "Deposit..." : "Deposit"}
              </button>
            </div>

            <div style={{ marginTop: 20 }}>
              <strong>History</strong>
              {wallet.history.length === 0 ? (
                <div style={{ fontSize: 12, color: "#666" }}>
                  No transactions yet
                </div>
              ) : (
                <ul style={{ paddingLeft: 0, listStyle: "none" }}>
                  {wallet.history.map((h, i) => (
                    <li
                      key={i}
                      style={{
                        marginBottom: 10,
                        padding: 8,
                        border: "1px solid #ddd",
                        borderRadius: 6,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          cursor:
                            h.type === "bet" || h.type ==="win" ? "pointer" : "default",
                        }}
                        onClick={() =>
                          (h.type === "bet" || h.type ==="win") ? toggleExpand(i) : null
                        }
                      >
                        <div>
                          <span
                            style={{
                              fontSize: 12,
                              color: "#666",
                              marginRight: 6,
                            }}
                          >
                            [{new Date(h.date).toLocaleString()}]
                          </span>
                          <strong>{h.type.toUpperCase()}</strong>
                        </div>
                        <div>€ {h.amount.toFixed(2)}</div>
                      </div>

                      {/* Expandable bet details */}
                      {(h.type === "bet" || h.type === "win") && expanded[i] && h.betId && (
                        <div
                          style={{
                            marginTop: 6,
                            paddingLeft: 10,
                            fontSize: 13,
                            color: "#333",
                          }}
                        >
                          <div>
                            <strong>Total odds:</strong>{" "}
                            {h.betId.totalOdds.toFixed(2)}
                          </div>
                          <div>
                            <strong>Possible win:</strong> €
                            {h.betId.possibleWin.toFixed(2)}
                          </div>
                          <div style={{ marginTop: 4 }}>
                            <strong>Selections:</strong>
                            <ul style={{ paddingLeft: 16, marginTop: 4 }}>
                              {h.betId.selections.map((s, idx) => (
                                <li key={idx}>
                                  {s.matchId
                                    ? `${s.matchId.home} vs ${s.matchId.away}`
                                    : "Match"}
                                  {" — "}
                                  <em>{s.type}</em> ~ {s.value}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
