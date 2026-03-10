"use client";
import { useState } from "react";

type FormState = "idle" | "sending" | "success" | "error";

const ACCENT = "#7c3aed";

export default function ContactForm({ isDark }: { isDark: boolean }) {
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus]   = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");

    try {
      const res = await fetch("https://formsubmit.co/ajax/ni.nr272002@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Contact from ${name}`,
          _captcha: "false",
        }),
      });

      if (res.ok) {
        setStatus("success");
        setName(""); setEmail(""); setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: isDark ? "#0d1628" : "#e8e0c8",
    border: `2px solid ${isDark ? "#2a3a5a" : "#a09060"}`,
    color: isDark ? "#c0d8f0" : "#2a2010",
    fontFamily: "'Press Start 2P', monospace",
    fontSize: 7,
    padding: "8px 10px",
    outline: "none",
    resize: "none" as const,
    boxSizing: "border-box" as const,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 7,
    color: isDark ? "#a0b8d8" : "#7a6030",
    marginBottom: 4,
    display: "block",
    fontFamily: "'Press Start 2P', monospace",
  };

  if (status === "success") {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "24px 0",
          fontFamily: "'Press Start 2P', monospace",
        }}
      >
        <div style={{ fontSize: 24, marginBottom: 12 }}>★</div>
        <div style={{ fontSize: 8, color: "#44cc88", marginBottom: 8 }}>MESSAGE SENT!</div>
        <div style={{ fontSize: 6, color: isDark ? "#80b8e8" : "#4a4020", lineHeight: 2 }}>
          I&apos;ll get back to you soon.
        </div>
        <button
          onClick={() => setStatus("idle")}
          style={{
            marginTop: 16,
            background: ACCENT,
            border: "2px solid #000",
            color: "#fff",
            fontSize: 7,
            padding: "6px 14px",
            cursor: "pointer",
            fontFamily: "'Press Start 2P', monospace",
            boxShadow: "2px 2px 0 #000",
          }}
        >
          SEND ANOTHER
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div>
        <label style={labelStyle}>YOUR NAME</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ash Ketchum"
          required
          style={inputStyle}
        />
      </div>

      <div>
        <label style={labelStyle}>YOUR EMAIL</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ash@pokemon.com"
          required
          style={inputStyle}
        />
      </div>

      <div>
        <label style={labelStyle}>MESSAGE</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="I want to catch you for a role..."
          required
          rows={4}
          style={{ ...inputStyle, resize: "none" }}
        />
      </div>

      {status === "error" && (
        <div
          style={{
            fontSize: 6,
            color: "#ff4444",
            background: isDark ? "#200a0a" : "#ffe0e0",
            border: "2px solid #cc2222",
            padding: "5px 8px",
            fontFamily: "'Press Start 2P', monospace",
          }}
        >
          ✕ Failed to send. Try emailing directly!
        </div>
      )}

      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <button
          type="submit"
          disabled={status === "sending"}
          style={{
            background: status === "sending" ? (isDark ? "#2a1a4a" : "#c0b080") : ACCENT,
            border: "2px solid #000",
            color: "#fff",
            fontSize: 7,
            padding: "8px 16px",
            cursor: status === "sending" ? "not-allowed" : "pointer",
            fontFamily: "'Press Start 2P', monospace",
            boxShadow: "3px 3px 0 #000",
            transition: "all 0.15s",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
          onMouseEnter={(e) => {
            if (status !== "sending") {
              (e.currentTarget as HTMLElement).style.transform = "translate(1px,1px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "2px 2px 0 #000";
            }
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "";
            (e.currentTarget as HTMLElement).style.boxShadow = "3px 3px 0 #000";
          }}
        >
          {status === "sending" ? (
            <>
              <span style={{ animation: "blink-cursor 0.6s steps(1) infinite" }}>▪</span>
              SENDING...
            </>
          ) : (
            "SEND MSG ▶"
          )}
        </button>

        <a
          href="mailto:ni.nr272002@gmail.com"
          style={{
            fontSize: 6,
            color: isDark ? "#80b8e8" : "#5a6040",
            fontFamily: "'Press Start 2P', monospace",
            textDecoration: "none",
            opacity: 0.7,
          }}
        >
          or direct email →
        </a>
      </div>
    </form>
  );
}
