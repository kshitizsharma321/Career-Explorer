import { useState } from "react";
import { Chevron, SectionLabel, InfoBox, LinkBtn } from "../shared";

const ExamDetail = ({ exam, color }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      border: `1px solid ${open ? color + "60" : "#ffffff15"}`,
      borderRadius: 9, marginBottom: 6,
      background: open ? `${color}07` : "#0a0a14",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        padding: "10px 14px", display: "flex", alignItems: "center",
        justifyContent: "space-between", color: "#fff",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 16 }}>{exam.icon || "📝"}</span>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: open ? color : "#e5e5e5" }}>{exam.name}</div>
            <div style={{ fontSize: 10, color: "#666", fontFamily: "monospace" }}>{exam.conducted_by}</div>
          </div>
        </div>
        <Chevron open={open} color={color} />
      </button>
      {open && (
        <div style={{ padding: "0 14px 14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
            <div style={{ background: "#ffffff08", borderRadius: 8, padding: 10 }}>
              <SectionLabel text="Exam Mode" />
              <div style={{ color: "#ddd", fontSize: 12 }}>{exam.mode}</div>
            </div>
            <div style={{ background: "#ffffff08", borderRadius: 8, padding: 10 }}>
              <SectionLabel text="Frequency" />
              <div style={{ color: "#ddd", fontSize: 12 }}>{exam.frequency}</div>
            </div>
          </div>

          <InfoBox icon="📋" title="Syllabus Overview" color={color}>
            {exam.syllabus}
          </InfoBox>

          <InfoBox icon="🏗️" title="Exam Pattern" color={color}>
            {exam.pattern}
          </InfoBox>

          <InfoBox icon="🎓" title="Best Colleges & Cutoffs" color={color}>
            <div style={{ display: "grid", gap: 6 }}>
              {exam.colleges.map((c, i) => (
                <div key={i} style={{
                  background: "#ffffff08", borderRadius: 7,
                  padding: "8px 10px", display: "flex",
                  justifyContent: "space-between", alignItems: "flex-start", gap: 8,
                }}>
                  <div>
                    <div style={{ color: "#e5e5e5", fontSize: 12, fontWeight: 600 }}>{c.name}</div>
                    <div style={{ color: "#888", fontSize: 11, marginTop: 2 }}>{c.location}</div>
                  </div>
                  <div style={{
                    background: `${color}20`, border: `1px solid ${color}40`,
                    color, borderRadius: 6, padding: "2px 8px",
                    fontSize: 10, fontFamily: "monospace", whiteSpace: "nowrap",
                  }}>{c.cutoff}</div>
                </div>
              ))}
            </div>
          </InfoBox>

          <InfoBox icon="💡" title="Preparation Tips" color={color}>
            <ul style={{ margin: 0, paddingLeft: 16 }}>
              {exam.prep_tips.map((t, i) => <li key={i} style={{ marginBottom: 4 }}>{t}</li>)}
            </ul>
          </InfoBox>

          <div style={{ marginTop: 10 }}>
            <SectionLabel text="Official Links" />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {exam.links.map((l, i) => <LinkBtn key={i} href={l.url} label={l.label} color={color} />)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamDetail;
