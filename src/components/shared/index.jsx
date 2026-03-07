import { useState } from "react";

export const Tag = ({ label, color, small }) => (
  <span style={{
    background: `${color}22`, border: `1px solid ${color}55`,
    color, borderRadius: 20, padding: small ? "1px 8px" : "3px 11px",
    fontSize: small ? 10 : 11, fontFamily: "monospace", letterSpacing: 0.3,
    display: "inline-block", margin: "2px 2px",
  }}>{label}</span>
);

export const SectionLabel = ({ text }) => (
  <div style={{
    fontSize: 9, color: "#666", textTransform: "uppercase",
    letterSpacing: 1.5, marginBottom: 5, marginTop: 10, fontFamily: "monospace",
  }}>{text}</div>
);

export const LinkBtn = ({ href, label, color }) => (
  <a href={href} target="_blank" rel="noreferrer" style={{
    background: `${color}15`, border: `1px solid ${color}40`,
    color, borderRadius: 6, padding: "3px 10px", fontSize: 11,
    fontFamily: "monospace", textDecoration: "none", display: "inline-block",
    margin: "2px 2px", transition: "all 0.2s",
  }}
    onMouseEnter={e => e.target.style.background = `${color}30`}
    onMouseLeave={e => e.target.style.background = `${color}15`}
  >↗ {label}</a>
);

export const InfoBox = ({ icon, title, children, color }) => (
  <div style={{
    background: `${color}08`, border: `1px solid ${color}25`,
    borderRadius: 10, padding: "12px 14px", marginBottom: 8,
  }}>
    <div style={{ fontSize: 11, color, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, fontFamily: "monospace" }}>
      {icon} {title}
    </div>
    <div style={{ color: "#ccc", fontSize: 13, lineHeight: 1.7 }}>{children}</div>
  </div>
);

export const Chevron = ({ open, color }) => (
  <span style={{
    display: "inline-block", color,
    transform: open ? "rotate(90deg)" : "rotate(0deg)",
    transition: "transform 0.25s ease", fontSize: 16, lineHeight: 1,
  }}>›</span>
);
