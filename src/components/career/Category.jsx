import { useState } from "react";
import { Chevron } from "../shared";
import CareerPathCard from "./CareerPathCard";

const Category = ({ cat, color }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      border: `1px solid ${open ? color + "55" : "#ffffff10"}`,
      borderRadius: 12, marginBottom: 8,
      background: open ? `${color}05` : "#0c0c18",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        padding: "14px 18px", display: "flex", alignItems: "center",
        justifyContent: "space-between", color: "#fff",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>{cat.icon}</span>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 16, fontWeight: 800, fontFamily: "'DM Serif Display', serif", color: open ? color : "#e5e5e5" }}>
              {cat.label}
            </div>
            <div style={{ fontSize: 11, color: "#555", fontFamily: "monospace" }}>{cat.paths.length} career paths</div>
          </div>
        </div>
        <Chevron open={open} color={color} />
      </button>
      {open && (
        <div style={{ padding: "0 18px 16px" }}>
          {cat.overview && (
            <div style={{
              background: "#ffffff07", border: "1px solid #ffffff12",
              borderRadius: 8, padding: "10px 12px", marginBottom: 12,
              color: "#aaa", fontSize: 12, lineHeight: 1.7,
            }}>{cat.overview}</div>
          )}
          {cat.paths.map(p => <CareerPathCard key={p.label} path={p} color={color} />)}
        </div>
      )}
    </div>
  );
};

export default Category;
