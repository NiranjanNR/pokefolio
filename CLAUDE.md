# CLAUDE.md — Pokemon Portfolio Context
# READ THIS FIRST. Every agent session starts here.

## What Is This
A Next.js 16 + TypeScript personal portfolio styled as a Pokemon Emerald pixel city.
Vertical scroll drives a horizontal parallax scene — character walks through a city,
hitting checkpoints that pop open info panels with career milestones.

## Stack
- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (PostCSS plugin)
- **Framer Motion** — animations
- **Howler** — audio fallback (Web Audio API used directly in MusicPlayer)
- **Press Start 2P** — pixel font via Google Fonts

## Key Commands
```bash
npm run dev      # Dev server on :3000
npm run build    # Production build
npm run lint     # ESLint
```

## File Index
```
src/
  app/
    globals.css          — CSS reset, Press Start 2P import, animations, pixel styles
    layout.tsx           — Root layout, font, metadata
    page.tsx             — Sticky scroll container + HUD (day/night toggle, music, name)

  data/
    timeline.ts          — Checkpoint[], SCENE_WIDTH, CHARACTER_SCREEN_X, SKILLS

  hooks/
    useScrollProgress.ts — Returns { progress: 0–1, scrollY }
    useDayNight.ts       — Returns { isDark, toggle }

  components/
    Scene/
      CityScene.tsx      — Orchestrator: translateX, active checkpoint, all layers
      SkyLayer.tsx       — Sky gradient + clouds (day) or stars/moon (night)
      BuildingLayer.tsx  — Deterministic pixel buildings, far (0.35x) + near (0.65x) parallax
      GroundLayer.tsx    — Road, grass, trees, flowers, lamp posts, fence
      Cyclist.tsx        — 2-frame pixel art SVG cyclist with CSS frame-toggle animation
      Torchic.tsx        — 2-frame pixel art SVG Torchic with hop animation

    Checkpoints/
      CheckpointMarker.tsx — World-positioned sign post, glows when active
      CheckpointPanel.tsx  — Info popup card (right side), Pokemon dialog box style

    UI/
      DayNightToggle.tsx — Pixel button, toggles isDark
      MusicPlayer.tsx    — Web Audio API chiptune: square wave melody + triangle bass, loops
      ScrollHint.tsx     — "SCROLL ↓" hint, fades after first scroll
```

## Scroll Mechanics
```
Page height  = SCENE_WIDTH (7200px)       ← sets total scroll range
progress     = scrollY / (pageHeight - vh)  [0 → 1]
translateX   = -progress * (SCENE_WIDTH - screenWidth)
characterWorldX = -translateX + CHARACTER_SCREEN_X (220px from left)
```

## Parallax Layers (back → front)
| Layer          | Speed  | z-index |
|----------------|--------|---------|
| Sky            | static | 0       |
| Far buildings  | 0.35x  | 10      |
| Near buildings | 0.65x  | 15      |
| Ground / road  | 1.0x   | 20      |
| Checkpoint markers | 1.0x | 25   |
| Torchic / Cyclist | fixed | 30   |
| Checkpoint panel  | fixed | 50   |
| HUD               | fixed | 50   |

## Checkpoint Detection
```ts
active = checkpoints.find(cp => Math.abs(cp.worldX - characterWorldX) < 280)
```

## Adding / Editing Content
- **All content lives in** `src/data/timeline.ts` — edit only this file for content changes
- `worldX` safe range: **400 – 6800** (scene is 7200px wide, screen ~1440px)
- Checkpoint types: `education | project | job | personal | achievement`
- Images: drop in `public/images/`, reference as `/images/filename.jpg`
- Skills panel: update the `SKILLS` object at the bottom of `timeline.ts`

## Design Rules (Non-Negotiable)
1. **Pixel aesthetic**: all UI uses `Press Start 2P` font; no smooth/rounded modern UI
2. **No external audio files**: chiptune generated entirely via Web Audio API in `MusicPlayer.tsx`
3. **Deterministic buildings**: `BuildingLayer` uses a seeded pattern — no `Math.random()` on render
4. **Day/Night is prop-drilled**: `isDark` flows from `page.tsx` → `CityScene` → all children; no global state
5. **Single data source**: all timeline content comes from `src/data/timeline.ts` only

## Agent Modes

### ENGINEER MODE
Trigger: "add", "build", "implement", "create"
- Read `ARCHITECTURE.md` → relevant component files first
- Check design rules above before touching visual components
- Content changes → `src/data/timeline.ts` only

### DEBUG MODE
Trigger: "bug", "broken", "fix", "not working"
- For scroll issues: check `useScrollProgress.ts` + `CityScene.tsx`
- For visual glitches: check the layer z-index table above
- For checkpoint not triggering: check `worldX` value vs detection threshold (280px)

### EXPLORE MODE
Trigger: "how does X work", "explain", "understand"
- Read files, do not modify anything
- Reference exact file paths and line numbers in your answer
