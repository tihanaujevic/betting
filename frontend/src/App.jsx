import React from "react";
import SportsPage from "./pages/SportsPage.jsx";

export default function App() {
  return (
    <div className="app">
      <header style={{ padding: 16, borderBottom: "1px solid #eee" }}>
        <h1>Betting Demo</h1>
      </header>
      <main style={{ padding: 16 }}>
        <SportsPage />
      </main>
    </div>
  );
}
