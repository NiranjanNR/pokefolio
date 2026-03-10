"use client";
import { useMemo, type ReactElement } from "react";
import { SCENE_WIDTH } from "@/data/timeline";

interface BuildingLayerProps {
  translateX: number;
  layer: "far" | "near";
  isDark: boolean;
}

interface BuildingData {
  x: number;
  width: number;
  height: number;
  colorIdx: number;
  winCols: number;
  winRows: number;
  hasRoof: boolean;
  roofColorIdx: number;
  type: "house" | "shop" | "tall" | "pokecenter" | "gym" | "church" | "tower";
}

function rand(seed: number) {
  return ((seed * 9301 + 49297) % 233280) / 233280;
}

// Softer, more muted day palette
const DAY_FAR_COLORS  = ["#cec4a0", "#c2b07a", "#b8a870", "#a89860", "#c0ae80"];
const DAY_NEAR_COLORS = ["#ddd0a0", "#d8c480", "#c8b060", "#d8c890", "#d2be80", "#e0d080", "#d4c080"];
const NIGHT_FAR_COLORS  = ["#1a2235", "#1e2840", "#162030", "#1c2538", "#182235"];
const NIGHT_NEAR_COLORS = ["#1e2840", "#1a2535", "#1c2a40", "#182030", "#1e2d45", "#1a2838", "#1c2640"];
const ROOF_COLORS      = ["#9e2e22", "#7a3a10", "#8a4020", "#9e4008", "#882e1a", "#7a3010"];
const NIGHT_ROOF_COLORS = ["#3a1015", "#2a1808", "#3a1808", "#2a1505", "#301210"];

function generateBuildings(layer: "far" | "near"): BuildingData[] {
  const buildings: BuildingData[] = [];
  let x = -100;
  let i = 0;
  const maxX = SCENE_WIDTH + 400;

  // Force special buildings at landmark positions
  const specials: Record<number, BuildingData["type"]> = {
    800: "pokecenter",
    2000: "gym",
    3200: "church",
    4600: "tower",
    5800: "pokecenter",
  };

  while (x < maxX) {
    const r1 = rand(i * 7 + 1);
    const r2 = rand(i * 7 + 2);
    const r3 = rand(i * 7 + 3);
    const r4 = rand(i * 7 + 4);
    const r5 = rand(i * 7 + 5);

    // Check if a special building should be placed nearby
    let type: BuildingData["type"] = r5 < 0.38 ? "house" : r5 < 0.65 ? "shop" : "tall";
    if (layer === "near") {
      for (const [sx, st] of Object.entries(specials)) {
        if (Math.abs(x - Number(sx)) < 120) {
          type = st as BuildingData["type"];
          break;
        }
      }
    }

    const isSpecial = ["pokecenter", "gym", "church", "tower"].includes(type);

    const width =
      layer === "far"
        ? type === "tall" || type === "tower" || type === "church"
          ? 76 + Math.floor(r1 * 56)
          : 58 + Math.floor(r1 * 48)
        : isSpecial
        ? 80 + Math.floor(r1 * 40)
        : type === "tall"
        ? 68 + Math.floor(r1 * 48)
        : 50 + Math.floor(r1 * 38);

    const height =
      layer === "far"
        ? type === "tall" || type === "tower" || type === "church"
          ? 190 + Math.floor(r2 * 140)
          : 105 + Math.floor(r2 * 84)
        : type === "tall" || type === "tower"
        ? 155 + Math.floor(r2 * 105)
        : type === "church"
        ? 140 + Math.floor(r2 * 60)
        : isSpecial
        ? 90 + Math.floor(r2 * 50)
        : 70 + Math.floor(r2 * 70);

    const colorIdx = Math.floor(r3 * (layer === "far" ? DAY_FAR_COLORS.length : DAY_NEAR_COLORS.length));
    const roofColorIdx = Math.floor(r4 * ROOF_COLORS.length);
    const winCols = Math.max(1, Math.floor(width / 24));
    const winRows = Math.max(1, Math.floor(height / 28));

    buildings.push({
      x,
      width,
      height,
      colorIdx,
      winCols,
      winRows,
      hasRoof: type !== "tall" && type !== "tower" && type !== "church",
      roofColorIdx,
      type,
    });

    x += width + 4 + Math.floor(rand(i * 7 + 6) * 18);
    i++;
  }
  return buildings;
}

function Building({
  b,
  baseY,
  isDark,
  layer,
}: {
  b: BuildingData;
  baseY: number;
  isDark: boolean;
  layer: "far" | "near";
}) {
  const dayColors   = layer === "far" ? DAY_FAR_COLORS  : DAY_NEAR_COLORS;
  const nightColors = layer === "far" ? NIGHT_FAR_COLORS : NIGHT_NEAR_COLORS;
  const roofColors  = isDark ? NIGHT_ROOF_COLORS : ROOF_COLORS;

  const wallColor  = isDark ? nightColors[b.colorIdx % nightColors.length] : dayColors[b.colorIdx % dayColors.length];
  const roofColor  = roofColors[b.roofColorIdx % roofColors.length];
  const roofHeight = b.hasRoof ? 22 : 7;
  const windowColor  = isDark ? "#ffd060" : "#b8d4f0";
  const windowBorder = isDark ? "#e6a800" : "#6898b8";

  // ── PokéCenter ──
  if (b.type === "pokecenter") {
    const pcWall = isDark ? "#1c2835" : "#f0f0f8";
    const pcRoof = isDark ? "#2a0808" : "#e03030";
    const crossC = isDark ? "#441818" : "#ee5555";
    return (
      <>
        <rect x={b.x} y={baseY - b.height - 18} width={b.width} height={18} fill={pcRoof} />
        <rect x={b.x + b.width * 0.5 - 5} y={baseY - b.height - 30} width={10} height={14} fill={pcRoof} />
        <rect x={b.x} y={baseY - b.height} width={b.width} height={b.height} fill={pcWall} stroke={isDark ? "#0a1020" : "#c8c8d8"} strokeWidth={1} />
        {/* Red cross */}
        <rect x={b.x + b.width * 0.5 - 3} y={baseY - b.height + 12} width={6} height={18} fill={crossC} />
        <rect x={b.x + b.width * 0.5 - 9} y={baseY - b.height + 18} width={18} height={6} fill={crossC} />
        {/* Door */}
        <rect x={b.x + b.width * 0.5 - 8} y={baseY - 30} width={16} height={30} fill={isDark ? "#1a0a05" : "#886644"} />
        {/* Windows */}
        <rect x={b.x + 8}  y={baseY - b.height + 45} width={14} height={16} fill={isDark ? "#ffd060" : "#b8e4ff"} stroke={windowBorder} strokeWidth={1} />
        <rect x={b.x + b.width - 22} y={baseY - b.height + 45} width={14} height={16} fill={isDark ? "#ffd060" : "#b8e4ff"} stroke={windowBorder} strokeWidth={1} />
        {/* Sign */}
        <rect x={b.x + 10} y={baseY - 60} width={b.width - 20} height={16} fill={isDark ? "#1a2840" : "#ff5555"} />
        <rect x={b.x + 12} y={baseY - 58} width={b.width - 24} height={12} fill={isDark ? "#223250" : "#ff7777"} />
      </>
    );
  }

  // ── Gym ──
  if (b.type === "gym") {
    const gymWall = isDark ? "#1a2030" : "#d4d0b8";
    const gymRoof = isDark ? "#0a1820" : "#7a8a6a";
    const flagC   = isDark ? "#aa3300" : "#ff5500";
    return (
      <>
        {/* Roof */}
        <rect x={b.x - 6} y={baseY - b.height - 20} width={b.width + 12} height={20} fill={gymRoof} />
        {/* Flag pole */}
        <rect x={b.x + b.width * 0.5 - 1} y={baseY - b.height - 55} width={3} height={38} fill={isDark ? "#5a6070" : "#8a8a8a"} />
        {/* Flag */}
        <rect x={b.x + b.width * 0.5 + 2} y={baseY - b.height - 52} width={18} height={12} fill={flagC} style={{ animation: "flag-wave 1.5s ease-in-out infinite" }} />
        {/* Wall */}
        <rect x={b.x} y={baseY - b.height} width={b.width} height={b.height} fill={gymWall} stroke={isDark ? "#0a1020" : "#a09880"} strokeWidth={1} />
        {/* Large doors */}
        <rect x={b.x + b.width * 0.5 - 14} y={baseY - 42} width={28} height={42} fill={isDark ? "#0a1520" : "#6a5030"} />
        <rect x={b.x + b.width * 0.5 - 1} y={baseY - 42} width={2} height={42} fill={isDark ? "#203040" : "#8a7050"} />
        {/* Windows row */}
        {Array.from({ length: Math.min(b.winCols, 3) }, (_, c) => {
          const wx = b.x + 10 + c * 28;
          return <rect key={c} x={wx} y={baseY - b.height + 20} width={16} height={20} fill={windowColor} stroke={windowBorder} strokeWidth={1} />;
        })}
        {/* "GYM" label area */}
        <rect x={b.x + 8} y={baseY - 72} width={b.width - 16} height={18} fill={isDark ? "#1a2840" : "#556644"} />
      </>
    );
  }

  // ── Church / Cathedral ──
  if (b.type === "church") {
    const churchWall = isDark ? "#1c2030" : "#e8e0c8";
    const spireColor = isDark ? "#1a1830" : "#c8b890";
    return (
      <>
        {/* Spire */}
        <polygon
          points={`${b.x + b.width * 0.5},${baseY - b.height - 60} ${b.x + b.width * 0.3},${baseY - b.height - 10} ${b.x + b.width * 0.7},${baseY - b.height - 10}`}
          fill={spireColor}
          stroke={isDark ? "#0a1020" : "#a09870"}
          strokeWidth={1}
        />
        {/* Cross on spire */}
        <rect x={b.x + b.width * 0.5 - 2} y={baseY - b.height - 55} width={4} height={12} fill={isDark ? "#4a3810" : "#c8a040"} />
        <rect x={b.x + b.width * 0.5 - 6} y={baseY - b.height - 50} width={12} height={3} fill={isDark ? "#4a3810" : "#c8a040"} />
        {/* Wall */}
        <rect x={b.x} y={baseY - b.height} width={b.width} height={b.height} fill={churchWall} stroke={isDark ? "#0a1020" : "#b0a880"} strokeWidth={1} />
        {/* Arched window */}
        <rect x={b.x + b.width * 0.5 - 8} y={baseY - b.height + 18} width={16} height={22} fill={isDark ? "#3a4a8a" : "#aaccff"} />
        <rect x={b.x + b.width * 0.5 - 8} y={baseY - b.height + 16} width={16} height={10} rx="8" fill={isDark ? "#3a4a8a" : "#aaccff"} />
        {/* Side windows */}
        {b.width > 70 && (
          <>
            <rect x={b.x + 12} y={baseY - b.height + 25} width={10} height={14} fill={windowColor} stroke={windowBorder} strokeWidth={1} />
            <rect x={b.x + b.width - 22} y={baseY - b.height + 25} width={10} height={14} fill={windowColor} stroke={windowBorder} strokeWidth={1} />
          </>
        )}
        {/* Door */}
        <rect x={b.x + b.width * 0.5 - 7} y={baseY - 28} width={14} height={28} fill={isDark ? "#1a0a05" : "#8b4513"} />
        <rect x={b.x + b.width * 0.5 - 7} y={baseY - 30} width={14} height={6} rx="7" fill={isDark ? "#1a0a05" : "#8b4513"} />
      </>
    );
  }

  // ── Tower (modern/office) ──
  if (b.type === "tower") {
    const towerWall = isDark ? "#1a2535" : "#c8c4b0";
    const towerTop  = isDark ? "#0a1520" : "#a09878";
    const glassC    = isDark ? "#203050" : "#b8d8f0";
    return (
      <>
        {/* Flat roof */}
        <rect x={b.x} y={baseY - b.height - 8} width={b.width} height={8} fill={towerTop} />
        {/* Antenna */}
        <rect x={b.x + b.width * 0.5 - 2} y={baseY - b.height - 28} width={4} height={22} fill={isDark ? "#4a5060" : "#8a8a90"} />
        <rect x={b.x + b.width * 0.5 - 4} y={baseY - b.height - 30} width={8} height={4} fill={isDark ? "#ff4040" : "#ff6060"} />
        {/* Wall */}
        <rect x={b.x} y={baseY - b.height} width={b.width} height={b.height} fill={towerWall} stroke={isDark ? "#0a1020" : "#a09870"} strokeWidth={1} />
        {/* Glass facade strips */}
        {Array.from({ length: Math.min(b.winCols, 4) }, (_, c) => {
          const wx = b.x + 6 + c * (b.width - 12) / Math.min(b.winCols, 4);
          const ww = (b.width - 12) / Math.min(b.winCols, 4) - 3;
          return (
            <rect
              key={c}
              x={wx}
              y={baseY - b.height + 8}
              width={ww}
              height={b.height - 22}
              fill={glassC}
              stroke={isDark ? "#0a1520" : "#90b8d0"}
              strokeWidth={1}
            />
          );
        })}
        {/* Window grid on glass */}
        {Array.from({ length: b.winRows - 1 }, (_, r) =>
          <rect key={r} x={b.x + 4} y={baseY - b.height + 8 + (r + 1) * ((b.height - 22) / b.winRows)} width={b.width - 8} height={1} fill={isDark ? "#0a1520" : "#70a0c0"} />
        )}
      </>
    );
  }

  // ── Standard windows ──
  const windows: ReactElement[] = [];
  if (b.type !== "house" || b.winRows > 1) {
    const ww = 11, wh = 13;
    const padX = Math.floor((b.width - b.winCols * (ww + 4)) / 2);
    const padY = 12;
    for (let row = 0; row < b.winRows; row++) {
      for (let col = 0; col < b.winCols; col++) {
        const wx = b.x + padX + col * (ww + 4);
        const wy = baseY - b.height + padY + row * (wh + 6);
        const isLit = isDark ? rand(b.x + row * 13 + col * 7) > 0.42 : true;
        windows.push(
          <rect
            key={`w-${b.x}-${row}-${col}`}
            x={wx} y={wy} width={ww} height={wh}
            fill={isLit ? windowColor : (isDark ? "#0a1520" : "#90a8b0")}
            stroke={windowBorder} strokeWidth={1}
          />
        );
      }
    }
  }

  return (
    <>
      {b.hasRoof && (
        <rect x={b.x - 5} y={baseY - b.height - roofHeight} width={b.width + 10} height={roofHeight} fill={roofColor} />
      )}
      {!b.hasRoof && (
        <rect x={b.x} y={baseY - b.height - roofHeight} width={b.width} height={roofHeight} fill={isDark ? "#0a1520" : "#a09060"} />
      )}
      <rect
        x={b.x} y={baseY - b.height} width={b.width} height={b.height}
        fill={wallColor}
        stroke={isDark ? "#0a1020" : "#a08850"}
        strokeWidth={1}
      />
      {b.type === "house" && (
        <rect x={b.x + Math.floor(b.width / 2) - 6} y={baseY - 28} width={12} height={28} fill={isDark ? "#1a0a05" : "#7a3a10"} />
      )}
      {windows}
      {b.type === "shop" && (
        <rect x={b.x - 2} y={baseY - b.height * 0.22} width={b.width + 4} height={9} fill={isDark ? "#1a2a4a" : "#c04820"} />
      )}
    </>
  );
}

export default function BuildingLayer({ translateX, layer, isDark }: BuildingLayerProps) {
  const buildings = useMemo(() => generateBuildings(layer), [layer]);

  const groundY      = layer === "far" ? 220 : 175;
  const bottomOffset = layer === "far" ? "38%" : "30%";

  return (
    <div
      className="absolute left-0 z-10"
      style={{
        bottom: bottomOffset,
        width: SCENE_WIDTH + 500,
        transform: `translateX(${translateX}px)`,
        willChange: "transform",
      }}
    >
      <svg
        width={SCENE_WIDTH + 500}
        height={groundY + 10}
        style={{ display: "block", imageRendering: "pixelated" }}
        shapeRendering="crispEdges"
      >
        {buildings.map((b) => (
          <Building key={b.x} b={b} baseY={groundY} isDark={isDark} layer={layer} />
        ))}
      </svg>
    </div>
  );
}
