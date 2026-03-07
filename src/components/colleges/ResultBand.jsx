import { useState } from "react";
import TierBadge from "./TierBadge";
import CollegeRow from "./CollegeRow";

const ResultBand = ({ band, color, isMatch }) => {
  const [open, setOpen] = useState(isMatch);
  return (
    <div style={{
      border: `1px solid ${isMatch ? color + "80" : "#ffffff10"}`,
      borderRadius: 10, marginBottom: 6,
      background: isMatch ? `${color}08` : "#0a0a14",
      boxShadow: isMatch ? `0 0 20px ${color}12` : "none",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        padding: "11px 14px", display: "flex", alignItems: "center",
        justifyContent: "space-between", color: "#fff",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {isMatch && <span style={{ fontSize: 14 }}>✅</span>}
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 12, color: isMatch ? color : "#777", fontFamily: "monospace" }}>{band.range}</div>
            <TierBadge tier={band.tier} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: "#666", fontSize: 11, fontFamily: "monospace" }}>{band.colleges.length} colleges</span>
          <span style={{
            display: "inline-block", color: isMatch ? color : "#555",
            transform: open ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 0.25s", fontSize: 16,
          }}>›</span>
        </div>
      </button>
      {open && (
        <div style={{ padding: "0 14px 14px" }}>
          {band.colleges.map((c, i) => <CollegeRow key={i} college={c} color={color} index={i} />)}
        </div>
      )}
    </div>
  );
};

export default ResultBand;
