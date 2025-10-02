import { HexagramImage } from "./HexagramImage.jsx";

export default function HexagramInfoCard({ hexagram, lines, title }) {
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
      className="hexagram-card coin-toss"
      style={{
        padding: "1rem",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>
      <HexagramImage lines={lines} />

      <div style={{ display: "flex", flexDirection: "column", width: "auto" }}>
        <div className="title">
          <h3>
            {number}: {name}
          </h3>
          <h4>{description}</h4>
        </div>

        {changing.length > 0 && (
          <div
            className="changing-lines"
            style={{ marginTop: "1rem", textAlign: "left" }}
          >
            <h4>Changing Lines</h4>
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
        )}
      </div>
    </div>
  );
}
