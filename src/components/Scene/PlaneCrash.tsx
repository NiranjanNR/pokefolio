"use client";
import { useEffect, useState } from "react";

type Phase = "idle" | "flying" | "impact" | "exploding" | "smoking" | "done";

// Pixel explosion burst colours
const BURST_COLORS = ["#ff6600", "#ffcc00", "#ff3300", "#ff9900", "#ffffff", "#ff4400"];

function ExplosionPixels({ scale }: { scale: number }) {
  // Radial pattern of pixel rects
  const pixels = [
    { x: -2, y: -6 }, { x:  0, y: -7 }, { x:  2, y: -6 },
    { x:  5, y: -4 }, { x:  6, y: -1 }, { x:  5, y:  2 },
    { x:  2, y:  5 }, { x:  0, y:  6 }, { x: -2, y:  5 },
    { x: -5, y:  2 }, { x: -6, y: -1 }, { x: -5, y: -4 },
    { x: -3, y: -3 }, { x:  0, y: -4 }, { x:  3, y: -3 },
    { x:  4, y:  0 }, { x:  3, y:  3 }, { x:  0, y:  4 },
    { x: -3, y:  3 }, { x: -4, y:  0 },
  ];
  return (
    <svg
      width={scale * 16}
      height={scale * 16}
      viewBox="-8 -8 16 16"
      style={{ imageRendering: "pixelated" }}
      shapeRendering="crispEdges"
    >
      {pixels.map((p, i) => (
        <rect
          key={i}
          x={p.x - 0.5}
          y={p.y - 0.5}
          width={1.2}
          height={1.2}
          fill={BURST_COLORS[i % BURST_COLORS.length]}
        />
      ))}
      {/* Core bright */}
      <rect x={-1.5} y={-1.5} width={3} height={3} fill="#ffffff" />
      <rect x={-1} y={-1} width={2} height={2} fill="#ffff88" />
    </svg>
  );
}

function SmokeCloud({ x, y, delay, size }: { x: number; y: number; delay: number; size: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        background: "rgba(120,110,100,0.65)",
        borderRadius: 0,
        animation: `smoke-rise 2.5s ${delay}s ease-out forwards`,
        imageRendering: "pixelated",
      }}
    />
  );
}

function CrashPlane() {
  return (
    <svg
      width={90}
      height={40}
      viewBox="0 0 90 40"
      style={{ imageRendering: "pixelated" }}
      shapeRendering="crispEdges"
    >
      {/* Fire trail */}
      <rect x={0}  y={18} width={16} height={3} fill="rgba(255,120,0,0.7)" />
      <rect x={4}  y={16} width={8}  height={7} fill="rgba(255,60,0,0.5)" />

      {/* Fuselage */}
      <rect x={14} y={13} width={48} height={12} fill="#d0d0e0" />
      <rect x={14} y={15} width={48} height={8}  fill="#e0e0f0" />
      {/* Nose */}
      <rect x={62} y={15} width={14} height={8}  fill="#c8c8d8" />
      <rect x={76} y={17} width={7}  height={4}  fill="#b0b0c0" />
      {/* Tail fin */}
      <rect x={14} y={6}  width={6}  height={14} fill="#c0c0d0" />
      <rect x={20} y={8}  width={5}  height={6}  fill="#c8c8d8" />
      {/* Wings */}
      <rect x={30} y={6}  width={26} height={7}  fill="#c4c4d4" />
      <rect x={34} y={25} width={20} height={5}  fill="#c0c0d0" />
      {/* Windows — dark/shattered */}
      <rect x={36} y={15} width={5}  height={5}  fill="#443322" />
      <rect x={44} y={15} width={5}  height={5}  fill="#554433" />
      <rect x={52} y={15} width={5}  height={5}  fill="#443322" />
      {/* Engine pod */}
      <rect x={36} y={13} width={12} height={3}  fill="#888898" />
      {/* Damage marks */}
      <rect x={22} y={14} width={4}  height={2}  fill="#cc4400" opacity={0.8} />
      <rect x={18} y={20} width={6}  height={2}  fill="#cc4400" opacity={0.6} />
    </svg>
  );
}

interface PlaneCrashProps {
  trigger: boolean;
}

export default function PlaneCrash({ trigger }: PlaneCrashProps) {
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (!trigger) {
      setPhase("idle");
      return;
    }

    setPhase("flying");
    const t1 = setTimeout(() => setPhase("impact"),    1300);
    const t2 = setTimeout(() => setPhase("exploding"), 1400);
    const t3 = setTimeout(() => setPhase("smoking"),   2000);
    const t4 = setTimeout(() => setPhase("done"),      5000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [trigger]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 35,
        overflow: "hidden",
      }}
    >
      {/* Flying plane */}
      {(phase === "flying" || phase === "impact") && (
        <div
          style={{
            position: "absolute",
            top: "15%",
            right: "5%",
            animation: "crash-plane-fly 1.3s cubic-bezier(0.4, 0, 1, 1) forwards",
            transformOrigin: "center center",
          }}
        >
          <CrashPlane />
        </div>
      )}

      {/* Explosion burst — positioned at plane landing spot (left ~30%, top ~40%) */}
      {(phase === "exploding" || phase === "smoking") && (
        <div
          style={{
            position: "absolute",
            top: "39%",
            left: "28%",
            animation: phase === "exploding"
              ? "explosion-burst 0.6s ease-out forwards"
              : "explosion-fade 2s ease-out forwards",
          }}
        >
          <ExplosionPixels scale={8} />
        </div>
      )}

      {/* Secondary shockwave ring */}
      {phase === "exploding" && (
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "29%",
            width: 60,
            height: 60,
            border: "4px solid #ff8800",
            animation: "shockwave 0.6s ease-out forwards",
          }}
        />
      )}

      {/* Smoke clouds — anchored to landing spot */}
      {phase === "smoking" && (
        <div style={{ position: "absolute", top: "39%", left: "28%" }}>
          <SmokeCloud x={-8}  y={-5}  delay={0.0}  size={18} />
          <SmokeCloud x={10}  y={-12} delay={0.15} size={14} />
          <SmokeCloud x={-18} y={-8}  delay={0.3}  size={22} />
          <SmokeCloud x={5}   y={-18} delay={0.45} size={16} />
          <SmokeCloud x={-5}  y={-25} delay={0.6}  size={20} />
        </div>
      )}

      {/* Screen flash on impact */}
      {phase === "impact" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255, 140, 0, 0.28)",
            animation: "screen-flash 0.3s ease-out forwards",
          }}
        />
      )}
    </div>
  );
}
