import { useState } from "react";
import TierBadge from "./TierBadge";
import ResultBand from "./ResultBand";

const ExamExplorer = ({ exam }) => {
  const [open, setOpen] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const c = exam.color;

  const numVal = parseFloat(inputVal);
  const matchedBand = !isNaN(numVal)
    ? exam.bands.find(b => numVal >= b.minV && numVal <= b.maxV)
    : null;

  return (
    <div style={{
      border: `2px solid ${open ? c : c + "40"}`,
      borderRadius: 16, marginBottom: 14,
      background: open ? "#0d0d1e" : "#0a0a14",
      boxShadow: open ? `0 0 30px ${c}15` : "none",
      transition: "all 0.3s ease",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        padding: "20px 22px", display: "flex", alignItems: "center", gap: 14, color: "#fff",
      }}>
        <div style={{
          fontSize: 26, background: `${c}18`, border: `1px solid ${c}35`,
          borderRadius: 12, padding: "8px 12px", lineHeight: 1, flexShrink: 0,
        }}>{exam.icon}</div>
        <div style={{ flex: 1, textAlign: "left" }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif", fontSize: 20,
            fontWeight: 900, color: c, letterSpacing: -0.3,
          }}>{exam.label}</div>
          <div style={{ color: "#555", fontSize: 11, fontFamily: "monospace", marginTop: 2 }}>
            {exam.stream} · {exam.description.slice(0, 60)}...
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{
            background: `${c}18`, border: `1px solid ${c}35`,
            color: c, borderRadius: 20, padding: "3px 12px",
            fontSize: 10, fontFamily: "monospace",
          }}>{exam.bands.length} ranges</span>
          <span style={{
            display: "inline-block", color: c,
            transform: open ? "rotate(90deg)" : "rotate(0)",
            transition: "transform 0.25s", fontSize: 18,
          }}>›</span>
        </div>
      </button>

      {open && (
        <div style={{ padding: "0 22px 22px" }}>
          {/* Exam info */}
          <div style={{
            background: `${c}08`, border: `1px solid ${c}25`,
            borderRadius: 10, padding: "12px 14px", marginBottom: 16,
            display: "flex", justifyContent: "space-between", alignItems: "flex-start",
            flexWrap: "wrap", gap: 8,
          }}>
            <div style={{ color: "#aaa", fontSize: 12, lineHeight: 1.6, flex: 1 }}>{exam.description}</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <a href={exam.official} target="_blank" rel="noreferrer" style={{
                background: `${c}20`, border: `1px solid ${c}40`, color: c,
                borderRadius: 6, padding: "3px 10px", fontSize: 11, fontFamily: "monospace", textDecoration: "none",
              }}>↗ Official Site</a>
              <a href={exam.counseling} target="_blank" rel="noreferrer" style={{
                background: "#ffffff10", border: "1px solid #ffffff20", color: "#aaa",
                borderRadius: 6, padding: "3px 10px", fontSize: 11, fontFamily: "monospace", textDecoration: "none",
              }}>↗ Counseling</a>
            </div>
          </div>

          {/* SCORE INPUT */}
          <div style={{
            background: "#0d0d20", border: `1px solid ${c}40`,
            borderRadius: 12, padding: "16px 18px", marginBottom: 18,
          }}>
            <div style={{
              fontSize: 10, color: c, textTransform: "uppercase",
              letterSpacing: 1.5, fontFamily: "monospace", marginBottom: 10,
            }}>🔍 Enter Your Score → See Realistic College Options</div>

            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <input
                type="number"
                min={exam.min} max={exam.max} step={exam.step}
                placeholder={exam.metricLabel}
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                style={{
                  background: "#0a0a18", border: `1px solid ${c}50`,
                  borderRadius: 8, padding: "10px 14px", color: "#fff",
                  fontSize: 14, fontFamily: "monospace", width: 220,
                  outline: "none",
                }}
              />
              {matchedBand && (
                <div style={{
                  background: `${c}15`, border: `1px solid ${c}40`,
                  borderRadius: 8, padding: "8px 14px",
                }}>
                  <span style={{ color: "#888", fontSize: 11 }}>Your range: </span>
                  <span style={{ color: c, fontSize: 12, fontFamily: "monospace", fontWeight: 700 }}>{matchedBand.range}</span>
                  <span style={{ color: "#888", fontSize: 11, marginLeft: 8 }}>→ </span>
                  <TierBadge tier={matchedBand.tier} />
                </div>
              )}
              {inputVal && !matchedBand && (
                <div style={{ color: "#f87171", fontSize: 12 }}>Score out of range. Check the value.</div>
              )}
            </div>

            {inputVal && !matchedBand && (
              <div style={{ color: "#555", fontSize: 11, marginTop: 6, fontFamily: "monospace" }}>
                Valid range: {exam.min} – {exam.max}
              </div>
            )}
          </div>

          {/* ALL BANDS */}
          <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: 1.2, fontFamily: "monospace", marginBottom: 10 }}>
            ALL SCORE RANGES — Click any to expand
          </div>
          {exam.bands.map((band, i) => (
            <ResultBand
              key={i}
              band={band}
              color={c}
              isMatch={matchedBand === band}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ExamExplorer;
