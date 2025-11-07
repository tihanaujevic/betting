import React, { createContext, useContext, useState } from "react";

const BetSlipContext = createContext();

export function BetSlipProvider({ children }) {
  const [items, setItems] = useState([]);

  function addSlipItem(match, odd) {
    setItems(prev => [...prev, { match, odd }]);
  }

  function removeSlipIndex(i) {
    setItems(prev => prev.filter((_, idx) => idx !== i));
  }

  function clearSlip() {
    setItems([]);
  }

  return (
    <BetSlipContext.Provider value={{ items, addSlipItem, removeSlipIndex, clearSlip }}>
      {children}
    </BetSlipContext.Provider>
  );
}

export function useBetSlip() {
  return useContext(BetSlipContext);
}
