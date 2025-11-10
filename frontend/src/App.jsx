import React, { useState } from "react";
import SportsPage from "./pages/SportsPage.jsx";
import WalletModal from "./components/WalletModal";

export default function App() {
  const [walletOpen, setWalletOpen] = useState(false);

  const headerHeight = 70;

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: headerHeight,
          padding: "0 24px",
          background: "#111",
          color: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: 18,
          fontWeight: 600,
          zIndex: 1000
        }}
      >
        <div>Betting App</div>
        <div
          style={{
            position: "absolute",
            right: "4%",
            cursor: "pointer",
            fontSize: 25
          }}
          onClick={() => setWalletOpen(true)}
        >
          💲
        </div>
      </div>

      <div style={{ marginTop: headerHeight }}>
        <SportsPage />
      </div>

      {walletOpen && <WalletModal onClose={() => setWalletOpen(false)} />}
    </div>
  );
}
