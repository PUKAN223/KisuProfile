"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Disc3,
  ListMusic,
  Pause,
  Play,
  Radio,
  Search,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useState } from "react";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import { useSpotify } from "@/hooks/useSpotify";
import { b, DS } from "@/lib/ds";
import { MusicSheet } from "./music-sheet";

const fmt = (ms: number) => {
  if (!Number.isFinite(ms) || ms <= 0) return "0:00";
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// 28 Dot-Matrix LED segments for the scrubber
const LED_DOTS = Array.from({ length: 28 }, (_, i) => i);

export function MusicPlayer() {
  const spotify = useSpotify();
  const local = useMusicPlayer();
  const [showDrawer, setShowDrawer] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Use Spotify API data whenever available (live playing OR recently played on Spotify)
  const hasSpotifyTrack = Boolean(spotify.track?.title);
  const isSpotifyPlaying = Boolean(spotify.track?.isPlaying);
  const isSpotifyRecent = Boolean(spotify.track?.isRecent);

  const track = hasSpotifyTrack
    ? {
        title: spotify.track?.title ?? "",
        artist: spotify.track?.artist ?? "",
        album: spotify.track?.album ?? "",
        art: spotify.track?.albumImageUrl ?? "",
        songUrl: spotify.track?.songUrl ?? "",
        badge: isSpotifyPlaying
          ? "SPOTIFY · CURRENTLY PLAYING"
          : isSpotifyRecent
            ? "SPOTIFY · LAST PLAYED"
            : "SPOTIFY · PAUSED",
      }
    : {
        title: local.track.title,
        artist: local.track.artist,
        album: local.track.album,
        art: local.track.artUrl,
        songUrl: local.track.spotifyUrl ?? "https://open.spotify.com",
        badge: local.playing
          ? "ROTATION · NOW SPINNING"
          : "SPOTIFY STANDBY · CURATED",
      };

  const playing = hasSpotifyTrack ? isSpotifyPlaying : local.playing;
  const progress = Math.min(
    1,
    Math.max(
      0,
      hasSpotifyTrack
        ? spotify.progress || (isSpotifyRecent ? 1 : 0)
        : local.progress || 0.35,
    ),
  );
  const elapsed = hasSpotifyTrack ? fmt(spotify.progressMs) : local.elapsed;
  const total = hasSpotifyTrack ? fmt(spotify.durationMs) : local.duration;

  const toggle = () => {
    if (hasSpotifyTrack) spotify.togglePlay();
    else local.togglePlay();
  };
  const prev = () => {
    if (hasSpotifyTrack) spotify.prev();
    else local.prev();
  };
  const next = () => {
    if (hasSpotifyTrack) spotify.next();
    else local.next();
  };

  const handleDotSeek = (idx: number) => {
    if (hasSpotifyTrack) return;
    const ratio = (idx + 1) / LED_DOTS.length;
    local.seek(Math.floor(ratio * local.track.durationSec));
  };

  // SVG Ring Progress calculation
  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <>
      <section aria-label="Spotify Now Playing Turntable">
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 32,
            border: `1px solid ${DS.border2}`,
            background: "#0B0B0E",
            padding: "clamp(22px, 5vw, 36px)",
          }}
        >
          {/* Subtle Architectural Dot-Matrix Grid Texture */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
              pointerEvents: "none",
            }}
          />

          {/* Subtle Album Art Ambient Aura */}
          <AnimatePresence mode="wait">
            <motion.div
              key={track.art}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: playing ? 0.28 : 0.14 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                position: "absolute",
                top: "-30%",
                left: "-10%",
                width: "75%",
                height: "140%",
                backgroundImage: `url(${track.art})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "blur(72px) saturate(1.4)",
                pointerEvents: "none",
              }}
            />
          </AnimatePresence>

          {/* Exposed Corner Hardware Screws (Nothing Signature) */}
          {[
            { id: "tl", top: 14, left: 14 },
            { id: "tr", top: 14, right: 14 },
            { id: "bl", bottom: 14, left: 14 },
            { id: "br", bottom: 14, right: 14 },
          ].map(({ id, ...pos }) => (
            <span
              key={id}
              aria-hidden="true"
              style={{
                position: "absolute",
                width: 7,
                height: 7,
                borderRadius: "50%",
                border: `1px solid ${DS.border2}`,
                background: "rgba(255,255,255,0.03)",
                pointerEvents: "none",
                ...pos,
              }}
            />
          ))}

          <div style={{ position: "relative", zIndex: 1 }}>
            {/* ── Top Hardware Telemetry Bar ──────────────────────────── */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 28,
              }}
            >
              {/* Live Spotify Status Pill */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "5px 12px",
                  borderRadius: 999,
                  background: playing
                    ? "rgba(215, 25, 33, 0.14)"
                    : "rgba(255, 255, 255, 0.04)",
                  border: `1px solid ${
                    playing ? "rgba(215, 25, 33, 0.4)" : DS.border
                  }`,
                }}
              >
                <span style={{ position: "relative", width: 7, height: 7 }}>
                  <span
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      background: playing ? DS.red : DS.text3,
                    }}
                  />
                  {playing && (
                    <motion.span
                      animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "50%",
                        background: DS.red,
                      }}
                    />
                  )}
                </span>
                <span
                  style={{
                    fontFamily: DS.dot,
                    fontSize: 11,
                    letterSpacing: "0.1em",
                    color: playing ? DS.text : DS.text2,
                  }}
                >
                  {track.badge}
                </span>
              </div>

              {/* Right Action Pills: Open in Spotify & Search */}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "5px 11px",
                    borderRadius: 999,
                    border: b,
                    background: "rgba(255,255,255,0.03)",
                    color: DS.text2,
                    fontFamily: DS.mono,
                    fontSize: 10.5,
                    cursor: "pointer",
                  }}
                >
                  <Search size={11} />
                  Spotify API
                </button>

                {track.songUrl && (
                  <a
                    href={track.songUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open song on Spotify"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "5px 11px",
                      borderRadius: 999,
                      border: b,
                      background: "rgba(255,255,255,0.03)",
                      color: DS.text2,
                      fontFamily: DS.mono,
                      fontSize: 10.5,
                      textDecoration: "none",
                    }}
                  >
                    Listen
                    <ArrowUpRight size={11} />
                  </a>
                )}
              </div>
            </div>

            {/* ── Main Turntable & Editorial Readout Grid ─────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left 5 Cols: Transparent Turntable Platter + Tonearm + Glyph Progress Ring */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div
                  style={{
                    position: "relative",
                    width: "min(74vw, 248px)",
                    height: "min(74vw, 248px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {/* Circular SVG Glyph Progress Ring around the Platter */}
                  <svg
                    viewBox="0 0 228 228"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      transform: "rotate(-90deg)",
                      pointerEvents: "none",
                    }}
                    role="img"
                    aria-label="Track progress ring"
                  >
                    <title>Track progress ring</title>
                    {/* Outer mechanical tick ring */}
                    <circle
                      cx="114"
                      cy="114"
                      r="111"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                      strokeDasharray="2 6"
                    />
                    {/* Track base ring */}
                    <circle
                      cx="114"
                      cy="114"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="3"
                    />
                    {/* Illuminated Glyph Progress Arc */}
                    <circle
                      cx="114"
                      cy="114"
                      r={radius}
                      fill="none"
                      stroke={playing ? DS.red : DS.text}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      style={{
                        transition: "stroke-dashoffset 0.4s linear, stroke 0.3s",
                        filter: playing
                          ? `drop-shadow(0 0 8px ${DS.red})`
                          : "none",
                      }}
                    />
                  </svg>

                  {/* Spinning Vinyl Record Platter */}
                  <motion.div
                    onClick={toggle}
                    animate={{ rotate: playing ? 360 : 0 }}
                    transition={{
                      duration: 7,
                      repeat: playing ? Infinity : 0,
                      ease: "linear",
                    }}
                    style={{
                      position: "relative",
                      width: "82%",
                      height: "82%",
                      borderRadius: "50%",
                      cursor: "pointer",
                      background:
                        "repeating-radial-gradient(circle at center, #111114 0px, #111114 3px, #19191E 4px, #111114 5px)",
                      border: `1px solid ${DS.border2}`,
                      boxShadow:
                        "0 24px 48px rgba(0,0,0,0.7), inset 0 0 24px rgba(0,0,0,0.8)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {/* Vinyl Light Sheen */}
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "50%",
                        background:
                          "conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.07) 45deg, transparent 90deg, transparent 180deg, rgba(255,255,255,0.07) 225deg, transparent 270deg)",
                        pointerEvents: "none",
                      }}
                    />

                    {/* Center Album Art Label */}
                    <div
                      style={{
                        position: "relative",
                        width: "56%",
                        height: "56%",
                        borderRadius: "50%",
                        overflow: "hidden",
                        border: "3px solid #09090B",
                        boxShadow: "0 0 0 1px rgba(255,255,255,0.16)",
                      }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={track.art}
                          src={track.art}
                          alt={track.album}
                          initial={{ opacity: 0, scale: 1.1 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      </AnimatePresence>

                      {/* Center Spindle Hole */}
                      <span
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          background: "#0B0B0E",
                          border: `2px solid ${playing ? DS.red : DS.border2}`,
                        }}
                      />
                    </div>
                  </motion.div>

                  {/* Pivoting Tonearm Overlay (Swings onto the vinyl when playing) */}
                  <motion.svg
                    viewBox="0 0 100 140"
                    aria-hidden="true"
                    animate={{ rotate: playing ? 22 : 2 }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                    style={{
                      position: "absolute",
                      top: 6,
                      right: -4,
                      width: 78,
                      height: 112,
                      transformOrigin: "76px 20px",
                      pointerEvents: "none",
                      zIndex: 3,
                    }}
                  >
                    {/* Tonearm Pivot Base */}
                    <circle
                      cx="76"
                      cy="20"
                      r="12"
                      fill="#18181C"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1.5"
                    />
                    <circle cx="76" cy="20" r="4" fill={DS.red} />
                    {/* Tonearm Rod */}
                    <path
                      d="M 76 20 L 72 88 L 46 116"
                      fill="none"
                      stroke="#E4E4E7"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Stylus Cartridge Head */}
                    <rect
                      x="38"
                      y="110"
                      width="14"
                      height="8"
                      rx="2"
                      transform="rotate(-42 45 114)"
                      fill={DS.red}
                    />
                  </motion.svg>
                </div>
              </div>

              {/* Right 7 Cols: Track Readout + Dot-Matrix Scrubber + Hardware Buttons */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                {/* Track Metadata */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: DS.mono,
                        fontSize: 11,
                        color: DS.text3,
                        letterSpacing: "0.08em",
                      }}
                    >
                      CH // 01 · {track.album.toUpperCase()}
                    </span>
                    <span
                      style={{
                        fontFamily: DS.dot,
                        fontSize: 13,
                        color: playing ? DS.red : DS.text2,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {elapsed} / {total}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={track.title}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3
                        style={{
                          fontFamily: DS.font,
                          fontSize: "clamp(24px, 5.5vw, 34px)",
                          fontWeight: 600,
                          letterSpacing: "-0.035em",
                          lineHeight: 1.1,
                          color: DS.text,
                          margin: "0 0 6px",
                        }}
                      >
                        {track.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: DS.font,
                          fontSize: "clamp(14px, 3.6vw, 17px)",
                          color: DS.text2,
                          margin: 0,
                        }}
                      >
                        {track.artist}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Dot-Matrix LED Scrubber Matrix */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 8,
                      fontFamily: DS.mono,
                      fontSize: 10,
                      color: DS.text3,
                      letterSpacing: "0.08em",
                    }}
                  >
                    <span>SIGNAL MATRIX</span>
                    <span>
                      {Math.round(progress * 100)}%{" "}
                      {playing ? "· STREAMING" : "· IDLE"}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${LED_DOTS.length}, 1fr)`,
                      gap: 4,
                      alignItems: "center",
                      padding: "12px 14px",
                      borderRadius: 16,
                      background: "rgba(255,255,255,0.03)",
                      border: b,
                    }}
                  >
                    {LED_DOTS.map((idx) => {
                      const ratio = idx / LED_DOTS.length;
                      const lit = ratio <= progress;
                      const isHead =
                        Math.abs(ratio - progress) < 1 / LED_DOTS.length;

                      return (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => handleDotSeek(idx)}
                          aria-label={`Seek to ${Math.round(ratio * 100)}%`}
                          style={{
                            height: 18,
                            padding: 0,
                            border: "none",
                            background: "transparent",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 3,
                            cursor: hasSpotifyTrack ? "default" : "pointer",
                          }}
                        >
                          {/* Top dot */}
                          <span
                            style={{
                              width: 4,
                              height: 4,
                              borderRadius: "50%",
                              background: isHead
                                ? DS.red
                                : lit
                                  ? DS.text
                                  : "rgba(255,255,255,0.12)",
                              boxShadow: isHead
                                ? `0 0 8px ${DS.red}`
                                : "none",
                              transition: "background 0.2s",
                            }}
                          />
                          {/* Bottom dot */}
                          <span
                            style={{
                              width: 4,
                              height: 4,
                              borderRadius: "50%",
                              background: isHead
                                ? DS.red
                                : lit
                                  ? "rgba(244,244,246,0.55)"
                                  : "rgba(255,255,255,0.08)",
                              transition: "background 0.2s",
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hardware Pill Transport Bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 10,
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    {/* Play / Pause Capsule */}
                    <motion.button
                      type="button"
                      onClick={toggle}
                      whileTap={{ scale: 0.94 }}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        height: 44,
                        padding: "0 20px",
                        borderRadius: 999,
                        border: "none",
                        background: playing ? DS.red : DS.text,
                        color: playing ? "#FFFFFF" : DS.bg,
                        fontFamily: DS.dot,
                        fontSize: 12,
                        letterSpacing: "0.08em",
                        cursor: "pointer",
                        boxShadow: playing
                          ? `0 0 24px rgba(215, 25, 33, 0.4)`
                          : "none",
                      }}
                    >
                      {playing ? (
                        <>
                          <Pause size={14} fill="currentColor" />
                          PAUSE
                        </>
                      ) : (
                        <>
                          <Play size={14} fill="currentColor" />
                          PLAY
                        </>
                      )}
                    </motion.button>

                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous track"
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        border: b,
                        background: "rgba(255,255,255,0.04)",
                        color: DS.text,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                    >
                      <SkipBack size={15} fill="currentColor" />
                    </button>

                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next track"
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        border: b,
                        background: "rgba(255,255,255,0.04)",
                        color: DS.text,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                    >
                      <SkipForward size={15} fill="currentColor" />
                    </button>
                  </div>

                  {/* Queue / Crate Drawer Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowDrawer((v) => !v)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      height: 44,
                      padding: "0 16px",
                      borderRadius: 999,
                      border: b,
                      background: showDrawer
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(255,255,255,0.03)",
                      color: showDrawer ? DS.text : DS.text2,
                      fontFamily: DS.mono,
                      fontSize: 11,
                      cursor: "pointer",
                    }}
                  >
                    <ListMusic size={14} />
                    <span>CRATE ({local.playlist.length})</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ── Expandable Record Crate Drawer ──────────────────────── */}
            <AnimatePresence>
              {showDrawer && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-1.5"
                    style={{
                      marginTop: 24,
                      paddingTop: 18,
                      borderTop: "1px dashed rgba(255,255,255,0.1)",
                      maxHeight: 220,
                      overflowY: "auto",
                    }}
                  >
                    {local.playlist.map((item, idx) => {
                      const current =
                        !hasSpotifyTrack && idx === local.currentIndex;
                      return (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => local.play(idx)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "8px 10px",
                            borderRadius: 14,
                            border: "none",
                            background: current
                              ? "rgba(255,255,255,0.08)"
                              : "transparent",
                            cursor: "pointer",
                            textAlign: "left",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: DS.dot,
                              fontSize: 11,
                              color: current ? DS.red : DS.text3,
                              width: 18,
                            }}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <img
                            src={item.artUrl}
                            alt=""
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: 8,
                              objectFit: "cover",
                              flexShrink: 0,
                            }}
                          />
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div
                              style={{
                                fontFamily: DS.font,
                                fontSize: 13,
                                fontWeight: current ? 600 : 500,
                                color: current ? DS.text : DS.text2,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {item.title}
                            </div>
                            <div
                              style={{
                                fontFamily: DS.font,
                                fontSize: 11.5,
                                color: DS.text3,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {item.artist}
                            </div>
                          </div>
                          <span
                            style={{
                              fontFamily: DS.mono,
                              fontSize: 11,
                              color: DS.text3,
                            }}
                          >
                            {item.duration}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <MusicSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        player={spotify}
      />
    </>
  );
}
