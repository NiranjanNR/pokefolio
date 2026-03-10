"use client";
import { Checkpoint } from "@/data/timeline";

interface CheckpointMarkerProps {
  checkpoint: Checkpoint;
  translateX: number;
  isActive: boolean;
  isDark: boolean;
  onSelect: (id: string) => void;
}

const TYPE_COLORS = {
  education:   { sign: "#2563eb", top: "#1d4ed8", text: "#e0f0ff" },
  project:     { sign: "#16a34a", top: "#15803d", text: "#d0f0d8" },
  job:         { sign: "#d97706", top: "#b45309", text: "#fff0c8" },
  personal:    { sign: "#7c3aed", top: "#6d28d9", text: "#ede0ff" },
  achievement: { sign: "#dc2626", top: "#b91c1c", text: "#ffe0e0" },
};

export default function CheckpointMarker({
  checkpoint,
  translateX,
  isActive,
  isDark,
  onSelect,
}: CheckpointMarkerProps) {
  const colors = TYPE_COLORS[checkpoint.type];
  const postColor = isDark ? "#4a5060" : "#6a7080";

  return (
    <div
      className="absolute z-25 pixelated"
      style={{
        left: checkpoint.worldX,
        bottom: "30%",
        transform: `translateX(${translateX}px)`,
        willChange: "transform",
        cursor: "pointer",
      }}
      onClick={() => onSelect(checkpoint.id)}
      title={`${checkpoint.title} — click to view`}
    >
      {/* Pixel sign post */}
      <div className="relative flex flex-col items-center">
        {/* Sign board */}
        <div
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "7px",
            lineHeight: "1.6",
            padding: "6px 10px",
            background: colors.sign,
            color: colors.text,
            border: "3px solid #000",
            boxShadow: isActive
              ? `3px 3px 0 #000, inset 2px 2px 0 rgba(255,255,255,0.2), 0 0 16px ${colors.sign}`
              : isDark
              ? "3px 3px 0 #000, inset 2px 2px 0 rgba(255,255,255,0.1)"
              : "3px 3px 0 #000, inset 2px 2px 0 rgba(255,255,255,0.2)",
            textAlign: "center",
            whiteSpace: "nowrap",
            minWidth: 90,
            animation: isActive ? "glow-pulse 1s ease-in-out infinite" : "none",
            transform: isActive ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
          }}
        >
          <div style={{ color: colors.text, opacity: 0.8, fontSize: 6, marginBottom: 2 }}>
            {checkpoint.year}
          </div>
          <div style={{ color: "#fff", fontSize: 14 }}>{checkpoint.icon}</div>
          <div style={{ marginTop: 2 }}>{checkpoint.title}</div>
        </div>

        {/* Sign top color strip */}
        <div
          style={{
            height: 6,
            width: "calc(100% + 6px)",
            background: colors.top,
            marginTop: -3,
            border: "3px solid #000",
            borderTop: "none",
          }}
        />

        {/* Post */}
        <div style={{ width: 8, height: 40, background: postColor, border: "2px solid #000" }} />

        {/* Post base */}
        <div
          style={{
            width: 20,
            height: 6,
            background: isDark ? "#2a3040" : "#8a7050",
            border: "2px solid #000",
          }}
        />

        {/* Click hint when not active */}
        {!isActive && (
          <div
            style={{
              position: "absolute",
              top: -18,
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: 6,
              color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.3)",
              fontFamily: "'Press Start 2P', monospace",
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            ▲ click
          </div>
        )}
      </div>
    </div>
  );
}
