"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Disc3,
  ListMusic,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useState } from "react";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import { useSpotify } from "@/hooks/useSpotify";
import { b, DS } from "@/lib/ds";
import { MusicSheet } from "./music-sheet";

const formatTimeMs = (ms: number) => {
  if (!Number.isFinite(ms)) return "0:00";
  const sec = Math.floor(ms / 1000);
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

const EQ_BARS = [
  { id: "b1", h: 12 },
  { id: "b2", h: 18 },
  { id: "b3", h: 9 },
  { id: "b4", h: 15 },
  { id: "b5", h: 20 },
  { id: "b6", h: 11 },
  { id: "b7", h: 16 },
  { id: "b8", h: 8 },
] as const;

export function NowPlaying() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const spotify = useSpotify();
  const local = useMusicPlayer();

  // Seamless fallback: use live Spotify if active, otherwise Kisu's curated playlist
  const isSpotifyLive = Boolean(spotify.track);

  const activeTrack = isSpotifyLive
    ? {
        title: spotify.track?.title ?? "",
        artist: spotify.track?.artist ?? "",
        album: spotify.track?.album ?? "",
        genre: "Spotify Live",
        artUrl: spotify.track?.albumImageUrl ?? "",
      }
    : {
        title: local.track.title,
        artist: local.track.artist,
        album: local.track.album,
        genre: local.track.genre,
        artUrl: local.track.artUrl,
      };

  const isPlaying = isSpotifyLive ? spotify.isPlaying : local.playing;
  const progress = isSpotifyLive ? spotify.progress : local.progress;
  const elapsedStr = isSpotifyLive
    ? formatTimeMs(spotify.progressMs)
    : local.elapsed;
  const durationStr = isSpotifyLive
    ? formatTimeMs(spotify.durationMs)
    : local.duration;

  const handleTogglePlay = () => {
    if (isSpotifyLive) spotify.togglePlay();
    else local.togglePlay();
  };

  const handlePrev = () => {
    if (isSpotifyLive) spotify.prev();
    else local.prev();
  };

  const handleNext = () => {
    if (isSpotifyLive) spotify.next();
    else local.next();
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        style={{
          border: b,
          background: DS.surf,
          backdropFilter: "blur(14px)",
          borderRadius: 22,
          padding: "20px 22px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: isPlaying ? DS.red : DS.text3,
                boxShadow: isPlaying ? `0 0 8px ${DS.red}` : "none",
              }}
            />
            <span
              style={{
                fontFamily: DS.dot,
                fontSize: 12,
                color: DS.text,
                letterSpacing: "0.08em",
              }}
            >
              {isSpotifyLive ? "SPOTIFY · LIVE" : "SONIC DECK · CURATED"}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                fontFamily: DS.mono,
                fontSize: 10,
                color: DS.text2,
                background: DS.bgElevated,
                border: b,
                padding: "2px 9px",
                borderRadius: 999,
              }}
            >
              {activeTrack.genre}
            </span>

            {!isSpotifyLive && (
              <button
                type="button"
                onClick={() => setShowPlaylist((v) => !v)}
                title="Toggle Tracklist"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  fontFamily: DS.mono,
                  fontSize: 10,
                  color: showPlaylist ? DS.text : DS.text3,
                  background: showPlaylist ? DS.surf2 : "transparent",
                  border: b,
                  padding: "2px 8px",
                  borderRadius: 999,
                  cursor: "pointer",
                }}
              >
                <ListMusic size={11} />
                {local.currentIndex + 1}/{local.playlist.length}
              </button>
            )}
          </div>
        </div>

        {/* Main Deck Row: Album Art + Vinyl Disc + Track Info + EQ */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            cursor: isSpotifyLive ? "pointer" : "default",
          }}
          onClick={() => {
            if (isSpotifyLive) setSheetOpen(true);
          }}
        >
          {/* Album Art with Spinning Vinyl Peek */}
          <div
            style={{
              position: "relative",
              width: 64,
              height: 64,
              flexShrink: 0,
            }}
          >
            {/* Spinning Vinyl Disc peeking on the right */}
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{
                duration: 6,
                repeat: isPlaying ? Infinity : 0,
                ease: "linear",
              }}
              style={{
                position: "absolute",
                top: 4,
                right: -10,
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${DS.red} 0%, ${DS.red} 20%, #09090B 22%, #1E1E22 48%, #09090B 50%, #242429 100%)`,
                border: `1px solid ${DS.border2}`,
                zIndex: 1,
              }}
            />

            {/* Album Cover */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                width: 58,
                height: 58,
                borderRadius: 14,
                border: `1px solid ${DS.border2}`,
                overflow: "hidden",
                background: DS.surf2,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTrack.title}
                  src={activeTrack.artUrl}
                  alt={activeTrack.album}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Track Title & Artist */}
          <div style={{ flex: 1, minWidth: 0, paddingLeft: 4 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.title}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <p
                  style={{
                    fontFamily: DS.font,
                    fontSize: 16,
                    fontWeight: 600,
                    color: DS.text,
                    letterSpacing: "-0.02em",
                    margin: "0 0 3px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {activeTrack.title}
                </p>
                <p
                  style={{
                    fontFamily: DS.font,
                    fontSize: 12.5,
                    color: DS.text2,
                    margin: "0 0 6px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {activeTrack.artist} ·{" "}
                  <span style={{ color: DS.text3 }}>{activeTrack.album}</span>
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Mini Live Equalizer */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 2.5,
                height: 14,
              }}
            >
              {EQ_BARS.map(({ id, h }, idx) => (
                <motion.span
                  key={id}
                  animate={{
                    height: isPlaying ? [4, h, 7, h * 0.8, 4] : 3,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.08,
                    repeat: isPlaying ? Infinity : 0,
                    ease: "easeInOut",
                  }}
                  style={{
                    width: 2.5,
                    borderRadius: 2,
                    background: idx === 2 || idx === 6 ? DS.red : DS.text2,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Expandable Curated Tracklist Drawer */}
        <AnimatePresence>
          {showPlaylist && !isSpotifyLive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{ overflow: "hidden" }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  maxHeight: 164,
                  overflowY: "auto",
                  padding: "8px 0",
                  borderTop: b,
                  borderBottom: b,
                }}
              >
                {local.playlist.map((item, idx) => {
                  const isCurrent = idx === local.currentIndex;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => local.play(idx)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                        padding: "6px 10px",
                        borderRadius: 10,
                        background: isCurrent ? DS.surf2 : "transparent",
                        border: "none",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          minWidth: 0,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: DS.mono,
                            fontSize: 10,
                            color: isCurrent ? DS.red : DS.text3,
                            width: 16,
                          }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          style={{
                            fontFamily: DS.font,
                            fontSize: 12,
                            fontWeight: isCurrent ? 600 : 400,
                            color: isCurrent ? DS.text : DS.text2,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {item.title}
                        </span>
                        <span
                          style={{
                            fontFamily: DS.font,
                            fontSize: 11,
                            color: DS.text3,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          — {item.artist}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: DS.mono,
                          fontSize: 10,
                          color: DS.text3,
                          flexShrink: 0,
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

        {/* Progress Bar + Transport Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              height: 3,
              borderRadius: 999,
              background: DS.surf2,
              overflow: "hidden",
            }}
          >
            <motion.div
              style={{
                height: "100%",
                background: DS.text,
                borderRadius: 999,
                transformOrigin: "left",
              }}
              animate={{ width: `${Math.min(100, progress * 100)}%` }}
              transition={{ duration: 0.4, ease: "linear" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: DS.mono,
                fontSize: 10,
                color: DS.text3,
                minWidth: 36,
              }}
            >
              {elapsedStr}
            </span>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                type="button"
                onClick={handlePrev}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: DS.bgElevated,
                  border: b,
                  cursor: "pointer",
                  color: DS.text2,
                }}
                aria-label="Previous track"
              >
                <SkipBack size={13} />
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                style={{
                  width: 42,
                  height: 34,
                  borderRadius: 999,
                  background: isPlaying ? DS.red : DS.text,
                  color: isPlaying ? "#FFFFFF" : DS.bg,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "transform 0.1s, background 0.2s",
                }}
                onMouseDown={(e) => {
                  e.currentTarget.style.transform = "scale(0.93)";
                }}
                onMouseUp={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause size={14} />
                ) : (
                  <Play size={14} style={{ marginLeft: 1 }} />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: DS.bgElevated,
                  border: b,
                  cursor: "pointer",
                  color: DS.text2,
                }}
                aria-label="Next track"
              >
                <SkipForward size={13} />
              </button>
            </div>

            <span
              style={{
                fontFamily: DS.mono,
                fontSize: 10,
                color: DS.text3,
                minWidth: 36,
                textAlign: "right",
              }}
            >
              {durationStr}
            </span>
          </div>
        </div>
      </motion.div>

      <MusicSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        player={spotify}
      />
    </>
  );
}
