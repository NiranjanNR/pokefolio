"use client";
import { useMemo } from "react";
import { SCENE_WIDTH } from "@/data/timeline";

interface SkyLayerProps {
  isDark: boolean;
  cloudOffset: number;
}

function getStars() {
  return Array.from({ length: 70 }, (_, i) => ({
    x: ((i * 137.508) % 100).toFixed(2),
    y: ((i * 73.137) % 55).toFixed(2),
    size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
    delay: ((i * 0.37) % 2).toFixed(2),
    duration: (1.4 + (i % 5) * 0.35).toFixed(1),
  }));
}

// Deterministic shooting stars
function getShootingStars() {
  return Array.from({ length: 5 }, (_, i) => ({
    left: `${8 + i * 18}%`,
    top:  `${5 + (i % 3) * 10}%`,
    delay: `${i * 3.5}s`,
    dur: "1.0s",
    angle: 30 + i * 5,
  }));
}

// Day birds
function getBirds() {
  return Array.from({ length: 4 }, (_, i) => ({
    top:   `${8 + i * 7}%`,
    delay: `${i * 2.8}s`,
    dur:   `${12 + i * 3}s`,
    scale: 0.7 + i * 0.15,
  }));
}

function PixelCloud({ x, y, scale }: { x: number; y: number; scale: number }) {
  const s = scale;
  return (
    <svg
      style={{ position: "absolute", left: x, top: y, imageRendering: "pixelated" }}
      width={s * 16}
      height={s * 8}
      viewBox="0 0 16 8"
      shapeRendering="crispEdges"
    >
      <rect x="4" y="4" width="8" height="1"  fill="rgba(255,255,255,0.6)" />
      <rect x="3" y="2" width="10" height="3" fill="rgba(255,255,255,0.9)" />
      <rect x="2" y="1" width="12" height="4" fill="rgba(255,255,255,0.95)" />
      <rect x="0" y="2" width="16" height="3" fill="rgba(255,255,255,0.85)" />
      <rect x="1" y="5" width="14" height="1" fill="rgba(220,230,255,0.7)" />
      {/* Shading on bottom */}
      <rect x="2" y="5" width="12" height="1" fill="rgba(180,190,220,0.4)" />
    </svg>
  );
}

// Pixel bird (two-frame wing flap via CSS)
function PixelBird({ top, delay, dur, scale }: { top: string; delay: string; dur: string; scale: number }) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "-40px",
        animation: `bird-fly ${dur} ${delay} linear infinite`,
        pointerEvents: "none",
      }}
    >
      <svg
        width={20 * scale}
        height={10 * scale}
        viewBox="0 0 20 10"
        style={{ imageRendering: "pixelated", animation: `bird-flap 0.4s steps(1) infinite` }}
        shapeRendering="crispEdges"
      >
        {/* Wings up */}
        <rect x="8"  y="4" width="4" height="2" fill="#2a2a2a" />
        <rect x="4"  y="2" width="4" height="3" fill="#3a3a3a" />
        <rect x="12" y="2" width="4" height="3" fill="#3a3a3a" />
        <rect x="2"  y="1" width="3" height="2" fill="#4a4a4a" />
        <rect x="15" y="1" width="3" height="2" fill="#4a4a4a" />
        {/* Head */}
        <rect x="9"  y="3" width="3" height="3" fill="#1a1a1a" />
        <rect x="12" y="4" width="2" height="1" fill="#333" />
      </svg>
    </div>
  );
}

const CLOUD_DATA = [
  { x: 100, y: 40,  scale: 7  },
  { x: 420, y: 22,  scale: 9  },
  { x: 760, y: 52,  scale: 6  },
  { x: 1100,y: 28,  scale: 8  },
  { x: 1450,y: 48,  scale: 7  },
  { x: 1780,y: 18,  scale: 10 },
  { x: 2100,y: 42,  scale: 6  },
  { x: 2480,y: 28,  scale: 8  },
  { x: 2800,y: 52,  scale: 7  },
  { x: 3150,y: 22,  scale: 9  },
  { x: 3500,y: 38,  scale: 6  },
  { x: 3850,y: 18,  scale: 8  },
  { x: 4200,y: 48,  scale: 7  },
  { x: 4600,y: 32,  scale: 9  },
  { x: 4950,y: 52,  scale: 6  },
  { x: 5300,y: 22,  scale: 8  },
  { x: 5700,y: 38,  scale: 7  },
  { x: 6050,y: 28,  scale: 9  },
  { x: 6400,y: 48,  scale: 6  },
  { x: 6800,y: 18,  scale: 8  },
];

export default function SkyLayer({ isDark, cloudOffset }: SkyLayerProps) {
  const stars         = useMemo(() => getStars(), []);
  const shootingStars = useMemo(() => getShootingStars(), []);
  const birds         = useMemo(() => getBirds(), []);

  const dayGradient   = "linear-gradient(to bottom, #4a90c8 0%, #78bedc 35%, #a8d8f0 70%, #cce8f8 100%)";
  const nightGradient = "linear-gradient(to bottom, #040612 0%, #0b1838 38%, #162455 72%, #1e2a58 100%)";

  return (
    <div
      className="absolute inset-0 z-0"
      style={{
        background: isDark ? nightGradient : dayGradient,
        transition: "background 1.5s ease",
        overflow: "hidden",
      }}
    >
      {/* ── Sun ── */}
      {!isDark && (
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 28,
            width: 44,
            height: 44,
            background: "#FFE044",
            imageRendering: "pixelated",
            boxShadow: "0 0 0 4px #FFD700, 0 0 0 8px rgba(255,200,0,0.25), 0 0 0 16px rgba(255,200,0,0.1)",
            animation: "sun-pulse 4s ease-in-out infinite",
          }}
        />
      )}

      {/* ── Moon ── */}
      {isDark && (
        <div
          style={{
            position: "absolute",
            right: 100,
            top: 38,
            width: 36,
            height: 36,
            background: "#e4dcc4",
            imageRendering: "pixelated",
            boxShadow: "0 0 0 2px #c8c0a8, 0 0 24px rgba(220,210,190,0.35)",
          }}
        >
          <div style={{ position: "absolute", width: 8, height: 8, background: "#cdc5ae", top: 8,  left: 8  }} />
          <div style={{ position: "absolute", width: 5, height: 5, background: "#d0c8b0", top: 20, left: 18 }} />
        </div>
      )}

      {/* ── Stars ── */}
      {isDark && stars.map((star, i) => (
        <div
          key={i}
          className="absolute bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: 0.7,
            animation: `twinkle ${star.duration}s ${star.delay}s ease-in-out infinite alternate`,
          }}
        />
      ))}

      {/* ── Shooting stars (night only) ── */}
      {isDark && shootingStars.map((ss, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: ss.left,
            top: ss.top,
            width: 40,
            height: 2,
            background: "linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,200,0.9) 100%)",
            transform: `rotate(${ss.angle}deg)`,
            transformOrigin: "left center",
            animation: `shooting-star ${ss.dur} ${ss.delay} ease-in infinite`,
            opacity: 0,
          }}
        />
      ))}

      {/* ── Clouds (day) ── */}
      {!isDark && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${cloudOffset}px)`,
            width: SCENE_WIDTH * 0.25 + 2000,
          }}
        >
          {CLOUD_DATA.map((c, i) => (
            <PixelCloud key={i} x={c.x} y={c.y} scale={c.scale} />
          ))}
        </div>
      )}

      {/* ── Birds (day, fixed screen) ── */}
      {!isDark && birds.map((b, i) => (
        <PixelBird key={i} top={b.top} delay={b.delay} dur={b.dur} scale={b.scale} />
      ))}

      {/* ── Horizon haze ── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "28%",
          background: isDark
            ? "linear-gradient(to top, rgba(8,14,48,0.55) 0%, transparent 100%)"
            : "linear-gradient(to top, rgba(200,230,255,0.3) 0%, transparent 100%)",
          transition: "background 1.5s ease",
        }}
      />
    </div>
  );
}
