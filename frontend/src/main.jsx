import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BetSlipProvider } from "./context/BetSlip.jsx";

createRoot(document.getElementById("root")).render(
    <BetSlipProvider>
        <App/>
    </BetSlipProvider>
);
