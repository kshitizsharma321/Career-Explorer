import { useState } from "react";
import { EXAMS } from "../../data/exams";

const QuickCompare = () => {
  const [selected, setSelected] = useState([]);
  const toggle = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id].slice(-3));
  };
  return (
    <div style={{
      background: "#0d0d20", border: "1px solid #ffffff0d",
      borderRadius: 14, padding: "18px 20px", marginBottom: 20,
    }}>
      <div style={{ fontSize: 11, color: "#666", textTransform: "uppercase", letterSpacing: 1.2, fontFamily: "monospace", marginBottom: 12 }}>
        ⚡ Quick Exam Finder — Which exams should you take?
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
        {EXAMS.map(e => (
          <button key={e.id} onClick={() => toggle(e.id)} style={{
            background: selected.includes(e.id) ? `${e.color}25` : "#ffffff08",
            border: `1px solid ${selected.includes(e.id) ? e.color + "60" : "#ffffff15"}`,
            color: selected.includes(e.id) ? e.color : "#888",
            borderRadius: 20, padding: "5px 12px", fontSize: 11,
            fontFamily: "monospace", cursor: "pointer", transition: "all 0.2s",
          }}>{e.icon} {e.label}</button>
        ))}
      </div>
      {selected.length > 0 && (
        <div style={{ display: "grid", gap: 8 }}>
          {selected.map(id => {
            const e = EXAMS.find(x => x.id === id);
            return (
              <div key={id} style={{
                background: `${e.color}08`, border: `1px solid ${e.color}30`,
                borderRadius: 8, padding: "10px 12px",
              }}>
                <div style={{ color: e.color, fontSize: 12, fontWeight: 700, marginBottom: 3, fontFamily: "monospace" }}>{e.icon} {e.label}</div>
                <div style={{ color: "#888", fontSize: 11, lineHeight: 1.6 }}>{e.description}</div>
                <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
                  <a href={e.official} target="_blank" rel="noreferrer" style={{
                    background: `${e.color}15`, border: `1px solid ${e.color}35`,
                    color: e.color, borderRadius: 6, padding: "2px 8px",
                    fontSize: 10, fontFamily: "monospace", textDecoration: "none",
                  }}>↗ Official</a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default QuickCompare;
