"use client";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useDayNight } from "@/hooks/useDayNight";
import CityScene from "@/components/Scene/CityScene";
import DayNightToggle from "@/components/UI/DayNightToggle";
import MusicPlayer from "@/components/UI/MusicPlayer";
import ScrollHint from "@/components/UI/ScrollHint";
import { SCENE_WIDTH } from "@/data/timeline";

// The page height determines scroll range.
// 1px of scroll = 1px of scene movement for a natural feel.
const PAGE_HEIGHT = SCENE_WIDTH;

export default function Home() {
  const { progress, scrollY } = useScrollProgress();
  const { isDark, toggle } = useDayNight();

  return (
    <main>
      {/* Scroll container — sets the total scroll height */}
      <div style={{ height: PAGE_HEIGHT }}>
        {/* Sticky scene viewport — fills the screen, scrolls the world inside */}
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            overflow: "hidden",
          }}
        >
          {/* Main pixel city scene */}
          <CityScene scrollProgress={progress} isDark={isDark} />

          {/* ── HUD: top-left controls ── */}
          <div
            className="absolute z-50 flex flex-col gap-2"
            style={{ top: 12, left: 12 }}
          >
            <DayNightToggle isDark={isDark} onToggle={toggle} />
            <MusicPlayer />
          </div>

          {/* ── HUD: top-right info ── */}
          <div
            className="absolute z-50"
            style={{
              top: 12,
              right: 12,
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 7,
              color: isDark ? "#80a8c8" : "#3a5a3a",
              textShadow: isDark ? "1px 1px 0 #000" : "1px 1px 0 rgba(255,255,255,0.5)",
              textAlign: "right",
              lineHeight: 2,
              pointerEvents: "none",
            }}
          >
            <div>NR NIRANJAN</div>
            <div style={{ opacity: 0.7 }}>AI ENGINEER</div>
          </div>

          {/* ── HUD: bottom-right subtitle ── */}
          <div
            className="absolute z-50"
            style={{
              bottom: 12,
              right: 14,
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 10,
              color: isDark ? "#4a6a8a" : "#8a7850",
              textShadow: isDark ? "1px 1px 0 #000" : "1px 1px 0 rgba(255,255,255,0.5)",
              textAlign: "right",
              lineHeight: 2,
              pointerEvents: "none",
              maxWidth: 320,
            }}
          >
            a pokemon credits themed journey through my portfolio..
          </div>

          {/* Scroll hint */}
          <ScrollHint progress={progress} isDark={isDark} />
        </div>
      </div>
    </main>
  );
}
