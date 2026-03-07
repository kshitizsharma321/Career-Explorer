import { useState } from "react";
import Stream from "./components/Stream";
import Domain from "./components/Domain";
import ExamExplorer from "./components/colleges/ExamExplorer";
import QuickCompare from "./components/colleges/QuickCompare";
import { STREAM_COLORS, DOMAIN_COLORS } from "./data/colors";
import { STREAMS } from "./data/streams";
import { DOMAINS } from "./data/domains";
import { EXAMS } from "./data/exams";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState(0);
  const tabs = [
    { label: "⚗️ Streams & Careers", sub: "Part 1" },
    { label: "🚀 More Paths", sub: "Part 2" },
    { label: "🎯 College by Score", sub: "Part 3" },
  ];
  const tabColors = ["#38bdf8", "#e879f9", "#fbbf24"];

  return (
    <div style={{ minHeight: "100vh", background: "#06060f", fontFamily: "'Sora', sans-serif" }}>
      {/* SHARED HEADER */}
      <div style={{
        borderBottom: "1px solid #ffffff0c", padding: "20px 20px 0",
        background: "#0d0d20", position: "sticky", top: 0, zIndex: 100,
        backdropFilter: "blur(24px)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <h1 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(20px, 4vw, 32px)", color: "#f0f0f0", letterSpacing: -0.5,
          }}>India Career Path Explorer</h1>
          <p style={{ color: "#555", fontSize: 11 }}>
            CBSE Class 10 → What's Next? · Complete 3-Part Guide
          </p>
        </div>

        {/* TAB BAR */}
        <div style={{ display: "flex", justifyContent: "center", gap: 4 }}>
          {tabs.map((t, i) => (
            <button key={i} onClick={() => setTab(i)} style={{
              background: tab === i ? `${tabColors[i]}20` : "transparent",
              border: `1px solid ${tab === i ? tabColors[i] + "60" : "#ffffff10"}`,
              borderBottom: tab === i ? `2px solid ${tabColors[i]}` : "2px solid transparent",
              color: tab === i ? tabColors[i] : "#555",
              borderRadius: "8px 8px 0 0", padding: "8px 16px",
              fontSize: 11, fontFamily: "monospace", cursor: "pointer",
              transition: "all 0.2s",
            }}>
              {t.label}
              <span style={{
                display: "block", fontSize: 9,
                color: tab === i ? tabColors[i] + "aa" : "#444",
              }}>{t.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 14px 80px" }}>
        {tab === 0 && STREAMS.map(s => <Stream key={s.id} stream={s} colors={STREAM_COLORS} />)}
        {tab === 1 && DOMAINS.map(d => <Domain key={d.id} domain={d} colors={DOMAIN_COLORS} />)}
        {tab === 2 && (
          <>
            <QuickCompare />
            {EXAMS.map(e => <ExamExplorer key={e.id} exam={e} />)}
          </>
        )}
      </div>
    </div>
  );
}
