"use client";
import { useState, type ReactElement } from "react";

type Palette = Record<string, string | null>;

function SpriteGrid({ grid, palette, scale }: { grid: string[][]; palette: Palette; scale: number }) {
  const cols = grid[0].length;
  const rows = grid.length;
  const rects: ReactElement[] = [];
  grid.forEach((row, y) => {
    row.forEach((key, x) => {
      const fill = palette[key];
      if (fill) rects.push(<rect key={`${x}-${y}`} x={x*scale} y={y*scale} width={scale} height={scale} fill={fill} />);
    });
  });
  return (
    <svg width={cols*scale} height={rows*scale} viewBox={`0 0 ${cols*scale} ${rows*scale}`}
      style={{ imageRendering: "pixelated" }} shapeRendering="crispEdges">
      {rects}
    </svg>
  );
}

// ── TORCHIC — 14×16, scale 5 ──────────────────────────────────────────────────
const TC: Palette = {
  O: "#FF6B2B", o: "#E05010", D: "#CC4400",
  Y: "#FFD700", y: "#D4A000",
  B: "#1a1a1a", W: "#ffffff",
  R: "#FF3300", r: "#CC1100",
  _: null,
};
const TF0 = [
  ["_","_","_","_","R","r","R","_","_","_","_","_","_","_"],
  ["_","_","_","R","O","R","r","R","_","_","_","_","_","_"],
  ["_","_","_","R","R","O","R","R","_","_","_","_","_","_"],
  ["_","_","O","O","O","O","O","O","O","_","_","_","_","_"],
  ["_","O","O","W","W","B","O","O","O","o","_","_","_","_"],
  ["_","O","O","W","O","Y","y","O","O","o","_","_","_","_"],
  ["_","O","O","O","O","O","O","O","o","o","_","_","_","_"],
  ["_","_","O","O","O","O","O","O","o","_","_","_","_","_"],
  ["D","O","O","O","O","O","O","O","O","D","_","_","_","_"],
  ["D","D","O","O","O","O","O","O","D","_","_","_","_","_"],
  ["_","_","O","O","O","O","O","o","_","_","_","_","_","_"],
  ["_","_","_","O","O","O","o","_","_","_","_","_","_","_"],
  ["_","_","Y","Y","Y","_","Y","Y","Y","_","_","_","_","_"],
  ["_","Y","y","Y","_","_","_","Y","y","Y","_","_","_","_"],
  ["_","y","y","_","_","_","_","_","y","y","_","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_","_","_"],
];
const TF1 = [
  ["_","_","_","_","_","_","_","_","_","_","_","_","_","_"],
  ["_","_","_","_","R","r","R","_","_","_","_","_","_","_"],
  ["_","_","_","R","O","R","r","R","_","_","_","_","_","_"],
  ["_","_","_","R","R","O","R","R","_","_","_","_","_","_"],
  ["_","_","O","O","O","O","O","O","O","_","_","_","_","_"],
  ["_","O","O","W","W","B","O","O","O","o","_","_","_","_"],
  ["_","O","O","W","O","Y","y","O","O","o","_","_","_","_"],
  ["_","O","O","O","O","O","O","O","o","o","_","_","_","_"],
  ["_","_","O","O","O","O","O","O","o","_","_","_","_","_"],
  ["D","O","O","O","O","O","O","O","O","D","_","_","_","_"],
  ["D","D","O","O","O","O","O","O","D","_","_","_","_","_"],
  ["_","_","O","O","O","O","O","o","_","_","_","_","_","_"],
  ["_","_","_","_","Y","_","_","Y","_","_","_","_","_","_"],
  ["_","_","_","Y","y","_","_","y","Y","_","_","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_","_","_"],
];

// ── COMBUSKEN — 12×18, scale 5 ────────────────────────────────────────────────
const CB: Palette = {
  O: "#F0A020", o: "#C07010", D: "#803808",
  W: "#FFFDE0", w: "#E8D8A0",
  B: "#1a1a1a", G: "#40A030",
  R: "#FF4400", Y: "#FFD700", y: "#C09800",
  L: "#C07020", _: null,
};
const CF0 = [
  ["_","_","_","R","R","R","_","_","_","_","_","_"],
  ["_","_","R","O","o","R","R","_","_","_","_","_"],
  ["_","_","O","W","W","O","O","_","_","_","_","_"],
  ["_","O","O","W","B","G","O","O","_","_","_","_"],
  ["_","O","W","W","W","W","W","O","_","_","_","_"],
  ["_","O","W","w","W","W","W","O","_","_","_","_"],
  ["_","_","O","O","W","W","O","o","_","_","_","_"],
  ["_","O","o","O","O","O","O","o","O","_","_","_"],
  ["_","O","O","O","O","O","O","O","O","_","_","_"],
  ["_","O","O","o","O","O","o","O","O","_","_","_"],
  ["_","_","O","O","O","O","O","O","_","_","_","_"],
  ["_","_","_","L","L","L","L","_","_","_","_","_"],
  ["_","_","L","L","_","_","L","L","_","_","_","_"],
  ["_","_","Y","L","_","_","L","Y","_","_","_","_"],
  ["_","Y","y","Y","_","_","Y","y","Y","_","_","_"],
  ["_","y","_","_","_","_","_","_","y","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_"],
];
const CF1 = [
  ["_","_","_","_","R","R","R","_","_","_","_","_"],
  ["_","_","_","R","O","o","R","R","_","_","_","_"],
  ["_","_","_","O","W","W","O","O","_","_","_","_"],
  ["_","_","O","O","W","B","G","O","O","_","_","_"],
  ["_","_","O","W","W","W","W","W","O","_","_","_"],
  ["_","_","O","W","w","W","W","W","O","_","_","_"],
  ["_","_","_","O","O","W","W","O","o","_","_","_"],
  ["_","_","O","o","O","O","O","O","o","O","_","_"],
  ["_","_","O","O","O","O","O","O","O","O","_","_"],
  ["_","_","O","O","o","O","O","o","O","O","_","_"],
  ["_","_","_","O","O","O","O","O","O","_","_","_"],
  ["_","_","_","_","L","L","L","L","_","_","_","_"],
  ["_","_","_","L","_","L","L","_","L","_","_","_"],
  ["_","_","Y","y","L","_","_","L","y","Y","_","_"],
  ["_","Y","y","_","_","_","_","_","_","y","Y","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_"],
];

// ── BLAZIKEN — 14×22, scale 5 ─────────────────────────────────────────────────
const BZ: Palette = {
  A: "#C83010", a: "#982008", // brown-red body
  W: "#F8F0E8", w: "#D8C8B8", // cream white
  Y: "#F8C820", y: "#C89808", // yellow legs
  B: "#1a1a1a", E: "#4080E0", // black outline, blue eye
  R: "#E03000", // red face marking
  G: "#707080", // gray claws
  _: null,
};
const BF0 = [
  ["_","_","_","_","R","R","R","R","_","_","_","_","_","_"],
  ["_","_","_","R","A","a","R","R","R","_","_","_","_","_"],
  ["_","_","_","A","W","W","A","A","_","_","_","_","_","_"],
  ["_","_","A","W","B","E","W","A","A","_","_","_","_","_"],
  ["_","_","A","W","W","W","W","A","_","_","_","_","_","_"],
  ["_","A","A","A","A","A","A","A","A","_","_","_","_","_"],
  ["W","W","A","A","A","A","A","A","W","W","_","_","_","_"],
  ["W","W","w","A","A","A","A","w","W","W","_","_","_","_"],
  ["W","W","w","w","A","A","w","w","W","W","_","_","_","_"],
  ["G","W","w","w","A","A","w","w","W","G","_","_","_","_"],
  ["G","G","W","W","A","A","W","W","G","G","_","_","_","_"],
  ["_","G","G","A","A","A","A","G","G","_","_","_","_","_"],
  ["_","_","A","A","A","A","A","A","_","_","_","_","_","_"],
  ["_","_","Y","Y","A","A","Y","Y","_","_","_","_","_","_"],
  ["_","Y","Y","y","_","_","y","Y","Y","_","_","_","_","_"],
  ["Y","Y","y","_","_","_","_","y","Y","Y","_","_","_","_"],
  ["Y","y","_","_","_","_","_","_","y","Y","_","_","_","_"],
  ["Y","Y","Y","_","_","_","_","Y","Y","Y","_","_","_","_"],
  ["y","Y","y","Y","_","_","Y","y","Y","y","_","_","_","_"],
  ["_","G","G","_","_","_","_","G","G","_","_","_","_","_"],
  ["_","_","G","_","_","_","_","_","G","_","_","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_","_","_"],
];
const BF1 = [
  ["_","_","_","_","_","R","R","R","R","_","_","_","_","_"],
  ["_","_","_","_","R","A","a","R","R","R","_","_","_","_"],
  ["_","_","_","_","A","W","W","A","A","_","_","_","_","_"],
  ["_","_","_","A","W","B","E","W","A","A","_","_","_","_"],
  ["_","_","_","A","W","W","W","W","A","_","_","_","_","_"],
  ["_","_","A","A","A","A","A","A","A","A","_","_","_","_"],
  ["_","W","W","A","A","A","A","A","A","W","W","_","_","_"],
  ["_","W","W","w","A","A","A","A","w","W","W","_","_","_"],
  ["_","W","W","w","w","A","A","w","w","W","W","_","_","_"],
  ["_","G","W","w","w","A","A","w","w","W","G","_","_","_"],
  ["_","G","G","W","W","A","A","W","W","G","G","_","_","_"],
  ["_","_","G","G","A","A","A","A","G","G","_","_","_","_"],
  ["_","_","_","A","A","A","A","A","A","_","_","_","_","_"],
  ["_","_","_","Y","Y","A","A","Y","Y","_","_","_","_","_"],
  ["_","_","Y","Y","y","_","_","y","Y","Y","_","_","_","_"],
  ["_","Y","Y","y","_","_","_","_","y","Y","Y","_","_","_"],
  ["_","Y","y","_","_","_","_","_","_","y","Y","_","_","_"],
  ["_","Y","Y","Y","_","_","_","_","Y","Y","Y","_","_","_"],
  ["_","y","Y","y","Y","_","_","Y","y","Y","y","_","_","_"],
  ["_","_","G","G","_","_","_","_","G","G","_","_","_","_"],
  ["_","_","_","G","_","_","_","_","_","G","_","_","_","_"],
  ["_","_","_","_","_","_","_","_","_","_","_","_","_","_"],
];

type Evo = 0 | 1 | 2;
const EVO_NAMES  = ["TORCHIC",  "COMBUSKEN",           "BLAZIKEN"];
const EVO_LEVELS = ["Lv 1–15",  "Lv 16 · Fire/Fight",  "Lv 36 · Fire/Fight"];
const EVO_ACCENT = ["#cc6600",  "#d97706",             "#c0290a"];

const EVO_DATA = [
  { frames: [TF0, TF1], pal: TC, cols: 14, rows: 16 },
  { frames: [CF0, CF1], pal: CB, cols: 12, rows: 18 },
  { frames: [BF0, BF1], pal: BZ, cols: 14, rows: 22 },
];

export default function Torchic({ screenX }: { screenX: number }) {
  const [hovered,  setHovered]  = useState(false);
  const [evo,      setEvo]      = useState<Evo>(0);
  const [evolving, setEvolving] = useState(false);

  const evolve = (target: Evo) => {
    if (evolving) return;
    setEvolving(true);
    setTimeout(() => { setEvo(target); setEvolving(false); }, 900);
  };

  const scale = 5;
  const { frames, pal, cols, rows } = EVO_DATA[evo];
  const dur = evo === 0 ? "0.32s" : evo === 1 ? "0.42s" : "0.5s";
  const anim = evo === 0 ? "torchic-run" : evo === 1 ? "combusken-run" : "blaziken-run";

  return (
    <div
      className="absolute z-30 pixelated"
      style={{ left: screenX, bottom: "14%", animation: `${anim} ${dur} ease-in-out infinite`, cursor: "pointer" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {evolving && (
        <div style={{ position:"absolute", inset:-8, background:"rgba(255,255,255,0.97)", zIndex:10, animation:"evolution-flash 0.45s steps(2) infinite" }} />
      )}

      <div className="relative" style={{ width: cols*scale, height: rows*scale }}>
        <div style={{ position:"absolute", top:0, left:0, animation:`frameToggle0 ${dur} steps(1) infinite` }}>
          <SpriteGrid grid={frames[0]} palette={pal} scale={scale} />
        </div>
        <div style={{ position:"absolute", top:0, left:0, opacity:0, animation:`frameToggle1 ${dur} steps(1) infinite` }}>
          <SpriteGrid grid={frames[1]} palette={pal} scale={scale} />
        </div>
      </div>

      {hovered && !evolving && (
        <div style={{
          position:"absolute", bottom:"110%", left:"50%", transform:"translateX(-50%)",
          background:"#0e1420", border:`2px solid ${EVO_ACCENT[evo]}`,
          boxShadow:`3px 3px 0 #000, 0 0 12px ${EVO_ACCENT[evo]}55`,
          padding:"7px 12px", fontFamily:"'Press Start 2P', monospace", fontSize:6,
          color:"#fff", whiteSpace:"nowrap", zIndex:40,
          display:"flex", flexDirection:"column", alignItems:"center", gap:5,
        }}>
          <div style={{ color:EVO_ACCENT[evo], fontSize:8, marginBottom:1 }}>{EVO_NAMES[evo]}</div>
          <div style={{ color:"#aaa", marginBottom:3 }}>{EVO_LEVELS[evo]}</div>
          <div style={{ display:"flex", gap:6 }}>
            {evo > 0 && (
              <button onClick={() => evolve((evo-1) as Evo)} style={{
                background:"#222", border:`2px solid ${EVO_ACCENT[evo-1]}`, color:"#fff",
                fontSize:6, padding:"3px 8px", cursor:"pointer", fontFamily:"'Press Start 2P', monospace",
              }}>◀ {EVO_NAMES[evo-1]}</button>
            )}
            {evo < 2 && (
              <button onClick={() => evolve((evo+1) as Evo)} style={{
                background:EVO_ACCENT[evo], border:"2px solid #000", color:"#fff",
                fontSize:6, padding:"3px 8px", cursor:"pointer", fontFamily:"'Press Start 2P', monospace",
                boxShadow:"2px 2px 0 #000",
              }}>{EVO_NAMES[evo+1]} ▶</button>
            )}
          </div>
          <div style={{ position:"absolute", bottom:-7, left:"50%", transform:"translateX(-50%)",
            width:0, height:0, borderLeft:"5px solid transparent", borderRight:"5px solid transparent",
            borderTop:`7px solid ${EVO_ACCENT[evo]}`,
          }} />
        </div>
      )}
    </div>
  );
}
