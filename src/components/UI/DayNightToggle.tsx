"use client";

interface DayNightToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export default function DayNightToggle({ isDark, onToggle }: DayNightToggleProps) {
  return (
    <button
      onClick={onToggle}
      title={isDark ? "Switch to Day" : "Switch to Night"}
      style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: 9,
        padding: "8px 12px",
        background: isDark ? "#1a2840" : "#ffd700",
        color: isDark ? "#ffd700" : "#1a1a1a",
        border: "3px solid #000",
        boxShadow: "3px 3px 0 #000",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 6,
        transition: "background 0.3s, color 0.3s",
        imageRendering: "pixelated",
        userSelect: "none",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.transform = "translate(1px, 1px)";
        el.style.boxShadow = "2px 2px 0 #000";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "";
        el.style.boxShadow = "3px 3px 0 #000";
      }}
    >
      {isDark ? "☀" : "☾"}
      <span style={{ fontSize: 7 }}>{isDark ? "DAY" : "NIGHT"}</span>
    </button>
  );
}
