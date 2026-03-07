import { useState } from "react";
import { Chevron } from "./shared";
import Category from "./career/Category";

const Stream = ({ stream, colors }) => {
  const [open, setOpen] = useState(false);
  const c = colors[stream.colorKey];
  const total = stream.categories.reduce((a, cat) => a + cat.paths.length, 0);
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
          fontSize: 32, background: c.glow, border: `1px solid ${c.main}35`,
          borderRadius: 14, padding: "10px 14px", lineHeight: 1,
        }}>{stream.icon}</div>
        <div style={{ flex: 1, textAlign: "left" }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 24, fontWeight: 900, color: c.main, letterSpacing: -0.5,
          }}>{stream.label}</div>
          <div style={{ color: "#555", fontSize: 12, fontFamily: "monospace", marginTop: 2 }}>{stream.tagline}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{
            background: c.glow, border: `1px solid ${c.main}40`,
            color: c.main, borderRadius: 20, padding: "4px 14px",
            fontSize: 11, fontFamily: "monospace", marginBottom: 6,
          }}>{total} paths · {stream.categories.length} domains</div>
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
              👤 Who Should Choose This Stream?
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              <div style={{ color: "#d4ffd4", fontSize: 13 }}>✅ <strong>Pick this if:</strong> {stream.who_should_pick}</div>
              <div style={{ color: "#ffd4d4", fontSize: 13 }}>❌ <strong>Skip this if:</strong> {stream.who_should_skip}</div>
              <div style={{ fontSize: 12, color: "#aaa" }}>📚 <strong>Class 10 performance signal:</strong> {stream.class10_signal}</div>
            </div>
          </div>
          {stream.categories.map(cat => <Category key={cat.label} cat={cat} color={c.main} />)}
        </div>
      )}
    </div>
  );
};

export default Stream;
