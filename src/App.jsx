// src/App.js
import { useState, useEffect } from "react";
import "./App.css";
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid2';
import { getHexagram } from "./constants/lookup.js";
import HexTossInfoCard from "./components/HexaTossInfoCard.jsx";
import PrimaryTab from "./components/PrimaryTab.jsx";
import SecondaryTab from "./components/SecondaryTab.jsx";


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

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h2>Coin Toss Simulator</h2>
      <p>The coins have been tossed {tossed} times</p>

      {rounds.length > 0 && (
        <>

    <Box sx={{ flexGrow: 1 }}>
    <Grid container spacing={2}>
    <Grid size={{ xs: 12, md: 6 }}>
            {hexPrimary && (
              <HexTossInfoCard
                hexagram={hexPrimary}
                lines={hexPrimary.lines}
                title={"Primary Hex"}
              />
            )} 
    </Grid>
    <Grid size={{ xs: 12, md: 6 }}>
            {hexSecondary && (
              <HexTossInfoCard
                hexagram={hexSecondary}
                lines={hexSecondary.lines}
                title={"Transformed Hex"}
              />
              
            )}
    </Grid>
    <Grid size={{ xs: 12, md: 6 }}>
    {hexPrimary && (
      <div className="primaryTabcont">
        <PrimaryTab 
         hexagram={hexPrimary}
         lines={hexPrimary.lines}
        /> 
      </div>
            )}
    </Grid>
    <Grid size={{ xs: 12, md: 6 }}>
    {hexPrimary && (
      <div className="primaryTabcont">
        <SecondaryTab 
         hexagram={hexSecondary}
         lines={hexSecondary.lines}
        /> 
      </div>
            )}
    </Grid>
     </Grid>
    </Box>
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
