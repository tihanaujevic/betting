import React from "react";

export default function SportCategories({ sports, active, onSelect }) {
  return (
    <div style={{ display:"flex", gap: 12, margin:"16px 0" }}>
      {sports.map(s => (
        <button
          key={s._id}
          onClick={() => onSelect(s._id)}
          style={{
            padding:"8px 14px",
            borderRadius:6,
            border:"1px solid #ccc",
            background: active === s._id ? "#eee" : "#fff",
            cursor:"pointer"
          }}
        >
          {s.name}
        </button>
      ))}
    </div>
  );
}
