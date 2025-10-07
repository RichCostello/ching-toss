import { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Typography, useMediaQuery, useTheme, Box } from "@mui/material";


export default function PrimaryTab({ hexagram, lines, title }) {
  const [value, setValue] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const handleChange = (event, newValue) => setValue(newValue);

  const { interpretation } = hexagram;
  const linePoems = interpretation?.lines || [];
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
        <Tab label="Changing Lines" />
        <Tab label="Hexagram Interpretation" />
      </Tabs>

      {/* --- TAB 1: Changing Lines --- */}
      {value === 0 && (
        <Typography sx={{ p: 2 }} component="div">
          {changing.length > 0 ? (
            <Box
              className="changing-lines"
              sx={{ mt: "1rem", textAlign: "left" }}
            >
              <ul style={{ listStyle: "none", paddingLeft: 0, margin: 0 }}>
                {changing.map((line) => {
                  const poemObj = linePoems[line.idx];
                  return (
                    <li
                      key={line.idx}
                      className="changing-line"
                      style={{
                        fontWeight: "bold",
                        color: "#b22222",
                        marginBottom: "0.75rem",
                      }}
                    >
                      Line {line.idx + 1} — {renderLineMeaning(line.val)}
                      {poemObj?.poem && (
                        <div
                          className="line-poem"
                          style={{
                            margin: "0.25rem 0 0 1rem",
                            fontWeight: "normal",
                            color: "#333",
                            whiteSpace: "pre-line",
                          }}
                        >
                          {poemObj.poem}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Box>
          ) : (
            <Typography sx={{ textAlign: "left", mt: 2 }} component="div">
              No changing lines for primary Hex.
            </Typography>
          )}
        </Typography>
      )}

{/* --- TAB 2: Hexagram Interpretation --- */}
      {value === 1 && (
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
