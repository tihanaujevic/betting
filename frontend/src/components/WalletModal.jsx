import React, { useEffect, useState } from "react";
const API = import.meta.env.VITE_API_URL || "";

export default function WalletModal({ onClose }) {
  const [wallet, setWallet] = useState(null);
  const [depositAmount, setDepositAmount] = useState("");
  const [loading, setLoading] = useState(false);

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
    const amount = Number(depositAmount)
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
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    }}>
      <div style={{
        background: "#fff",
        padding: 20,
        borderRadius: 8,
        minWidth: 320,
        maxHeight: "80%",
        overflowY: "auto"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14
        }}>
          <strong>Wallet</strong>
          <button onClick={onClose}>X</button>
        </div>

        {!wallet && <div>loading...</div>}

        {wallet && (
          <>
            <div>Balance:</div>
            <div style={{ fontSize: 28, fontWeight: 700, margin: "10px 0" }}>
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
                <div style={{ fontSize: 12, color: "#666" }}>No transactions yet</div>
              ) : (
                <ul style={{ paddingLeft: 16 }}>
                  {wallet.history.map((h, i) => (
                    <li key={i} style={{ marginBottom: 6 }}>
                      <span style={{ fontSize: 12, color: "#666" }}>
                        [{new Date(h.date).toLocaleString()}]
                      </span>{" "}
                      <strong>{h.type.toUpperCase()}</strong> € {h.amount.toFixed(2)}{" "}
                      {h.details ? `(${h.details})` : ""}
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
