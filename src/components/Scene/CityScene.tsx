"use client";
import { useEffect, useRef, useState } from "react";
import { checkpoints, SCENE_WIDTH, CHARACTER_SCREEN_X } from "@/data/timeline";
import SkyLayer from "./SkyLayer";
import BuildingLayer from "./BuildingLayer";
import GroundLayer from "./GroundLayer";
import Cyclist from "./Cyclist";
import Torchic from "./Torchic";
import PlaneCrash from "./PlaneCrash";
import CheckpointMarker from "../Checkpoints/CheckpointMarker";
import CheckpointPanel from "../Checkpoints/CheckpointPanel";

interface CitySceneProps {
  scrollProgress: number;
  isDark: boolean;
}

const CHECKPOINT_THRESHOLD = 260;
// Trigger crash just after scrolling past the "Back to India" checkpoint (worldX 1500)
// Trigger the crash just as the user reaches "Back to India" (worldX 1500)
// Fire 200px before so the animation is mid-air while they're reading the panel
const CRASH_TRIGGER_X = 1300;

// Pixel art airplane (ambient sky plane, always present)
function PixelPlane({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        top: "10%",
        left: "12%",
        animation: "plane-bob 7s ease-in-out infinite",
        zIndex: 5,
        pointerEvents: "none",
      }}
    >
      <svg
        width={72}
        height={32}
        viewBox="0 0 72 32"
        style={{ imageRendering: "pixelated" }}
        shapeRendering="crispEdges"
      >
        <rect x={0}  y={14} width={10} height={2} fill="rgba(255,255,255,0.45)" />
        <rect x={12} y={11} width={40} height={10} fill={isDark ? "#c8ccd8" : "#e8eaf4"} />
        <rect x={52} y={12} width={10} height={8}  fill={isDark ? "#b0b4c4" : "#d8dae8"} />
        <rect x={62} y={14} width={5}  height={4}  fill={isDark ? "#a0a4b4" : "#c8cad8"} />
        <rect x={12} y={6}  width={5}  height={12} fill={isDark ? "#b0b4c4" : "#d0d2e0"} />
        <rect x={17} y={8}  width={4}  height={5}  fill={isDark ? "#b8bcc8" : "#d8dae8"} />
        <rect x={12} y={18} width={10} height={4}  fill={isDark ? "#b0b4c4" : "#d0d2e0"} />
        <rect x={26} y={5}  width={22} height={6}  fill={isDark ? "#c0c4d0" : "#d8dae8"} />
        <rect x={28} y={21} width={18} height={4}  fill={isDark ? "#b8bcc8" : "#d0d2e0"} />
        <rect x={30} y={12} width={5}  height={5}  fill={isDark ? "#88b8ff" : "#a0d4ff"} />
        <rect x={38} y={12} width={5}  height={5}  fill={isDark ? "#88b8ff" : "#a0d4ff"} />
        <rect x={46} y={12} width={5}  height={5}  fill={isDark ? "#88b8ff" : "#a0d4ff"} />
        <rect x={30} y={11} width={10} height={3}  fill={isDark ? "#888898" : "#a0a0b0"} />
      </svg>
    </div>
  );
}

// Floating fireflies (night only)
function Fireflies({ isDark }: { isDark: boolean }) {
  if (!isDark) return null;
  const flies = Array.from({ length: 8 }, (_, i) => ({
    left: `${10 + i * 11}%`,
    bottom: `${18 + (i % 3) * 4}%`,
    delay: `${i * 0.4}s`,
    dur: `${2.5 + (i % 3) * 0.5}s`,
  }));
  return (
    <>
      {flies.map((f, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: f.left,
            bottom: f.bottom,
            width: 4,
            height: 4,
            background: "#aaff66",
            boxShadow: "0 0 6px #88ff44, 0 0 12px rgba(136,255,68,0.4)",
            zIndex: 22,
            pointerEvents: "none",
            animation: `firefly-bob ${f.dur} ${f.delay} ease-in-out infinite`,
          }}
        />
      ))}
    </>
  );
}

export default function CityScene({ scrollProgress, isDark }: CitySceneProps) {
  const [screenWidth, setScreenWidth]   = useState(1440);
  const [selectedId, setSelectedId]     = useState<string | null>(null);
  const [crashActive, setCrashActive]   = useState(false);
  const prevWorldX                      = useRef(0);
  const crashFired                      = useRef(false);

  useEffect(() => {
    const update = () => setScreenWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxTranslate    = Math.max(0, SCENE_WIDTH - screenWidth);
  const translateX      = -scrollProgress * maxTranslate;
  const characterWorldX = -translateX + CHARACTER_SCREEN_X;

  // ── Plane crash trigger ──
  useEffect(() => {
    const prev = prevWorldX.current;
    prevWorldX.current = characterWorldX;

    // Scrolling forward past trigger point — defer setState out of effect body
    if (prev < CRASH_TRIGGER_X && characterWorldX >= CRASH_TRIGGER_X && !crashFired.current) {
      crashFired.current = true;
      const t = setTimeout(() => {
        setCrashActive(true);
        setTimeout(() => setCrashActive(false), 5200);
      }, 0);
      return () => clearTimeout(t);
    }

    // Reset if user scrolls back far enough
    if (characterWorldX < 1200 && crashFired.current) {
      crashFired.current = false;
      const t = setTimeout(() => setCrashActive(false), 0);
      return () => clearTimeout(t);
    }
  }, [characterWorldX]);

  // Active by proximity
  const activeCheckpoint = checkpoints.reduce<(typeof checkpoints)[0] | null>((best, cp) => {
    const dist = Math.abs(cp.worldX - characterWorldX);
    if (dist > CHECKPOINT_THRESHOLD) return best;
    if (!best) return cp;
    return dist < Math.abs(best.worldX - characterWorldX) ? cp : best;
  }, null);

  // Never show panel during the intro overlay
  const panelCheckpoint = scrollProgress < 0.018
    ? null
    : selectedId != null
      ? (checkpoints.find((c) => c.id === selectedId) ?? activeCheckpoint)
      : activeCheckpoint;

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (!selectedId) return;
    const sel = checkpoints.find((c) => c.id === selectedId);
    if (sel && Math.abs(sel.worldX - characterWorldX) > 1400) {
      const t = setTimeout(() => setSelectedId(null), 0);
      return () => clearTimeout(t);
    }
  }, [characterWorldX, selectedId]);

  const cloudOffset   = translateX * 0.18;
  const farBuildingX  = translateX * 0.35;
  const nearBuildingX = translateX * 0.65;
  const groundX       = translateX;

  return (
    <div
      className="relative overflow-hidden select-none"
      style={{ width: "100vw", height: "100vh" }}
    >
      {/* ── Zoomed scene (1.13×) ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "scale(1.13)",
          transformOrigin: "bottom center",
        }}
      >
        <SkyLayer isDark={isDark} cloudOffset={cloudOffset} />
        <BuildingLayer translateX={farBuildingX}  layer="far"  isDark={isDark} />
        <BuildingLayer translateX={nearBuildingX} layer="near" isDark={isDark} />
        <GroundLayer translateX={groundX} isDark={isDark} />
      </div>

      {/* ── Ambient sky plane ── */}
      <PixelPlane isDark={isDark} />

      {/* ── Plane crash event ── */}
      <PlaneCrash trigger={crashActive} />

      {/* ── Fireflies at night ── */}
      <Fireflies isDark={isDark} />

      {/* ── Checkpoint markers ── */}
      {checkpoints.map((cp) => (
        <CheckpointMarker
          key={cp.id}
          checkpoint={cp}
          translateX={groundX}
          isActive={activeCheckpoint?.id === cp.id || selectedId === cp.id}
          isDark={isDark}
          onSelect={handleSelect}
        />
      ))}

      {/* ── Torchic ── */}
      <Torchic screenX={CHARACTER_SCREEN_X - 56} />

      {/* ── Cyclist ── */}
      <Cyclist screenX={CHARACTER_SCREEN_X} />

      {/* ── Checkpoint panel ── */}
      {panelCheckpoint && (
        <CheckpointPanel
          key={panelCheckpoint.id}
          checkpoint={panelCheckpoint}
          isDark={isDark}
          onClose={() => setSelectedId(null)}
        />
      )}

      {/* ── Progress dots ── */}
      <div
        className="absolute z-50 flex gap-2 items-center"
        style={{ bottom: 16, left: "50%", transform: "translateX(-50%)" }}
      >
        {checkpoints.map((cp) => {
          const isActive = activeCheckpoint?.id === cp.id || selectedId === cp.id;
          const isPast   = cp.worldX < characterWorldX - 50;
          return (
            <div
              key={cp.id}
              title={cp.title}
              onClick={() => handleSelect(cp.id)}
              style={{
                width: isActive ? 12 : 6,
                height: isActive ? 12 : 6,
                background: isActive
                  ? "#ffd700"
                  : isPast
                  ? isDark ? "#4a6a8a" : "#7ab888"
                  : isDark ? "#1a2a4a" : "#c8c0a0",
                border: "2px solid #000",
                transition: "all 0.2s",
                cursor: "pointer",
                animation: isActive ? "dot-pulse 1s ease-in-out infinite" : "none",
              }}
            />
          );
        })}
      </div>

      {/* ── Intro screen ── */}
      {scrollProgress < 0.02 && (
        <div
          className="absolute inset-0 z-40 flex flex-col items-center justify-center"
          style={{
            background: isDark ? "rgba(5, 8, 20, 0.82)" : "rgba(10, 30, 10, 0.72)",
            fontFamily: "'Press Start 2P', monospace",
          }}
        >
          <div
            style={{
              color: "#ffd700",
              fontSize: "clamp(14px, 3vw, 28px)",
              textShadow: "3px 3px 0 #000",
              marginBottom: 16,
              animation: "blink-cursor 2s steps(1) infinite",
            }}
          >
            ★ NR NIRANJAN ★
          </div>
          <div
            style={{
              color: "#e8f4ff",
              fontSize: "clamp(7px, 1.5vw, 12px)",
              textShadow: "2px 2px 0 #000",
              marginBottom: 8,
            }}
          >
            FULL TIME TINKERER · SDE
          </div>
          <div
            style={{
              color: "#a0c8a0",
              fontSize: "clamp(6px, 1.2vw, 9px)",
              textShadow: "1px 1px 0 #000",
              marginBottom: 32,
            }}
          >
            SOFTWARE DEVELOPER · DEEP LEARNING · MLOPS
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: "clamp(6px, 1.2vw, 9px)",
              animation: "scroll-arrow 1s ease-in-out infinite",
              textShadow: "2px 2px 0 #000",
            }}
          >
            ↓ SCROLL TO START JOURNEY ↓
          </div>
        </div>
      )}
    </div>
  );
}
