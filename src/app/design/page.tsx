"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Grid,
  Moon,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sun,
} from "lucide-react";
import { useState } from "react";
import {
  NOTHING_FONTS,
  NOTHING_THEMES,
  type NothingMode,
  type NothingTheme,
} from "@/lib/ds";

// ─── Minimal Section Header ─────────────────────────────────────────────

function SectionHeader({
  index,
  title,
  subtitle,
  theme,
}: {
  index: string;
  title: string;
  subtitle: string;
  theme: NothingTheme;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12,
        paddingBottom: 16,
        marginBottom: 28,
        borderBottom: `1px solid ${theme.border}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
        <span
          style={{
            fontFamily: NOTHING_FONTS.dot,
            fontSize: 13,
            color: theme.red,
            letterSpacing: "0.08em",
          }}
        >
          {index}
        </span>
        <h2
          style={{
            fontFamily: NOTHING_FONTS.sans,
            fontSize: 20,
            fontWeight: 600,
            color: theme.text,
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          {title}
        </h2>
      </div>
      <span
        style={{
          fontFamily: NOTHING_FONTS.mono,
          fontSize: 11,
          color: theme.text2,
        }}
      >
        {subtitle}
      </span>
    </div>
  );
}

// ─── Subtle Dotted Divider ──────────────────────────────────────────────

function DottedDivider({ theme }: { theme: NothingTheme }) {
  return (
    <div
      style={{
        width: "100%",
        height: 1,
        backgroundImage: `radial-gradient(circle, ${theme.border2} 1px, transparent 1px)`,
        backgroundSize: "6px 1px",
        backgroundRepeat: "repeat-x",
      }}
    />
  );
}

// ─── Clean Geometric Illustrations ──────────────────────────────────────

const GRID_CELLS = Array.from({ length: 48 }, (_, i) => ({
  id: `cell-${i}`,
  active: [9, 10, 17, 22, 29, 38].includes(i),
  red: i === 21,
}));

const SPACING_STEPS = [4, 8, 12, 16, 24, 32, 48, 64] as const;

export default function DesignSystemPage() {
  const [mode, setMode] = useState<NothingMode>("dark");
  const [showGrid, setShowGrid] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  // Subtle interactive demos
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [notificationsOn, setNotificationsOn] = useState(true);

  const theme = NOTHING_THEMES[mode];

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopied(hex);
    setTimeout(() => setCopied(null), 1200);
  };

  const PALETTE = [
    {
      name: "Background",
      token: "--bg",
      hex: theme.bg,
      desc: "Primary canvas",
    },
    {
      name: "Surface",
      token: "--surface",
      hex: theme.surface,
      desc: "Card & module container",
    },
    {
      name: "Surface 2",
      token: "--surface-2",
      hex: theme.surface2,
      desc: "Subtle interactive fill",
    },
    {
      name: "Foreground",
      token: "--text",
      hex: theme.text,
      desc: "Primary typography",
    },
    {
      name: "Secondary",
      token: "--text-2",
      hex: theme.text2,
      desc: "Body & descriptions",
    },
    {
      name: "Muted",
      token: "--text-3",
      hex: theme.text3,
      desc: "Captions & metadata",
    },
    {
      name: "Accent Red",
      token: "--red",
      hex: theme.red,
      desc: "Focal dot & active state",
      isAccent: true,
    },
    {
      name: "Status Green",
      token: "--green",
      hex: theme.green,
      desc: "Online indicator",
    },
  ];

  const TYPOGRAPHY = [
    {
      role: "Dot Display",
      font: NOTHING_FONTS.dot,
      size: "clamp(26px, 4vw, 36px)",
      weight: 400,
      tracking: "0.04em",
      sample: "KISU.STUDIO // 2026",
      meta: "Nothing Font · 36px · Display Accent",
    },
    {
      role: "Heading 1",
      font: NOTHING_FONTS.sans,
      size: "24px",
      weight: 600,
      tracking: "-0.025em",
      sample: "Clean modern interfaces with subtle dot-matrix character.",
      meta: "Space Grotesk · 24px · SemiBold",
    },
    {
      role: "Heading 2",
      font: NOTHING_FONTS.sans,
      size: "17px",
      weight: 500,
      tracking: "-0.015em",
      sample: "Modular architecture & restrained monochrome balance",
      meta: "Space Grotesk · 17px · Medium",
    },
    {
      role: "Body Copy",
      font: NOTHING_FONTS.sans,
      size: "14px",
      weight: 400,
      tracking: "0em",
      sample:
        "Designed for clarity first. Typography stays legible and effortless while dot-matrix accents mark key moments.",
      meta: "Space Grotesk · 14px · Regular · 1.65",
    },
    {
      role: "Technical Mono",
      font: NOTHING_FONTS.mono,
      size: "12px",
      weight: 400,
      tracking: "0.02em",
      sample: "v2.4.0 — compiled in 140ms · zero warnings",
      meta: "JetBrains Mono · 12px · Code & Metadata",
    },
  ];

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: theme.bg,
        color: theme.text,
        fontFamily: NOTHING_FONTS.sans,
        transition: "background-color 0.25s ease, color 0.25s ease",
      }}
    >
      {/* ── Subtle Background Grid ───────────────────────────────────── */}
      {showGrid && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
            backgroundImage: [
              `linear-gradient(to right, ${theme.gridLine} 1px, transparent 1px)`,
              `linear-gradient(to bottom, ${theme.gridLine} 1px, transparent 1px)`,
            ].join(", "),
            backgroundSize: "32px 32px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 20%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 20%, black 40%, transparent 100%)",
          }}
        />
      )}

      {/* ── Minimal Top Bar ──────────────────────────────────────────── */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          backgroundColor: theme.glass,
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: theme.red,
                display: "inline-block",
              }}
            />
            <span
              style={{
                fontFamily: NOTHING_FONTS.dot,
                fontSize: 14,
                letterSpacing: "0.08em",
                color: theme.text,
              }}
            >
              KISU.DS
            </span>
            <span
              style={{
                fontFamily: NOTHING_FONTS.mono,
                fontSize: 10,
                color: theme.text3,
                padding: "2px 8px",
                borderRadius: 999,
                border: `1px solid ${theme.border}`,
              }}
            >
              v2.5
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={() => setShowGrid((v) => !v)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 999,
                fontSize: 11,
                fontFamily: NOTHING_FONTS.mono,
                cursor: "pointer",
                border: `1px solid ${theme.border}`,
                background: showGrid ? theme.surface2 : "transparent",
                color: showGrid ? theme.text : theme.text3,
                transition: "all 0.15s",
              }}
            >
              <Grid size={12} />
              Grid
            </button>

            <button
              type="button"
              onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 999,
                fontSize: 11,
                fontFamily: NOTHING_FONTS.mono,
                cursor: "pointer",
                border: `1px solid ${theme.border2}`,
                background: theme.surface,
                color: theme.text,
                transition: "all 0.15s",
              }}
            >
              {mode === "dark" ? <Sun size={12} /> : <Moon size={12} />}
              {mode === "dark" ? "Dark" : "Light"}
            </button>

            <a
              href="/"
              style={{
                fontFamily: NOTHING_FONTS.mono,
                fontSize: 11,
                color: theme.text2,
                textDecoration: "none",
                padding: "6px 12px",
                borderRadius: 999,
                border: `1px solid ${theme.border}`,
              }}
            >
              ← Site
            </a>
          </div>
        </div>
      </header>

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <main
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 960,
          margin: "0 auto",
          padding: "56px 24px 96px",
          display: "flex",
          flexDirection: "column",
          gap: 72,
        }}
      >
        {/* ── Hero ───────────────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 12px",
              borderRadius: 999,
              border: `1px solid ${theme.border}`,
              background: theme.surface,
              marginBottom: 20,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: theme.red,
              }}
            />
            <span
              style={{
                fontFamily: NOTHING_FONTS.mono,
                fontSize: 10,
                color: theme.text2,
                letterSpacing: "0.08em",
              }}
            >
              DESIGN SYSTEM · MODERN MINIMAL
            </span>
          </div>

          <h1
            style={{
              fontFamily: NOTHING_FONTS.sans,
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.12,
              margin: "0 0 16px",
              color: theme.text,
            }}
          >
            Clean modern foundation,{" "}
            <span
              style={{
                fontFamily: NOTHING_FONTS.dot,
                fontWeight: 400,
                letterSpacing: "0.02em",
              }}
            >
              subtle dot-matrix
            </span>{" "}
            soul.
          </h1>

          <p
            style={{
              fontFamily: NOTHING_FONTS.sans,
              fontSize: 15,
              color: theme.text2,
              lineHeight: 1.7,
              maxWidth: 560,
              margin: "0 0 28px",
            }}
          >
            A restrained design language for KisuProfile. Built on soft charcoal
            and warm paper surfaces, crisp sans-serif readability, and measured
            touches of the custom{" "}
            <code
              style={{
                fontFamily: NOTHING_FONTS.mono,
                fontSize: 12,
                color: theme.text,
                background: theme.surface2,
                padding: "2px 6px",
                borderRadius: 6,
              }}
            >
              Nothing
            </code>{" "}
            display font.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["palette", "typography", "components", "widgets", "layout"].map(
              (id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  style={{
                    fontFamily: NOTHING_FONTS.mono,
                    fontSize: 11,
                    color: theme.text2,
                    background: theme.surface,
                    border: `1px solid ${theme.border}`,
                    padding: "7px 14px",
                    borderRadius: 999,
                    textDecoration: "none",
                    transition: "border-color 0.15s, color 0.15s",
                  }}
                >
                  {id}
                </a>
              ),
            )}
          </div>
        </motion.section>

        {/* ── 01 · Color Palette ─────────────────────────────────────── */}
        <section id="palette">
          <SectionHeader
            index="01"
            title="Color Palette"
            subtitle="Balanced monochrome with a single focal accent · Click to copy"
            theme={theme}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 12,
            }}
          >
            {PALETTE.map((c) => (
              <button
                type="button"
                key={c.name}
                onClick={() => copyHex(c.hex)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "left",
                  padding: 14,
                  borderRadius: 16,
                  background: theme.surface,
                  border: `1px solid ${
                    c.isAccent ? theme.redBorder : theme.border
                  }`,
                  cursor: "pointer",
                  transition: "border-color 0.15s",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: 52,
                    borderRadius: 10,
                    background: c.hex,
                    border: `1px solid ${theme.border}`,
                    marginBottom: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    padding: "0 10px",
                  }}
                >
                  {copied === c.hex && (
                    <span
                      style={{
                        fontFamily: NOTHING_FONTS.mono,
                        fontSize: 10,
                        color: c.isAccent ? "#FFFFFF" : theme.text,
                        background: theme.glass,
                        padding: "2px 8px",
                        borderRadius: 999,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <Check size={10} /> Copied
                    </span>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    marginBottom: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily: NOTHING_FONTS.sans,
                      fontSize: 13,
                      fontWeight: 500,
                      color: theme.text,
                    }}
                  >
                    {c.name}
                  </span>
                  <span
                    style={{
                      fontFamily: NOTHING_FONTS.mono,
                      fontSize: 10,
                      color: theme.text3,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Copy size={9} />
                    {c.hex}
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: NOTHING_FONTS.mono,
                    fontSize: 10,
                    color: theme.text2,
                  }}
                >
                  {c.desc}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ── 02 · Typography ────────────────────────────────────────── */}
        <section id="typography">
          <SectionHeader
            index="02"
            title="Typography"
            subtitle="Nothing Font for display accents · Space Grotesk & JetBrains Mono for clarity"
            theme={theme}
          />

          <div
            style={{
              background: theme.surface,
              border: `1px solid ${theme.border}`,
              borderRadius: 18,
              overflow: "hidden",
            }}
          >
            {TYPOGRAPHY.map((t, idx) => (
              <div
                key={t.role}
                style={{
                  padding: "22px 24px",
                  borderBottom:
                    idx < TYPOGRAPHY.length - 1
                      ? `1px solid ${theme.border}`
                      : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: NOTHING_FONTS.mono,
                      fontSize: 10,
                      color: idx === 0 ? theme.red : theme.text3,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {t.role}
                  </span>
                  <span
                    style={{
                      fontFamily: NOTHING_FONTS.mono,
                      fontSize: 10,
                      color: theme.text3,
                    }}
                  >
                    {t.meta}
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: t.font,
                    fontSize: t.size,
                    fontWeight: t.weight,
                    letterSpacing: t.tracking,
                    color: theme.text,
                    lineHeight: 1.35,
                  }}
                >
                  {t.sample}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 03 · Core Components ───────────────────────────────────── */}
        <section id="components">
          <SectionHeader
            index="03"
            title="Components"
            subtitle="Clean surfaces, refined borders, subtle dot-matrix details"
            theme={theme}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 16,
            }}
          >
            {/* Controls Card */}
            <div
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 18,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              {/* Buttons */}
              <div>
                <div
                  style={{
                    fontFamily: NOTHING_FONTS.mono,
                    fontSize: 10,
                    color: theme.text3,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  Buttons
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  <button
                    type="button"
                    style={{
                      fontFamily: NOTHING_FONTS.sans,
                      fontSize: 12,
                      fontWeight: 500,
                      padding: "8px 16px",
                      borderRadius: 999,
                      background: theme.text,
                      color: theme.textInverse,
                      border: `1px solid ${theme.text}`,
                      cursor: "pointer",
                    }}
                  >
                    Primary
                  </button>

                  <button
                    type="button"
                    style={{
                      fontFamily: NOTHING_FONTS.sans,
                      fontSize: 12,
                      fontWeight: 500,
                      padding: "8px 16px",
                      borderRadius: 999,
                      background: theme.surface2,
                      color: theme.text,
                      border: `1px solid ${theme.border2}`,
                      cursor: "pointer",
                    }}
                  >
                    Secondary
                  </button>

                  <button
                    type="button"
                    style={{
                      fontFamily: NOTHING_FONTS.dot,
                      fontSize: 12,
                      letterSpacing: "0.06em",
                      padding: "8px 16px",
                      borderRadius: 999,
                      background: theme.redMuted,
                      color: theme.red,
                      border: `1px solid ${theme.redBorder}`,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: theme.red,
                      }}
                    />
                    SIGNAL
                  </button>
                </div>
              </div>

              <DottedDivider theme={theme} />

              {/* Segmented Tabs */}
              <div>
                <div
                  style={{
                    fontFamily: NOTHING_FONTS.mono,
                    fontSize: 10,
                    color: theme.text3,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  Segmented Pill
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    padding: 4,
                    borderRadius: 999,
                    background: theme.bgElevated,
                    border: `1px solid ${theme.border}`,
                    gap: 4,
                  }}
                >
                  {["overview", "projects", "stack"].map((tab) => {
                    const active = activeTab === tab;
                    return (
                      <button
                        type="button"
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                          fontFamily: NOTHING_FONTS.mono,
                          fontSize: 11,
                          padding: "5px 14px",
                          borderRadius: 999,
                          border: "none",
                          cursor: "pointer",
                          background: active ? theme.surface2 : "transparent",
                          color: active ? theme.text : theme.text3,
                          textTransform: "capitalize",
                          transition: "all 0.15s",
                        }}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              <DottedDivider theme={theme} />

              {/* Status Badges & Toggle */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontFamily: NOTHING_FONTS.mono,
                      fontSize: 11,
                      color: theme.text,
                      background: theme.surface2,
                      border: `1px solid ${theme.border}`,
                      padding: "4px 10px",
                      borderRadius: 999,
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: theme.green,
                      }}
                    />
                    Available
                  </span>

                  <span
                    style={{
                      fontFamily: NOTHING_FONTS.mono,
                      fontSize: 11,
                      color: theme.text2,
                      border: `1px solid ${theme.border}`,
                      padding: "4px 10px",
                      borderRadius: 999,
                    }}
                  >
                    Next.js 16
                  </span>
                </div>

                {/* Minimal Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setNotificationsOn((v) => !v)}
                  aria-label="Toggle status"
                  style={{
                    width: 44,
                    height: 24,
                    borderRadius: 999,
                    padding: 3,
                    background: notificationsOn ? theme.red : theme.surface2,
                    border: `1px solid ${
                      notificationsOn ? theme.red : theme.border2
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: notificationsOn ? "flex-end" : "flex-start",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  <span
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: "#FFFFFF",
                    }}
                  />
                </button>
              </div>
            </div>

            {/* Project Card Preview */}
            <div
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 18,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 14,
                  }}
                >
                  <span
                    style={{
                      fontFamily: NOTHING_FONTS.dot,
                      fontSize: 11,
                      color: theme.text3,
                      letterSpacing: "0.08em",
                    }}
                  >
                    FEATURED PROJECT · 01
                  </span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      fontFamily: NOTHING_FONTS.mono,
                      fontSize: 10,
                      color: theme.text2,
                    }}
                  >
                    <span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: theme.red,
                      }}
                    />
                    Active
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 12,
                    marginBottom: 8,
                  }}
                >
                  <h3
                    style={{
                      fontFamily: NOTHING_FONTS.sans,
                      fontSize: 18,
                      fontWeight: 600,
                      color: theme.text,
                      margin: 0,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Fastory AI Assistant
                  </h3>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: theme.surface2,
                      border: `1px solid ${theme.border}`,
                      color: theme.text,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <ArrowUpRight size={14} />
                  </div>
                </div>

                <p
                  style={{
                    fontFamily: NOTHING_FONTS.sans,
                    fontSize: 13,
                    color: theme.text2,
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  AI workflow automation platform designed with clean modularity
                  and fast real-time execution.
                </p>
              </div>

              <DottedDivider theme={theme} />

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["Next.js", "TypeScript", "Elysia", "MCP"].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: NOTHING_FONTS.mono,
                      fontSize: 10,
                      color: theme.text2,
                      background: theme.bgElevated,
                      border: `1px solid ${theme.border}`,
                      padding: "4px 10px",
                      borderRadius: 999,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 04 · Subtle Widgets (Now Playing & Status) ─────────────── */}
        <section id="widgets">
          <SectionHeader
            index="04"
            title="Light-Touch Widgets"
            subtitle="Clean cards with a gentle nod to Nothing's tactile widgets"
            theme={theme}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 16,
            }}
          >
            {/* Clean Now Playing Widget */}
            <div
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 18,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: NOTHING_FONTS.dot,
                    fontSize: 11,
                    color: theme.text3,
                    letterSpacing: "0.08em",
                  }}
                >
                  NOW PLAYING
                </span>
                <span
                  style={{
                    fontFamily: NOTHING_FONTS.mono,
                    fontSize: 10,
                    color: theme.text3,
                  }}
                >
                  Spotify
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: theme.surface2,
                    border: `1px solid ${theme.border2}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: theme.red,
                    }}
                  />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: NOTHING_FONTS.sans,
                      fontSize: 14,
                      fontWeight: 600,
                      color: theme.text,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    Midnight City
                  </div>
                  <div
                    style={{
                      fontFamily: NOTHING_FONTS.sans,
                      fontSize: 12,
                      color: theme.text2,
                    }}
                  >
                    M83 · Hurry Up, We&apos;re Dreaming
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button
                    type="button"
                    aria-label="Previous"
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      border: "none",
                      background: "transparent",
                      color: theme.text2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <SkipBack size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    aria-label={isPlaying ? "Pause" : "Play"}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      border: "none",
                      background: theme.text,
                      color: theme.textInverse,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                  </button>
                  <button
                    type="button"
                    aria-label="Next"
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      border: "none",
                      background: "transparent",
                      color: theme.text2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <SkipForward size={13} />
                  </button>
                </div>
              </div>

              {/* Clean progress bar */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div
                  style={{
                    height: 3,
                    borderRadius: 999,
                    background: theme.surface2,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "46%",
                      height: "100%",
                      background: theme.text,
                      borderRadius: 999,
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: NOTHING_FONTS.mono,
                    fontSize: 10,
                    color: theme.text3,
                  }}
                >
                  <span>1:48</span>
                  <span>4:03</span>
                </div>
              </div>
            </div>

            {/* Subtle Dot-Matrix Signal Card */}
            <div
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 18,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: NOTHING_FONTS.dot,
                    fontSize: 11,
                    color: theme.text3,
                    letterSpacing: "0.08em",
                  }}
                >
                  LOCAL TIME · BKK
                </span>
                <span
                  style={{
                    fontFamily: NOTHING_FONTS.mono,
                    fontSize: 10,
                    color: theme.green,
                  }}
                >
                  ● Online
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: NOTHING_FONTS.dot,
                    fontSize: 36,
                    color: theme.text,
                    letterSpacing: "0.05em",
                    lineHeight: 1,
                  }}
                >
                  22:14
                </span>
                <span
                  style={{
                    fontFamily: NOTHING_FONTS.mono,
                    fontSize: 11,
                    color: theme.text2,
                  }}
                >
                  UTC+7 · Clear 30°C
                </span>
              </div>

              {/* Minimal dot grid graphic */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(16, 1fr)",
                  gap: 6,
                  paddingTop: 4,
                }}
              >
                {GRID_CELLS.map((cell) => (
                  <span
                    key={cell.id}
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: cell.red
                        ? theme.red
                        : cell.active
                          ? theme.text
                          : theme.dotInactive,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 05 · Spacing & Principles ──────────────────────────────── */}
        <section id="layout">
          <SectionHeader
            index="05"
            title="Spacing & Balance"
            subtitle="Generous whitespace · 80% modern minimal, 20% dot-matrix accent"
            theme={theme}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 16,
            }}
          >
            {/* Spacing Scale */}
            <div
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 18,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div
                style={{
                  fontFamily: NOTHING_FONTS.mono,
                  fontSize: 10,
                  color: theme.text3,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                4px Base Scale
              </div>
              {SPACING_STEPS.map((s) => (
                <div
                  key={s}
                  style={{ display: "flex", alignItems: "center", gap: 12 }}
                >
                  <span
                    style={{
                      fontFamily: NOTHING_FONTS.mono,
                      fontSize: 10,
                      color: theme.text3,
                      width: 32,
                    }}
                  >
                    {s}px
                  </span>
                  <div
                    style={{
                      width: s * 2.5,
                      height: 8,
                      borderRadius: 999,
                      background: s === 24 ? theme.red : theme.surface3,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Design Rules */}
            <div
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 18,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              {[
                [
                  "Accent, not overload",
                  "Use the Nothing dot-matrix font only for section tags, numbers, and short focal labels—keep headings and body text in clean sans-serif.",
                ],
                [
                  "Soft monochrome surfaces",
                  "Avoid harsh high-contrast wireframe borders; use subtle 7% borders and soft charcoal/paper backgrounds.",
                ],
                [
                  "Single red focal point",
                  "Use #D71921 sparingly as a small status dot or active pill highlight.",
                ],
              ].map(([title, desc]) => (
                <div key={title}>
                  <div
                    style={{
                      fontFamily: NOTHING_FONTS.sans,
                      fontSize: 13,
                      fontWeight: 600,
                      color: theme.text,
                      marginBottom: 3,
                    }}
                  >
                    {title}
                  </div>
                  <div
                    style={{
                      fontFamily: NOTHING_FONTS.sans,
                      fontSize: 12,
                      color: theme.text2,
                      lineHeight: 1.6,
                    }}
                  >
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Footer ─────────────────────────────────────────────────── */}
        <footer
          style={{
            borderTop: `1px solid ${theme.border}`,
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: theme.red,
              }}
            />
            <span
              style={{
                fontFamily: NOTHING_FONTS.dot,
                fontSize: 13,
                color: theme.text,
                letterSpacing: "0.06em",
              }}
            >
              KISU.DS
            </span>
            <span
              style={{
                fontFamily: NOTHING_FONTS.mono,
                fontSize: 11,
                color: theme.text3,
              }}
            >
              · Modern Minimal + Dot Accent
            </span>
          </div>

          <a
            href="/"
            style={{
              fontFamily: NOTHING_FONTS.mono,
              fontSize: 11,
              color: theme.text2,
              textDecoration: "none",
            }}
          >
            ← Back to profile
          </a>
        </footer>
      </main>
    </div>
  );
}
