import { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Typography, useMediaQuery, useTheme, Box } from "@mui/material";


export default function SecondaryTab({ hexagram, lines, title }) {
  const [value, setValue] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const handleChange = (event, newValue) => setValue(newValue);

  const { interpretation } = hexagram;
  //const linePoems = interpretation?.lines || [];
  const oracle = interpretation?.oracle || "";
  const resume = interpretation?.resume || "";

  // Identify changing lines
  const changing = lines
    .map((val, idx) => (val === 6 || val === 9 ? { idx, val } : null))
    .filter(Boolean);

  const renderLineMeaning = (val) => {
    if (val === 6 || val === 9) return "Changing Lines";
    return "";
  };

  return (
    <Box sx={{ width: "auto", m: "1rem 0px" }}>
      <Tabs
        value={value}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        orientation={isMobile ? "vertical" : "horizontal"}
      >
        <Tab label="Hexagram Interpretation" />
      </Tabs>

{/* --- TAB 2: Hexagram Interpretation --- */}
      {value === 0 && (
        <Box sx={{ p: 2, textAlign: "left", mt: "1rem" }}>
        
            <blockquote
              style={{
                fontStyle: "italic",
                borderLeft: "4px solid #ccc",
                paddingLeft: "1rem",
                color: "#444",
                whiteSpace: "pre-line",
              }}
            >
              {oracle}
            </blockquote>
            <blockquote
              style={{
                fontStyle: "italic",
                borderLeft: "4px solid #ccc",
                paddingLeft: "1rem",
                color: "#444",
                whiteSpace: "pre-line",
              }}
            >
              {resume}
            </blockquote>
          
        </Box>
      )}
    </Box>
  );
}
