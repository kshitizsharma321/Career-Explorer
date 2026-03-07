const CollegeRow = ({ college, color, index }) => (
  <div style={{
    background: index % 2 === 0 ? "#ffffff05" : "#0a0a14",
    borderRadius: 8, padding: "10px 12px",
    display: "grid", gridTemplateColumns: "1fr auto",
    gap: 8, alignItems: "flex-start",
    borderLeft: `3px solid ${color}40`,
    marginBottom: 4,
  }}>
    <div>
      <div style={{ color: "#e5e5e5", fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{college.name}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: college.notes ? 4 : 0 }}>
        <span style={{ color: "#666", fontSize: 11, fontFamily: "monospace" }}>📍 {college.location}</span>
        {college.branch && (
          <span style={{
            background: `${color}15`, color, border: `1px solid ${color}30`,
            borderRadius: 4, padding: "0px 6px", fontSize: 10, fontFamily: "monospace",
          }}>{college.branch}</span>
        )}
      </div>
      {college.notes && (
        <div style={{ color: "#888", fontSize: 11, lineHeight: 1.5 }}>💡 {college.notes}</div>
      )}
    </div>
  </div>
);

export default CollegeRow;
