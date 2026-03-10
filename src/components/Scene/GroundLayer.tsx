"use client";
import { type ReactElement } from "react";
import { SCENE_WIDTH } from "@/data/timeline";

interface GroundLayerProps {
  translateX: number;
  isDark: boolean;
}

// Pixel tree component
function PixelTree({ x, y, isDark }: { x: number; y: number; isDark: boolean }) {
  const leafColor = isDark ? "#1a4a28" : "#3a8c50";
  const leafHighlight = isDark ? "#1e5a30" : "#4aac60";
  const trunkColor = isDark ? "#3a2010" : "#6b3a18";

  return (
    <>
      {/* Trunk */}
      <rect x={x + 8} y={y - 24} width={8} height={24} fill={trunkColor} />
      {/* Bottom leaf layer */}
      <rect x={x - 2} y={y - 44} width={28} height={14} fill={leafColor} />
      <rect x={x + 1} y={y - 46} width={22} height={4} fill={leafColor} />
      {/* Mid leaf layer */}
      <rect x={x + 2} y={y - 56} width={20} height={14} fill={leafColor} />
      <rect x={x + 4} y={y - 58} width={16} height={4} fill={leafColor} />
      {/* Top leaf */}
      <rect x={x + 5} y={y - 66} width={14} height={12} fill={leafHighlight} />
      <rect x={x + 7} y={y - 68} width={10} height={4} fill={leafHighlight} />
      {/* Top tip */}
      <rect x={x + 9} y={y - 72} width={6} height={6} fill={leafHighlight} />
    </>
  );
}

// Pixel flower
function PixelFlower({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <>
      <rect x={x + 3} y={y - 8} width={2} height={8} fill="#4a8a30" />
      <rect x={x} y={y - 12} width={8} height={6} fill={color} />
      <rect x={x + 2} y={y - 14} width={4} height={2} fill={color} />
      <rect x={x + 2} y={y - 10} width={4} height={4} fill="#ffe066" />
    </>
  );
}

// Pixel fence post
function FencePost({ x, y, isDark }: { x: number; y: number; isDark: boolean }) {
  const c = isDark ? "#c8b898" : "#e8d8b0";
  return <rect x={x} y={y - 20} width={6} height={20} fill={c} />;
}

// Pixel lamp post
function LampPost({ x, y, isDark }: { x: number; y: number; isDark: boolean }) {
  const postColor = isDark ? "#4a5a6a" : "#6a7a8a";
  const lightColor = isDark ? "#ffee88" : "#e0d080";
  const glowStyle = isDark
    ? { filter: "drop-shadow(0 0 6px rgba(255,240,100,0.8))" }
    : {};

  return (
    <g style={glowStyle}>
      <rect x={x + 4} y={y - 60} width={4} height={60} fill={postColor} />
      <rect x={x} y={y - 64} width={12} height={6} fill={postColor} />
      <rect x={x + 1} y={y - 72} width={10} height={10} fill={lightColor} />
      {isDark && (
        <rect x={x - 4} y={y - 80} width={18} height={18} fill="rgba(255,240,100,0.15)" />
      )}
    </g>
  );
}

// Road tile
function RoadTile({ x, y, w, h, isDark }: { x: number; y: number; w: number; h: number; isDark: boolean }) {
  const roadColor = isDark ? "#2a2a35" : "#a0a0b0";
  const lineColor = isDark ? "#4a4a55" : "#c0c0d0";
  const markingColor = isDark ? "#555560" : "#d8d8e0";

  const lines: ReactElement[] = [];
  for (let lx = x + 40; lx < x + w; lx += 80) {
    lines.push(
      <rect key={lx} x={lx} y={y + Math.floor(h * 0.45)} width={40} height={4} fill={markingColor} />
    );
  }

  return (
    <>
      {/* Main road */}
      <rect x={x} y={y} width={w} height={h} fill={roadColor} />
      {/* Top edge line */}
      <rect x={x} y={y} width={w} height={3} fill={lineColor} />
      {/* Bottom edge line */}
      <rect x={x} y={y + h - 3} width={w} height={3} fill={lineColor} />
      {/* Center dashes */}
      {lines}
    </>
  );
}

// Decorative elements placed along the path
const DECORATIONS = (() => {
  const items: Array<{ type: string; x: number; color?: string }> = [];
  // Trees
  const treePositions = [150, 550, 920, 1280, 1660, 2050, 2380, 2750, 3100, 3480, 3820, 4150, 4520, 4880, 5220, 5580, 5920, 6280, 6650, 7020, 7380, 7700];
  treePositions.forEach((x) => items.push({ type: "tree", x }));

  // Flowers
  const flowerColors = ["#ff6b9d", "#ff9944", "#a855f7", "#3b82f6", "#22c55e"];
  [220, 380, 710, 1050, 1400, 1850, 2200, 2620, 2950, 3300, 3640, 3990, 4340, 4700, 5050, 5400, 5760, 6110, 6460, 6820, 7180].forEach((x, i) =>
    items.push({ type: "flower", x, color: flowerColors[i % flowerColors.length] })
  );

  // Lamp posts
  [450, 900, 1350, 1800, 2250, 2700, 3150, 3600, 4050, 4500, 4950, 5400, 5850, 6300, 6750, 7200, 7600].forEach((x) =>
    items.push({ type: "lamp", x })
  );

  // Fence sections
  for (let x = 800; x < SCENE_WIDTH; x += 800) {
    for (let fx = x; fx < x + 140; fx += 20) {
      items.push({ type: "fence", x: fx });
    }
  }

  return items;
})();

export default function GroundLayer({ translateX, isDark }: GroundLayerProps) {
  const totalW = SCENE_WIDTH + 500;
  const groundHeight = 300;
  // heights within the SVG
  const grassY = 60;
  const grassH = 240;
  const roadY = 140;
  const roadH = 80;
  const sidewalkY = 120;
  const sidewalkH = 22;

  const grassColor = isDark ? "#1e3d24" : "#5aab4a";
  const grassStripe = isDark ? "#1a3520" : "#52a042";
  const sidewalkColor = isDark ? "#383848" : "#c8b898";

  return (
    <div
      className="absolute left-0 z-20"
      style={{
        bottom: 0,
        width: totalW,
        height: `${groundHeight}px`,
        transform: `translateX(${translateX}px)`,
        willChange: "transform",
      }}
    >
      <svg
        width={totalW}
        height={groundHeight}
        style={{ display: "block", imageRendering: "pixelated" }}
        shapeRendering="crispEdges"
      >
        {/* Grass background */}
        <rect x={0} y={grassY} width={totalW} height={grassH} fill={grassColor} />

        {/* Grass texture stripes */}
        {Array.from({ length: Math.ceil(totalW / 32) }, (_, i) => (
          <rect
            key={i}
            x={i * 32}
            y={grassY}
            width={16}
            height={grassH}
            fill={grassStripe}
            opacity={0.4}
          />
        ))}

        {/* Sidewalk strip */}
        <rect x={0} y={sidewalkY} width={totalW} height={sidewalkH} fill={sidewalkColor} />

        {/* Road */}
        <RoadTile x={0} y={roadY} w={totalW} h={roadH} isDark={isDark} />

        {/* Bottom grass strip */}
        <rect x={0} y={roadY + roadH} width={totalW} height={groundHeight - roadY - roadH} fill={grassColor} />

        {/* Decorations */}
        {DECORATIONS.map((d, i) => {
          if (d.type === "tree")
            return <PixelTree key={`t-${i}`} x={d.x} y={sidewalkY} isDark={isDark} />;
          if (d.type === "flower")
            return <PixelFlower key={`f-${i}`} x={d.x} y={sidewalkY + 2} color={d.color!} />;
          if (d.type === "lamp")
            return <LampPost key={`l-${i}`} x={d.x} y={sidewalkY} isDark={isDark} />;
          if (d.type === "fence")
            return <FencePost key={`fp-${i}`} x={d.x} y={sidewalkY + 22} isDark={isDark} />;
          return null;
        })}
      </svg>
    </div>
  );
}
