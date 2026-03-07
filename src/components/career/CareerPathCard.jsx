import { useState } from "react";
import { Tag, Chevron, SectionLabel, InfoBox, LinkBtn } from "../shared";
import ExamDetail from "./ExamDetail";

const CareerPathCard = ({ path, color }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      border: `1px solid ${open ? color + "70" : "#ffffff12"}`,
      borderRadius: 10, marginBottom: 7,
      background: open ? `${color}06` : "transparent",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        padding: "11px 14px", display: "flex", alignItems: "center",
        justifyContent: "space-between", color: "#fff",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 18 }}>{path.icon}</span>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "'DM Serif Display', serif" }}>{path.label}</div>
            <div style={{ fontSize: 11, color: "#555", fontFamily: "monospace" }}>{path.degree}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 10, color: "#4ade80", fontFamily: "monospace", textAlign: "right" }}>{path.salary_range}</span>
          <Chevron open={open} color={color} />
        </div>
      </button>
      {open && (
        <div style={{ padding: "0 14px 16px" }}>
          {/* WHO SHOULD CHOOSE */}
          <div style={{
            background: `${color}10`, border: `1px solid ${color}35`,
            borderRadius: 10, padding: "12px 14px", marginBottom: 10,
          }}>
            <div style={{ fontSize: 10, color, textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 8, fontFamily: "monospace" }}>
              🧠 Deep Profile — Who Is This For?
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              <div><span style={{ color: "#888", fontSize: 11 }}>✅ Strong fit if: </span><span style={{ color: "#d4ffd4", fontSize: 12 }}>{path.who_fits}</span></div>
              <div><span style={{ color: "#888", fontSize: 11 }}>❌ Avoid if: </span><span style={{ color: "#ffd4d4", fontSize: 12 }}>{path.who_avoids}</span></div>
              <div>
                <span style={{ color: "#888", fontSize: 11 }}>🏫 Subjects / strengths needed: </span>
                <div style={{ marginTop: 3 }}>{path.subjects_needed.map(s => <Tag key={s} label={s} color={color} small />)}</div>
              </div>
              <div>
                <span style={{ color: "#888", fontSize: 11 }}>🧩 Personality traits: </span>
                <div style={{ marginTop: 3 }}>{path.traits.map(t => <Tag key={t} label={t} color="#a78bfa" small />)}</div>
              </div>
            </div>
          </div>

          <InfoBox icon="🔭" title="Future Outlook — Next 15–30 Years" color={color}>{path.future}</InfoBox>

          {/* SALARY */}
          <div style={{
            background: "#0a1a0a", border: "1px solid #1a3a1a",
            borderRadius: 10, padding: "12px 14px", marginBottom: 10,
          }}>
            <SectionLabel text="💰 Salary & Earning Potential" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
              {path.salary.map((s, i) => (
                <div key={i} style={{ background: "#ffffff08", borderRadius: 7, padding: 8, textAlign: "center" }}>
                  <div style={{ color: "#888", fontSize: 10, marginBottom: 3 }}>{s.stage}</div>
                  <div style={{ color: "#4ade80", fontSize: 11, fontWeight: 700, fontFamily: "monospace" }}>{s.range}</div>
                </div>
              ))}
            </div>
          </div>

          {/* EXAMS */}
          {path.exams && path.exams.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <SectionLabel text="📝 Entrance Exams (Click to Expand)" />
              {path.exams.map(exam => <ExamDetail key={exam.name} exam={exam} color={color} />)}
            </div>
          )}

          {/* ROADMAP */}
          {path.roadmap && (
            <InfoBox icon="🗓️" title={`Year-by-Year Roadmap — ${path.roadmap.years}`} color={color}>
              <div style={{ display: "grid", gap: 8 }}>
                {path.roadmap.years_plan.map((yr, i) => (
                  <div key={i} style={{ background: "#ffffff06", borderRadius: 8, padding: "8px 10px" }}>
                    <div style={{ color, fontSize: 11, fontWeight: 700, marginBottom: 4, fontFamily: "monospace" }}>{yr.year}</div>
                    <ul style={{ margin: 0, paddingLeft: 16, color: "#ccc", fontSize: 12, lineHeight: 1.8 }}>
                      {yr.focus.map((f, j) => <li key={j}>{f}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              {path.roadmap.key_tip && (
                <div style={{
                  background: `${color}12`, border: `1px solid ${color}30`,
                  borderRadius: 8, padding: "8px 12px", marginTop: 10,
                  color: "#ddd", fontSize: 12,
                }}>💡 {path.roadmap.key_tip}</div>
              )}
            </InfoBox>
          )}

          {/* RESOURCES */}
          {path.resources && path.resources.length > 0 && (
            <div>
              <SectionLabel text="🔗 Official Links & Resources" />
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {path.resources.map((r, i) => <LinkBtn key={i} href={r.url} label={r.label} color={color} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CareerPathCard;
