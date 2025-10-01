// src/components/HexagramImage.jsx
import { getTrigramByName } from "../constants/lookup.js";

export const YinLine = ({ isChanging }) => (
  <div className={`yin ${isChanging ? "changing-line" : ""}`}>
    <span></span>
  </div>
);

export const YangLine = ({ isChanging }) => (
  <div className={`yang ${isChanging ? "changing-line" : ""}`}>
    <span></span>
    <span></span>
  </div>
);

export const HexagramImage = ({ lines }) => {
  // lines is an array of 6 values (6,7,8,9), bottom to top
  // render from top to bottom visually → reverse
  const renderedLines = [...lines].reverse().map((value, index) => {
    const isChanging = value === 6 || value === 9;
    if (value % 2 === 0) {
      // yin
      return <YinLine key={index} isChanging={isChanging} />;
    } else {
      // yang
      return <YangLine key={index} isChanging={isChanging} />;
    }
  });

  return <div className="hex-img">{renderedLines}</div>;
};
