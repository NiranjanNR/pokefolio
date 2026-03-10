"use client";
import { useState, useEffect } from "react";
import { Checkpoint } from "@/data/timeline";
import ContactForm from "@/components/UI/ContactForm";

interface CheckpointPanelProps {
  checkpoint: Checkpoint;
  isDark: boolean;
  onClose?: () => void;
}

const TYPE_ACCENT = {
  education:   "#2563eb",
  project:     "#16a34a",
  job:         "#d97706",
  personal:    "#7c3aed",
  achievement: "#dc2626",
};
const TYPE_LABEL = {
  education:   "EDUCATION",
  project:     "PROJECT",
  job:         "CAREER",
  personal:    "JOURNEY",
  achievement: "ACHIEVEMENT",
};

// ── Photo Carousel ─────────────────────────────────────────────────────────────
// Probes each numbered image first; only shows photos that actually exist.
function PhotoCarousel({
  checkpointId,
  photoCount,
  placeholder,
  icon,
  accent,
  isDark,
}: {
  checkpointId: string;
  photoCount: number;
  placeholder?: string;
  icon: string;
  accent: string;
  isDark: boolean;
}) {
  // State starts as "probing" — idx/slides reset naturally on remount (key={checkpoint.id})
  const [slides, setSlides] = useState<string[]>([]);
  const [probing, setProbing] = useState(true);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    let mounted = true;

    if (!photoCount) {
      // Defer to avoid synchronous setState-in-effect lint error
      Promise.resolve().then(() => {
        if (mounted) { setSlides([]); setProbing(false); }
      });
      return () => { mounted = false; };
    }

    const found: { n: number; src: string }[] = [];
    const promises = Array.from({ length: photoCount }, (_, i) => {
      const n = i + 1;
      const src = `/images/${checkpointId}/${n}.jpg`;
      return new Promise<void>(resolve => {
        const img = new window.Image();
        img.onload  = () => { found.push({ n, src }); resolve(); };
        img.onerror = () => resolve();
        img.src = src;
      });
    });

    Promise.all(promises).then(() => {
      if (!mounted) return;
      found.sort((a, b) => a.n - b.n);
      setSlides(found.map(f => f.src));
      setProbing(false);
    });

    return () => { mounted = false; };
  }, [checkpointId, photoCount]);

  const total = slides.length;
  const src   = slides[idx] ?? null;

  const prev = () => setIdx(i => (i - 1 + total) % total);
  const next = () => setIdx(i => (i + 1) % total);

  const slotBg = isDark ? "#1a2840" : "#d8ccb0";

  return (
    <div style={{ marginBottom: 12, userSelect: "none" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 280,
          background: slotBg,
          border: `2px solid ${isDark ? "#2a3a5a" : "#b0a070"}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {probing ? (
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: isDark ? "#4a6a8a" : "#8a7050" }}>
            LOADING...
          </span>
        ) : src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`photo ${idx + 1}`}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : (
          <>
            <span style={{ fontSize: 28, marginBottom: 6, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.4))" }}>
              {icon}
            </span>
            <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 6, color: "rgba(255,255,255,0.7)", textAlign: "center", padding: "0 16px", lineHeight: 2 }}>
              {placeholder ?? `DROP PHOTOS IN public/images/${checkpointId}/`}
            </span>
          </>
        )}

        {total > 1 && (
          <>
            <button onClick={prev} style={{ position:"absolute", left:4, top:"50%", transform:"translateY(-50%)", background:"rgba(0,0,0,0.5)", border:"2px solid rgba(255,255,255,0.3)", color:"#fff", width:26, height:26, fontSize:8, cursor:"pointer", fontFamily:"'Press Start 2P', monospace", display:"flex", alignItems:"center", justifyContent:"center" }}>
              ◀
            </button>
            <button onClick={next} style={{ position:"absolute", right:4, top:"50%", transform:"translateY(-50%)", background:"rgba(0,0,0,0.5)", border:"2px solid rgba(255,255,255,0.3)", color:"#fff", width:26, height:26, fontSize:8, cursor:"pointer", fontFamily:"'Press Start 2P', monospace", display:"flex", alignItems:"center", justifyContent:"center" }}>
              ▶
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:5, marginTop:6 }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              style={{ width:i===idx?10:6, height:i===idx?10:6, background:i===idx?accent:(isDark?"#2a3a5a":"#b0a060"), border:"2px solid #000", cursor:"pointer", padding:0, transition:"all 0.15s" }}
            />
          ))}
          <span style={{ fontFamily:"'Press Start 2P', monospace", fontSize:5, color:isDark?"#4a6a8a":"#8a7050", marginLeft:4 }}>
            {idx+1}/{total}
          </span>
        </div>
      )}
    </div>
  );
}

// ── Main panel ─────────────────────────────────────────────────────────────────
export default function CheckpointPanel({ checkpoint, isDark, onClose }: CheckpointPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const accent    = TYPE_ACCENT[checkpoint.type];
  const label     = TYPE_LABEL[checkpoint.type];
  const isContact = checkpoint.id === "contact";

  const bg     = isDark ? "#0e1628" : "#f0edd8";
  const divBg  = isDark ? "#1e3050" : "#c8b888";
  const yearC  = isDark ? "#a0b8d8" : "#7a6030";
  const titleC = isDark ? "#e8f4ff" : "#1a1a1a";
  const textC  = isDark ? "#c0d8f0" : "#3a3018";
  const tagBg  = isDark ? "#1a2840" : "#e0d8b0";
  const tagC   = isDark ? "#80b8e8" : "#4a4020";
  const tagBdr = isDark ? "#2a3a5a" : "#b0a060";

  return (
    <>
      {isExpanded && (
        <div
          onClick={() => setIsExpanded(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 48 }}
        />
      )}

      <div
        className="absolute"
        style={{
          zIndex: 50,
          top:   isExpanded ? "4%" : "10%",
          right: 16,
          width:  isExpanded ? "clamp(320px, 50vw, 680px)" : "clamp(260px, 30vw, 360px)",
          maxHeight: isExpanded ? "92vh" : "auto",
          display: "flex",
          flexDirection: "column",
          animation: "fade-in-right 0.25s ease-out forwards",
          transition: "width 0.3s ease, top 0.3s ease",
        }}
      >
        {/* Type badge — outside scrollable card so it's never clipped */}
        <div style={{ position:"absolute", top:-12, left:12, zIndex:52, background:accent, color:"#fff", fontSize:7, padding:"3px 8px", border:"2px solid #000", letterSpacing:"0.05em" }}>
          {label}
        </div>

        <div
          style={{
            fontFamily: "'Press Start 2P', monospace",
            background: bg,
            border: `4px solid ${accent}`,
            boxShadow: isDark
              ? `0 0 0 2px #000, 6px 6px 0 #000, inset 2px 2px 0 rgba(255,255,255,0.05)`
              : `0 0 0 2px #000, 6px 6px 0 #000, inset 2px 2px 0 rgba(255,255,255,0.6)`,
            padding: isExpanded ? "14px 16px" : "18px 16px",
            position: "relative",
            overflowY: isExpanded ? "auto" : "visible",
            maxHeight: isExpanded ? "88vh" : "none",
            minHeight: isExpanded ? undefined : 160,
          }}
        >
          {/* Top-right controls */}
          <div style={{ position:"absolute", top:6, right:8, display:"flex", gap:4 }}>
            {!isContact && (
              <button
                onClick={() => setIsExpanded(v => !v)}
                title={isExpanded ? "Collapse" : "Expand"}
                style={{ background:"transparent", border:`2px solid ${isDark?"#2a3a5a":"#b0a060"}`, color:accent, fontSize:7, cursor:"pointer", fontFamily:"'Press Start 2P', monospace", padding:"2px 5px", lineHeight:1 }}
              >
                {isExpanded ? "◀" : "▶"}
              </button>
            )}
            {onClose && (
              <button onClick={onClose} style={{ background:"transparent", border:"none", color:isDark?"#a0b8d8":"#8a7050", fontSize:9, cursor:"pointer", fontFamily:"'Press Start 2P', monospace", padding:"2px 4px", lineHeight:1 }}>
                ✕
              </button>
            )}
          </div>

          {/* ── Header ── */}
          <div style={{ marginBottom:8, paddingRight:44 }}>
            <div style={{ fontSize:8, color:yearC, marginBottom:4 }}>{checkpoint.year}</div>
            <div style={{ fontSize:11, color:titleC, lineHeight:1.5 }}>{checkpoint.icon} {checkpoint.title}</div>
            <div style={{ fontSize:7, color:accent, marginTop:4, lineHeight:1.6 }}>{checkpoint.subtitle}</div>
          </div>

          <div style={{ height:2, background:divBg, marginBottom:8 }} />

          {/* Tags */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginBottom:8 }}>
            {checkpoint.tags.slice(0, isExpanded ? checkpoint.tags.length : 3).map(tag => (
              <span key={tag} style={{ fontSize:6, padding:"3px 6px", background:tagBg, color:tagC, border:`1px solid ${tagBdr}`, fontFamily:"'Press Start 2P', monospace" }}>
                {tag}
              </span>
            ))}
            {!isExpanded && checkpoint.tags.length > 3 && (
              <span style={{ fontSize:6, color:yearC, fontFamily:"'Press Start 2P', monospace", padding:"3px 0" }}>
                +{checkpoint.tags.length - 3} more
              </span>
            )}
          </div>

          {/* Description */}
          <p style={{ fontSize:7, lineHeight:1.9, color:textC, marginBottom:8, overflow:"hidden",
            display:"-webkit-box", WebkitLineClamp:isExpanded?"none":2,
            WebkitBoxOrient:"vertical" as React.CSSProperties["WebkitBoxOrient"] }}>
            {checkpoint.description}
          </p>

          {/* Expand toggle */}
          {!isContact && (
            <button
              onClick={() => setIsExpanded(v => !v)}
              style={{ width:"100%", background:isDark?"#1a2840":"#e0d8b0", border:`2px solid ${isDark?"#2a3a5a":"#b0a060"}`, color:accent, fontSize:7, padding:"5px 8px", cursor:"pointer", fontFamily:"'Press Start 2P', monospace", textAlign:"center", display:"flex", alignItems:"center", justifyContent:"center", gap:6, marginBottom:isExpanded?12:0 }}
            >
              <span style={{ transition:"transform 0.2s", display:"inline-block", transform:isExpanded?"rotate(180deg)":"none" }}>▼</span>
              {isExpanded ? "COLLAPSE" : checkpoint.type === "project" ? "VIEW FULL INFO" : "VIEW FULL INFO AND PHOTOS"}
            </button>
          )}

          {/* ── Expanded content ── */}
          {isExpanded && !isContact && (
            <div>
              {(checkpoint.photoCount || checkpoint.photoPlaceholder) && (
                <PhotoCarousel
                  key={checkpoint.id}
                  checkpointId={checkpoint.id}
                  photoCount={checkpoint.photoCount ?? 0}
                  placeholder={checkpoint.photoPlaceholder}
                  icon={checkpoint.icon}
                  accent={accent}
                  isDark={isDark}
                />
              )}

              {checkpoint.achievements && checkpoint.achievements.length > 0 && (
                <div style={{ marginBottom:12 }}>
                  <div style={{ fontSize:7, color:yearC, marginBottom:6 }}>ACHIEVEMENTS</div>
                  {checkpoint.achievements.map((ach, i) => (
                    <div key={i} style={{ fontSize:7, color:isDark?"#ffd060":"#c06000", lineHeight:1.9, marginBottom:4, display:"flex", gap:6 }}>
                      <span>★</span><span>{ach}</span>
                    </div>
                  ))}
                </div>
              )}

              {checkpoint.links && checkpoint.links.length > 0 && (
                <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:4 }}>
                  {checkpoint.links.map(link => (
                    <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer"
                      style={{ fontSize:7, padding:"6px 12px", background:accent, color:"#fff", border:"2px solid #000", textDecoration:"none", boxShadow:"2px 2px 0 #000", fontFamily:"'Press Start 2P', monospace", display:"inline-block" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform="translate(1px,1px)"; (e.currentTarget as HTMLElement).style.boxShadow="1px 1px 0 #000"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform=""; (e.currentTarget as HTMLElement).style.boxShadow="2px 2px 0 #000"; }}
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Contact form ── */}
          {isContact && (
            <>
              <div style={{ height:2, background:divBg, marginBottom:12 }} />
              <ContactForm isDark={isDark} />
              <div style={{ marginTop:14, display:"flex", gap:8, flexWrap:"wrap" }}>
                {checkpoint.links?.map(link => (
                  <a key={link.label} href={link.url} target={link.label!=="Email"?"_blank":undefined} rel="noopener noreferrer"
                    style={{ fontSize:6, padding:"5px 10px", background:accent, color:"#fff", border:"2px solid #000", textDecoration:"none", boxShadow:"2px 2px 0 #000", fontFamily:"'Press Start 2P', monospace" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform="translate(1px,1px)"; (e.currentTarget as HTMLElement).style.boxShadow="1px 1px 0 #000"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform=""; (e.currentTarget as HTMLElement).style.boxShadow="2px 2px 0 #000"; }}
                  >
                    {link.label} →
                  </a>
                ))}
              </div>
            </>
          )}

          {/* Blinking cursor */}
          {!isContact && (
            <div style={{ position:"absolute", bottom:8, right:12, width:8, height:12, background:accent, animation:"blink-cursor 0.8s steps(1) infinite" }} />
          )}
        </div>
      </div>
    </>
  );
}
