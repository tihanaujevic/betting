import React, { useEffect, useState } from "react";
import SportCategories from "../components/SportCategories.jsx";
import TopOffers from "../components/TopOffers.jsx";
import SlipDrawer from "../components/SlipDrawer.jsx";
import SportListByCategory from "../components/SportListByCategory.jsx";

const API = import.meta.env.VITE_API_URL || "";

export default function SportsPage() {
  const [sports, setSports] = useState([]);
  const [activeSport, setActiveSport] = useState(null);

  useEffect(() => {
    async function load() {
      const r = await fetch(`${API}/sport`);
      const data = await r.json();
      setSports(data);
      setActiveSport(data[0]?._id || null);
    }
    load();
  }, []);

  return (
    <div
    style={{alignContent: "center"}}>
      <h2>Top offers</h2>
      <TopOffers />

      <h2>Sports</h2>
      <SportCategories
        sports={sports}
        active={activeSport}
        onSelect={setActiveSport}
      />

      <SportListByCategory sportId={activeSport} />
      <SlipDrawer />
    </div>
  );
}
