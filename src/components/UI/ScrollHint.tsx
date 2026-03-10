"use client";

interface ScrollHintProps {
  progress: number;
  isDark: boolean;
}

export default function ScrollHint({ progress, isDark }: ScrollHintProps) {
  // Hide once user has scrolled
  if (progress > 0.03) return null;

  return (
    <div
      className="absolute z-50"
      style={{
        bottom: 48,
        left: "50%",
        transform: "translateX(-50%)",
        fontFamily: "'Press Start 2P', monospace",
        fontSize: 8,
        color: isDark ? "#a0c8ff" : "#3a5a3a",
        textShadow: isDark ? "1px 1px 0 #000" : "1px 1px 0 rgba(255,255,255,0.7)",
        animation: "scroll-arrow 1.2s ease-in-out infinite",
        textAlign: "center",
        pointerEvents: "none",
        whiteSpace: "nowrap",
      }}
    >
      SCROLL ↓
    </div>
  );
}
