// src/App.js
import { useState, useEffect } from "react";
import "./App.css";

import { getHexagram } from "./constants/lookup.js";
import HexagramInfoCard from "./components/HexagramInfoCard.jsx";

function App() {
  const [rounds, setRounds] = useState([]);
  const [tossed, setTossed] = useState(0);
  const [hexPrimary, setHexPrimary] = useState(null);
  const [hexSecondary, setHexSecondary] = useState(null);

  useEffect(() => {
    fetch("./iching_deoxy.json")
      .then((res) => res.json())
      .then((data) => setHexData(data));
  }, []);

  const tossCoins = () => {
    const newRounds = Array.from({ length: 6 }, () =>
      Array.from({ length: 3 }, () => Math.round(Math.random()))
    );

    setRounds(newRounds);
    setTossed(tossed + 1);

    // Build primary & secondary hexagrams
    const { primary, secondary } = buildHexagrams(newRounds);

    setHexPrimary(primary);
    setHexSecondary(secondary);
  };

  const calculateRoundValue = (round) =>
    round.reduce((sum, side) => sum + (side === 1 ? 3 : 2), 0);

  const buildHexagrams = (rounds) => {
    // 6 values: 6,7,8,9
    const lines = rounds.map((round) => calculateRoundValue(round));

    // Convert to yin/yang bits (yang=0, yin=1) for lookup
    const toBits = (vals) => vals.map((val) => (val % 2 === 1 ? 0 : 1));

    // Primary hexagram lookup
    const hexagramPrimary = getHexagram(toBits(lines));

    // Secondary hexagram (flip changing lines)
    const changedLines = lines.map((val) => {
      if (val === 6) return 7; // old yin -> young yang
      if (val === 9) return 8; // old yang -> young yin
      return val; // unchanged
    });
    const hexagramSecondary = getHexagram(toBits(changedLines));

    return {
      primary: { ...hexagramPrimary, lines },
      secondary: { ...hexagramSecondary, lines: changedLines },
    };
  };

  {/*const renderCoin = (side) => (side === 1 ? "🙂 Heads" : "🙃 Tails");

  const renderLine = (value) => {
    switch (value) {
      case 6:
        return "old yin (⚋ changing)";
      case 7:
        return "young yang (⚊)";
      case 8:
        return "young yin (⚋)";
      case 9:
        return "old yang (⚊ changing)";
      default:
        return "";
    }
  };*/}

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h2>Coin Toss Simulator</h2>
      <p>The coins have been tossed {tossed} times</p>

      {rounds.length > 0 && (
        <>
          {/* <table
            style={{
              margin: "0 auto",
              borderCollapse: "collapse",
              width: "70%",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#4CAF50", color: "white" }}>
                <th style={{ padding: "12px" }}>Coin 1</th>
                <th style={{ padding: "12px" }}>Coin 2</th>
                <th style={{ padding: "12px" }}>Coin 3</th>
                <th style={{ padding: "12px" }}>Total Value</th>
               <th style={{ padding: "12px" }}>Line</th> 
              </tr>
            </thead>
            <tbody>
              {[...rounds].reverse().map((round, roundIndex) => {
                const value = calculateRoundValue(round);
                return (
                  <tr
                    key={roundIndex}
                    style={{
                      backgroundColor:
                        roundIndex % 2 === 0 ? "#f9f9f9" : "#ffffff",
                    }}
                  >
                    {round.map((side, coinIndex) => (
                      <td
                        key={coinIndex}
                        style={{ padding: "10px", fontSize: "1.1rem" }}
                      >
                        {renderCoin(side)}
                      </td>
                    ))}
                    <td style={{ padding: "10px", fontWeight: "bold" }}>
                      {value}
                    </td>
                    <td style={{ padding: "10px", fontSize: "1.1rem" }}>
                      {renderLine(value)}
                    </td> 
                  </tr>
                );
              })}
            </tbody>
          </table> */}

          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              gap: "2rem",
              marginTop: "2rem",
            }}
          >
            {hexPrimary && (
              <HexagramInfoCard
                hexagram={hexPrimary}
                lines={hexPrimary.lines}
              />
            )}
            {hexSecondary && (
              <HexagramInfoCard
                hexagram={hexSecondary}
                lines={hexSecondary.lines}
              />
            )}
          </div>
        </>
      )}

      <button
        onClick={tossCoins}
        style={{
          marginTop: "1.5rem",
          padding: "10px 20px",
          fontSize: "1rem",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          transition: "background 0.3s",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#4CAF50")}
      >
        🎲 Toss coins
      </button>
    </div>
  );
}

export default App;
