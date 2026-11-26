"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Bluetooth, Sparkles } from "lucide-react";
import { useState } from "react";
import { MusicPlayer } from "@/components/music/music-player";
import { b, DS } from "@/lib/ds";

const MODES = ["Noise cancel", "Transparent", "Spatial"] as const;

export function HeadphoneSticker() {
  const [glyph, setGlyph] = useState(true);
  const [mode, setMode] = useState<(typeof MODES)[number]>("Noise cancel");

  const sx = useMotionValue(-300);
  const sy = useMotionValue(-300);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${sx}px ${sy}px, rgba(255,255,255,0.06), transparent 70%)`;

  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        sx.set(e.clientX - r.left);
        sy.set(e.clientY - r.top);
      }}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 30,
        border: b,
        background: "rgba(18,18,21,0.7)",
        backdropFilter: "blur(22px)",
        WebkitBackdropFilter: "blur(22px)",
        padding: "clamp(18px, 3vw, 24px)",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <motion.div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, background: spotlight, pointerEvents: "none" }}
      />

      {/* Header */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            fontFamily: DS.dot,
            fontSize: 12,
            letterSpacing: "0.1em",
            color: DS.text,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: DS.red,
              boxShadow: glyph ? `0 0 10px ${DS.red}` : "none",
            }}
          />
          HEADPHONE (1)
        </span>

        <div style={{ display: "flex", gap: 6 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontFamily: DS.font,
              fontSize: 11.5,
              color: DS.text2,
              padding: "4px 11px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <Bluetooth size={11} style={{ color: DS.green }} />
            Connected
          </span>
          <button
            type="button"
            onClick={() => setGlyph((v) => !v)}
            aria-pressed={glyph}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontFamily: DS.font,
              fontSize: 11.5,
              color: glyph ? DS.text : DS.text3,
              padding: "4px 11px",
              borderRadius: 999,
              border: "none",
              background: glyph ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.04)",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            <Sparkles size={11} />
            Glyph
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "min(100%, 250px)",
            aspectRatio: "1 / 0.92",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            viewBox="0 0 220 220"
            fill="none"
            role="img"
            aria-label="Glyph ring"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          >
            <title>Glyph ring</title>
            <circle cx="110" cy="110" r="96" stroke={DS.border2} strokeWidth="0.75" strokeDasharray="3 5" />
            <circle cx="110" cy="110" r="72" stroke={DS.border} strokeWidth="6" strokeDasharray="2 3" />
            <path
              d="M 172 54 A 84 84 0 1 0 182 154"
              stroke={glyph ? DS.text : DS.border2}
              strokeWidth="3"
              strokeLinecap="round"
              style={{
                filter: glyph ? "drop-shadow(0 0 10px rgba(255,255,255,0.55))" : "none",
                transition: "all 0.35s",
              }}
            />
            <path
              d="M 178 78 A 84 84 0 0 1 188 128"
              stroke={glyph ? DS.red : DS.border2}
              strokeWidth="3"
              strokeLinecap="round"
              style={{
                filter: glyph ? `drop-shadow(0 0 10px ${DS.red})` : "none",
                transition: "all 0.35s",
              }}
            />
          </svg>

          <motion.div
            drag
            dragConstraints={{ left: -20, right: 20, top: -16, bottom: 16 }}
            dragElastic={0.2}
            whileHover={{ scale: 1.05, rotate: -3 }}
            whileTap={{ scale: 0.96 }}
            animate={{ y: [0, -6, 0] }}
            transition={{ y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" } }}
            style={{
              position: "relative",
              zIndex: 2,
              width: "78%",
              height: "78%",
              cursor: "grab",
              filter: "drop-shadow(0 22px 30px rgba(0,0,0,0.6))",
            }}
          >
            <img
              src="/headphone.png"
              alt="Nothing Headphone (1)"
              style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }}
            />
          </motion.div>
        </div>

        <div
          style={{
            display: "inline-flex",
            padding: 3,
            borderRadius: 999,
            background: "rgba(255,255,255,0.05)",
            gap: 2,
            maxWidth: "100%",
          }}
        >
          {MODES.map((m) => {
            const active = mode === m;
            return (
              <button
                type="button"
                key={m}
                onClick={() => setMode(m)}
                style={{
                  position: "relative",
                  fontFamily: DS.font,
                  fontSize: 12,
                  fontWeight: 500,
                  padding: "6px 12px",
                  borderRadius: 999,
                  border: "none",
                  background: "transparent",
                  color: active ? DS.text : DS.text3,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {active && (
                  <motion.span
                    layoutId="hp-mode"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.12)",
                    }}
                  />
                )}
                <span style={{ position: "relative" }}>{m}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <MusicPlayer />
      </div>
    </motion.div>
  );
}
