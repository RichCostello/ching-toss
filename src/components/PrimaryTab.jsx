import { useState, useEffect } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Typography, useMediaQuery, useTheme  } from '@mui/material';
import Box from '@mui/material/Box';
import { HexTossImage } from "./HexTossImage.jsx";

export default function HexTossInfoCard({ hexagram, lines, title }){
    const [value, setValue] = useState(0);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md')); // true if screen is smaller than 'md' breakpoint
    const handleChange = (event, newValue) => setValue(newValue);

    const { interpretation } = hexagram;
      // "interpretation.lines" is an array of objects with { poem, expl }
    const linePoems = interpretation?.lines || [];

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
        <Box sx={{ width: 400, m: "1rem 0px" }}>
        <Tabs value={value} 
              onChange={handleChange} 
              variant="scrollable" 
              scrollButtons="auto"
              orientation={isMobile ? 'vertical' : 'horizontal'}> 
        <Tab label="Changing Lines" />
        <Tab label="Hexagram Interpretation" />
        </Tabs>
        {value === 0 && (
        <Typography sx={{ p: 2 }}>
            {changing.length > 0 ? (
          <div
            className="changing-lines"
            style={{ marginTop: "1rem", textAlign: "left" }}
          >
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              {changing.map((line) => {
                const poemObj = linePoems[line.idx]; // match bottom=0 … top=5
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
                      <p
                        className="line-poem"
                        style={{
                          margin: "0.25rem 0 0 1rem",
                          fontWeight: "normal",
                          color: "#333",
                          whiteSpace: "pre-line", // preserve line breaks
                        }}
                      >
                        {poemObj.poem}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          ) : (
            <Typography sx={{ textAlign: "center", mt: 2 }}>
              No changing lines for primary Hex.
            </Typography>
        )}
        </Typography>
        )}
        {value === 1 && (
        <Typography sx={{ p: 2 }}>Here’s the second tab.</Typography>
        )}
        </Box>
    )

}