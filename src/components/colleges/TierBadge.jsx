const TierBadge = ({ tier }) => {
  const colors = {
    "Legendary": "#ffd700", "Elite": "#00ff88", "Exceptional": "#818cf8",
    "Very Good": "#38bdf8", "Excellent": "#a78bfa", "Good IIT": "#6ee7b7",
    "Good": "#34d399", "Good NLUs": "#f472b6", "Top Architecture Schools": "#fb923c",
    "Top Govt MBBS": "#34d399", "AIIMS / Top MBBS": "#00ff88",
    "IIM ABC": "#ffd700", "IIM LKI / FMS Delhi": "#fb923c",
    "BITS Pilani — Top Branches": "#a78bfa", "NLS Bangalore (Top NLU)": "#ffd700",
    "Top Central IHMs": "#f97316",
    "NID Campus — Congratulations!": "#e879f9",
  };
  const c = colors[tier] || "#888";
  return (
    <span style={{
      background: `${c}20`, border: `1px solid ${c}50`,
      color: c, borderRadius: 20, padding: "2px 10px",
      fontSize: 10, fontFamily: "monospace", letterSpacing: 0.3,
    }}>{tier}</span>
  );
};

export default TierBadge;
