"use client";
import { useState, useRef, useCallback, useEffect } from "react";

type Note = [number, number, number]; // [freq Hz, dur s, gap s]

// ── Ambient pentatonic melody — one octave lower than before (G3/A3/C4 range) ──
// Slow, airy, peaceful — like a calm village at dusk
const MELODY: Note[] = [
  [196.0,  1.2,  0.25],  // G3
  [220.0,  1.0,  0.20],  // A3
  [261.63, 1.4,  0.30],  // C4
  [246.94, 0.9,  0.20],  // B3
  [220.0,  1.1,  0.22],  // A3
  [196.0,  2.0,  0.40],  // G3 — hold
  [174.61, 1.0,  0.20],  // F3
  [196.0,  1.0,  0.20],  // G3
  [220.0,  1.4,  0.28],  // A3
  [196.0,  1.0,  0.20],  // G3
  [174.61, 1.0,  0.20],  // F3
  [164.81, 2.0,  0.40],  // E3 — hold
  [146.83, 1.0,  0.20],  // D3
  [164.81, 1.0,  0.20],  // E3
  [196.0,  1.2,  0.24],  // G3
  [220.0,  1.0,  0.20],  // A3
  [261.63, 1.0,  0.20],  // C4
  [220.0,  1.1,  0.22],  // A3
  [196.0,  1.0,  0.20],  // G3
  [174.61, 1.0,  0.20],  // F3
  [164.81, 1.0,  0.20],  // E3
  [146.83, 1.0,  0.20],  // D3
  [130.81, 3.5,  0.6 ],  // C3 — long resolve
];

// ── Warm pad chords — very slow, sustained ──
const PADS: Note[] = [
  [65.41,  4.0, 0.0],   // C2
  [82.41,  4.0, 0.0],   // E2
  [98.0,   4.0, 0.0],   // G2
  [65.41,  4.0, 0.0],   // C2
  [73.42,  4.0, 0.0],   // D2
  [82.41,  4.0, 0.0],   // E2
  [98.0,   4.0, 0.0],   // G2
  [55.0,   4.0, 0.0],   // A1
  [65.41,  4.0, 0.0],   // C2
  [82.41,  4.0, 0.0],   // E2
  [87.31,  4.0, 0.0],   // F2
  [98.0,   4.0, 0.0],   // G2
  [65.41,  5.0, 0.0],   // C2 — resolve
];

// Build a synthetic reverb impulse response
function buildReverb(ctx: AudioContext): ConvolverNode {
  const convolver = ctx.createConvolver();
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * 2.2);
  const impulse = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      // Exponentially decaying white noise
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.2);
    }
  }
  convolver.buffer = impulse;
  return convolver;
}

export default function MusicPlayer() {
  const [isPlaying,  setIsPlaying]  = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const ctxRef        = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const reverbRef     = useRef<ConvolverNode | null>(null);
  const filterRef     = useRef<BiquadFilterNode | null>(null);
  const playingRef    = useRef(false);
  const loopRef       = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Audio graph ──────────────────────────────────────────────────────────────
  // osc → noteGain → filter → [dry→master] + [reverb→wetGain→master] → destination
  const getGraph = useCallback(() => {
    if (!ctxRef.current || ctxRef.current.state === "closed") {
      const ctx = new AudioContext();
      ctxRef.current = ctx;
      masterGainRef.current = null;
      reverbRef.current     = null;
      filterRef.current     = null;
    }
    const ctx = ctxRef.current!;

    if (!masterGainRef.current) {
      const master = ctx.createGain();
      master.gain.value = 1;

      // Low-pass filter — removes harsh high-freq content
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1100;
      filter.Q.value = 0.4;
      filterRef.current = filter;

      // Reverb
      const reverb  = buildReverb(ctx);
      reverbRef.current = reverb;

      // Dry/wet mix: 40% dry, 60% reverb
      const dryGain = ctx.createGain();
      dryGain.gain.value = 0.4;
      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.6;

      filter.connect(dryGain);
      filter.connect(reverb);
      reverb.connect(wetGain);
      dryGain.connect(master);
      wetGain.connect(master);
      master.connect(ctx.destination);
      masterGainRef.current = master;
    }

    return { ctx, filter: filterRef.current!, master: masterGainRef.current! };
  }, []);

  const scheduleNotes = useCallback(
    (notes: Note[], startTime: number, type: OscillatorType, gainLevel: number): number => {
      const { ctx, filter } = getGraph();
      let t = startTime;
      notes.forEach(([freq, dur, gap]) => {
        const osc  = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.value = freq;

        // Very soft, slow attack — pure soothing feel
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(gainLevel, t + dur * 0.3);
        gain.gain.setValueAtTime(gainLevel,   t + dur * 0.65);
        gain.gain.linearRampToValueAtTime(0.0001, t + dur);

        osc.connect(gain);
        gain.connect(filter);

        osc.start(t);
        osc.stop(t + dur + 0.05);
        t += dur + gap;
      });
      return t;
    },
    [getGraph]
  );

  const playLoop = useCallback(() => {
    if (!playingRef.current) return;
    const { ctx } = getGraph();
    const now = ctx.currentTime + 0.1;

    const melodyEnd = scheduleNotes(MELODY, now, "sine",     0.14);
    scheduleNotes(PADS,   now, "sine",     0.055);
    scheduleNotes(PADS,   now, "triangle", 0.03);

    const loopMs = (melodyEnd - now) * 1000 - 300;
    loopRef.current = setTimeout(playLoop, Math.max(loopMs, 800));
  }, [getGraph, scheduleNotes]);

  const start = useCallback(() => {
    const { ctx, master } = getGraph();
    if (ctx.state === "suspended") ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(1, ctx.currentTime);
    playingRef.current = true;
    setIsPlaying(true);
    setHasStarted(true);
    playLoop();
  }, [getGraph, playLoop]);

  const stop = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    if (loopRef.current) clearTimeout(loopRef.current);
    const mg = masterGainRef.current;
    if (mg) {
      const ctx = mg.context as AudioContext;
      mg.gain.cancelScheduledValues(ctx.currentTime);
      mg.gain.setValueAtTime(mg.gain.value, ctx.currentTime);
      mg.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    }
  }, []);

  const toggle = useCallback(() => {
    if (playingRef.current) stop(); else start();
  }, [start, stop]);

  useEffect(() => () => {
    playingRef.current = false;
    if (loopRef.current) clearTimeout(loopRef.current);
    ctxRef.current?.close();
  }, []);

  const bars = [3, 5, 2, 6, 4, 3, 5, 2];

  return (
    <button
      onClick={toggle}
      title={isPlaying ? "Pause music" : "Play ambient music"}
      style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: 9,
        padding: "8px 12px",
        background: isPlaying ? "#1a3a28" : "#221830",
        color: isPlaying ? "#55ddaa" : "#9060c0",
        border: "3px solid #000",
        boxShadow: "3px 3px 0 #000",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 6,
        transition: "background 0.3s, color 0.3s",
        userSelect: "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translate(1px,1px)";
        e.currentTarget.style.boxShadow = "2px 2px 0 #000";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "";
        e.currentTarget.style.boxShadow = "3px 3px 0 #000";
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end", gap: 1, height: 14 }}>
        {bars.map((h, i) => (
          <div
            key={i}
            style={{
              width: 3,
              height: isPlaying ? h * 2 : 4,
              background: isPlaying ? "#55ddaa" : "#6a4a8a",
              transition: "height 0.2s",
              animation: isPlaying ? `eqBar${i} ${0.5 + i * 0.11}s ease-in-out infinite alternate` : "none",
            }}
          />
        ))}
      </div>
      <span style={{ fontSize: 7 }}>
        {isPlaying ? "♪ BGM" : !hasStarted ? "PLAY" : "PAUSED"}
      </span>
      <style>{`${bars.map((h, i) => `@keyframes eqBar${i}{from{height:${Math.max(3,h-2)}px}to{height:${h*2+2}px}}`).join("")}`}</style>
    </button>
  );
}
