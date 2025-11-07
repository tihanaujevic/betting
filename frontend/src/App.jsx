import React, { useState } from "react";
import SportsPage from "./pages/SportsPage.jsx";
import WalletModal from "./components/WalletModal";

export default function App() {
  const [walletOpen, setWalletOpen] = useState(false);
  return (
    <div>
      <div style={{
        width: "100%",
        padding: "24px 3px",
        background: "#111",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: 18,
        fontWeight: 600,
        position: "relative"
      }}>

        <div>Betting App</div>
        <div
          style={{
            position: "absolute",
            right: "2%",
            cursor: "pointer",
            fontSize: 25
          }}
          onClick={() => setWalletOpen(true)}
        >
          💲
        </div>
      </div>
      <SportsPage />
      {walletOpen && (
        <WalletModal onClose={() => setWalletOpen(false)} />
      )}
    </div>
  );
}