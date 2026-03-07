import { useState } from "react";
import { Chevron } from "./shared";
import Category from "./career/Category";

const Domain = ({ domain, colors }) => {
  const [open, setOpen] = useState(false);
  const c = colors[domain.colorKey];
  const total = domain.categories.reduce((a, cat) => a + cat.paths.length, 0);
  return (
    <div style={{
      border: `2px solid ${open ? c.main : c.main + "40"}`,
      borderRadius: 18, marginBottom: 16,
      background: open ? c.bg : "#0d0d18",
      boxShadow: open ? `0 0 40px ${c.main}18` : "none",
      transition: "all 0.35s ease",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        padding: "22px 26px", display: "flex", alignItems: "center", gap: 16, color: "#fff",
      }}>
        <div style={{
          fontSize: 30, background: c.glow, border: `1px solid ${c.main}35`,
          borderRadius: 14, padding: "10px 14px", lineHeight: 1, flexShrink: 0,
        }}>{domain.icon}</div>
        <div style={{ flex: 1, textAlign: "left" }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 22, fontWeight: 900, color: c.main, letterSpacing: -0.4,
          }}>{domain.label}</div>
          <div style={{ color: "#555", fontSize: 12, fontFamily: "monospace", marginTop: 2 }}>{domain.tagline}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{
            background: c.glow, border: `1px solid ${c.main}40`,
            color: c.main, borderRadius: 20, padding: "4px 14px",
            fontSize: 11, fontFamily: "monospace", marginBottom: 6,
          }}>{total} paths · {domain.categories.length} domains</div>
          <Chevron open={open} color={c.main} />
        </div>
      </button>
      {open && (
        <div style={{ padding: "0 26px 26px" }}>
          <div style={{
            background: `${c.main}10`, border: `1px solid ${c.main}30`,
            borderRadius: 12, padding: "14px 16px", marginBottom: 20,
          }}>
            <div style={{ fontSize: 10, color: c.main, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10, fontFamily: "monospace" }}>
              👤 Who Should Explore This Domain?
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              <div style={{ color: "#d4ffd4", fontSize: 13 }}>✅ <strong>Pick this if:</strong> {domain.who_should_pick}</div>
              <div style={{ color: "#ffd4d4", fontSize: 13 }}>❌ <strong>Skip this if:</strong> {domain.who_should_skip}</div>
              <div style={{ fontSize: 12, color: "#999" }}>📚 <strong>Stream compatibility:</strong> {domain.stream_compat}</div>
            </div>
          </div>
          {domain.categories.map(cat => <Category key={cat.label} cat={cat} color={c.main} />)}
        </div>
      )}
    </div>
  );
};

export default Domain;
