import React, { createContext, useContext, useState } from "react";

const BetSlipContext = createContext();

export function BetSlipProvider({ children }) {
  const [items, setItems] = useState([]);

  function addToSlip({ match, odd }) {
    // remove existing odd for same match
    setItems(prev => {
      const filtered = prev.filter(i => i.match._id !== match._id);
      return [...filtered, { match, odd }];
    });
  }

  function removeSlipIndex(i) {
    setItems(prev => prev.filter((_, idx) => idx !== i));
  }

  function clearSlip() {
    setItems([]);
  }

  return (
    <BetSlipContext.Provider value={{ items, addToSlip, removeSlipIndex, clearSlip }}>
      {children}
    </BetSlipContext.Provider>
  );
}


export function useBetSlip() {
  return useContext(BetSlipContext);
}
