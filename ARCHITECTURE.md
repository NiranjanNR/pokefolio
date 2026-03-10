# Pokemon Portfolio — Architecture

## Overview
A Next.js 16 + TypeScript portfolio with a Pokemon Emerald-style horizontal scrolling pixel city.
Vertical scroll → horizontal scene pan. Character cycles, Torchic runs alongside, checkpoints reveal info panels.

## Scroll Mechanism
```
Page height = SCENE_WIDTH (8000px)
Sticky container = 100vh, overflow hidden
scrollProgress = scrollY / (pageHeight - vh)  [0→1]
translateX = -scrollProgress * (SCENE_WIDTH - screenWidth)  [0 → -6560px on 1440w screen]
characterWorldX = -translateX + CHARACTER_SCREEN_X  (tracks character world position)
```

## File Index
```
src/
  app/
    globals.css        — CSS reset, Press Start 2P import, animations, pixel styles
    layout.tsx         — Root layout, font, metadata
    page.tsx           — Sticky scroll container + HUD overlay (day/night, music)

  data/
    timeline.ts        — Checkpoint[], SCENE_WIDTH, CHARACTER_SCREEN_X, SKILLS

  hooks/
    useScrollProgress.ts — Returns {progress:0-1, scrollY}
    useDayNight.ts       — Returns {isDark, toggle}

  components/
    Scene/
      CityScene.tsx      — Orchestrator: computes translateX, finds active checkpoint, renders all layers
      SkyLayer.tsx       — Sky gradient + clouds (day) + stars/moon (night) with cloud parallax
      BuildingLayer.tsx  — Deterministic pixel buildings, two layers (far 0.35x / near 0.65x parallax)
      GroundLayer.tsx    — Road, grass, trees, flowers, lamp posts, fence (full speed)
      Cyclist.tsx        — 2-frame pixel art SVG cyclist, CSS frame toggle animation
      Torchic.tsx        — 2-frame pixel art SVG Torchic, hop animation

    Checkpoints/
      CheckpointMarker.tsx — World-positioned sign post (type-colored, glows when active)
      CheckpointPanel.tsx  — Info popup card (right side), Pokemon dialog box style

    UI/
      DayNightToggle.tsx — Pixel button, toggles isDark
      MusicPlayer.tsx    — Web Audio API chiptune: square wave melody + triangle bass, loops
      ScrollHint.tsx     — "SCROLL ↓" hint, disappears after first scroll
```

## Parallax Layers (back→front)
| Layer         | Speed  | Z   |
|---------------|--------|-----|
| Sky           | static | 0   |
| Far buildings | 0.35x  | 10  |
| Near buildings| 0.65x  | 15  |
| Ground/road   | 1.0x   | 20  |
| CP markers    | 1.0x   | 25  |
| Torchic       | fixed  | 30  |
| Cyclist       | fixed  | 30  |
| CP Panel      | fixed  | 50  |
| HUD           | fixed  | 50  |

## Checkpoint Detection
```
active = checkpoints.find(cp => |cp.worldX - characterWorldX| < 280)
```
Active checkpoint triggers CheckpointPanel and glowing marker.

## Day/Night
State held in `useDayNight` hook in page.tsx, passed down as `isDark` prop.
All components have conditional colors. Sky transitions with CSS `transition: background 1.5s`.

## Adding Content
- Edit `src/data/timeline.ts` to add/modify checkpoints
- `worldX` range: 400–7600 (for 8000px scene, 1440px screen)
- Types: education | project | job | personal | achievement
- Images: place in `public/images/`, reference as `/images/filename.jpg`

## Chiptune Music
Web Audio API in `MusicPlayer.tsx`. Square wave melody + triangle bass.
Loops automatically. No external audio files needed.
