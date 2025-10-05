import { useState } from "react";
import { HexTossImage } from "./HexTossImage.jsx";


export default function HexTossInfoCard({ hexagram, lines, title }) {
  
  const { name, number, description, interpretation } = hexagram;


  

  // "interpretation.lines" is an array of objects with { poem, expl }
  const linePoems = interpretation?.lines || [];

  // Detect changing lines (6 = old yin, 9 = old yang)
  const changing = lines
    .map((val, idx) => {
      if (val === 6 || val === 9) {
        return { idx, val };
      }
      return null;
    })
    .filter(Boolean);

  const renderLineMeaning = (val) => {
    if (val === 6 || val === 9) return "Changing Lines";
    //if (val === 9) return "Old Yang (⚊ changing)";
    return "";
  };

  return (
    <div
      className="hextoss-card coin-toss"
      style={{
        padding: "1rem",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>
      <div style={{ display: "flex", flexDirection: "row", width: "auto" }}>
      <HexTossImage lines={lines} />
        <div className="title">
          <h3>
            {number}: {name}
          </h3>
          <h4>{description}</h4>
        </div>
       
      </div>
    </div>
  );
}
