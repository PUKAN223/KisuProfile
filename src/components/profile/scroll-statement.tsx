"use client";

import {
  AnimatePresence,
  type MotionValue,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { InspectFrame } from "@/components/ui/inspect-frame";
import { profile } from "@/data/profile";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import { useSpotify } from "@/hooks/useSpotify";
import { b, DS } from "@/lib/ds";

const STATEMENT_WORDS = [
  "To",
  "me,",
  "programming",
  "is",
  "an",
  "art",
  "form",
  "—",
  "where",
  "clean",
  "logic,",
  "rhythm",
  "from",
  "music,",
  "and",
  "thoughtful",
  "design",
  "come",
  "together",
  "to",
  "make",
  "software",
  "feel",
  "beautiful",
];

const DOT_ACCENT_WORDS = new Set(["art", "music,", "beautiful"]);

function ScrollWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const isAccent = DOT_ACCENT_WORDS.has(word);

  if (isAccent) {
    return (
      <span style={{ display: "inline-block", marginRight: "0.28em" }}>
        <InspectFrame
          as="span"
          label={
            word === "art"
              ? "Nothing Font · #D71921"
              : "Nothing Font · Display"
          }
          badgePosition="top-left"
          radius={6}
          padding="0 4px"
        >
          <motion.span
            style={{
              opacity,
              fontFamily: DS.dot,
              fontWeight: 400,
              color: word === "art" ? DS.red : DS.text,
              letterSpacing: "0.02em",
              display: "inline-block",
              cursor: "default",
            }}
          >
            {word}
          </motion.span>
        </InspectFrame>
      </span>
    );
  }

  return (
    <motion.span
      style={{
        opacity,
        fontFamily: DS.font,
        fontWeight: 500,
        color: DS.text,
        letterSpacing: "-0.025em",
        display: "inline-block",
        marginRight: "0.28em",
      }}
    >
      {word}
    </motion.span>
  );
}

export function ScrollStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 82%", "end 42%"],
  });

  // Smooth spring-damped progress so even fast scrolling reveals words gracefully
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 22,
    restDelta: 0.001,
  });

  // ── Pure Read-Only Spotify Album Art for the Half-Disc ─────────────────
  const spotify = useSpotify();
  const local = useMusicPlayer();

  const hasSpotifyTrack = Boolean(spotify.track?.title);
  const isSpotifyPlaying = Boolean(spotify.track?.isPlaying);
  const isSpotifyRecent = Boolean(spotify.track?.isRecent);

  const artUrl = hasSpotifyTrack
    ? (spotify.track?.albumImageUrl ?? local.track.artUrl)
    : local.track.artUrl;

  const isSpinning = hasSpotifyTrack ? isSpotifyPlaying : true;
  const progress = Math.min(
    1,
    Math.max(
      0,
      hasSpotifyTrack
        ? spotify.progress || (isSpotifyRecent ? 1 : 0)
        : 0.42,
    ),
  );

  return (
    <section
      id="sonic"
      ref={containerRef}
      style={{
        position: "relative",
        padding: "28px 0",
      }}
    >
      {/* ── CONTENT COLUMN: Generous width on mobile, padded cleanly on right for the half-disc ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          paddingRight: "clamp(78px, 22vw, 190px)",
        }}
      >
        {/* Top Identity Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 20,
          }}
        >
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              objectFit: "cover",
              border: b,
              filter: "grayscale(0.3)",
            }}
          />
          <div>
            <div
              style={{
                fontFamily: DS.font,
                fontSize: 13.5,
                fontWeight: 600,
                color: DS.text,
                lineHeight: 1.2,
              }}
            >
              {profile.name}
            </div>
            <div
              style={{
                fontFamily: DS.mono,
                fontSize: 11,
                color: DS.text3,
              }}
            >
              {profile.location}
            </div>
          </div>
        </div>

        {/* Scroll-lit Editorial Manifesto — Clean, no extra card/pill below */}
        <p
          style={{
            fontSize: "clamp(22px, 5.4vw, 38px)",
            lineHeight: 1.32,
            margin: 0,
            maxWidth: 640,
          }}
        >
          {STATEMENT_WORDS.map((word, i) => {
            const start = i / STATEMENT_WORDS.length;
            const end = start + 1 / STATEMENT_WORDS.length;
            return (
              <ScrollWord
                key={`${word}-${i}`}
                word={word}
                range={[start, end]}
                progress={smoothProgress}
              />
            );
          })}
        </p>
      </div>

      {/* ── STATIC HALF-DISC: Faces right, aligned with intro text ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          right: -12,
          transform: "translateY(-50%)",
          width: "clamp(84px, 23vw, 185px)",
          height: "clamp(168px, 44vw, 330px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          overflow: "hidden",
          borderLeft: `1px solid ${DS.border2}`,
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        {/* Vertical Sleeve Spine Status Label */}
        <span
          style={{
            position: "absolute",
            left: 6,
            bottom: 10,
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontFamily: DS.mono,
            fontSize: 8.5,
            letterSpacing: "0.14em",
            color: DS.text3,
            zIndex: 4,
          }}
        >
          {isSpotifyPlaying ? "● SPOTIFY" : "VINYL"}
        </span>

        {/* The Disc: Fixed at translateX(-50%) so the right half cleanly protrudes outward */}
        <div
          style={{
            position: "relative",
            width: "clamp(150px, 40vw, 296px)",
            height: "clamp(150px, 40vw, 296px)",
            transform: "translateX(-50%)",
            flexShrink: 0,
          }}
        >
          {/* Rotating Vinyl Platter */}
          <motion.div
            animate={{ rotate: isSpinning ? 360 : 0 }}
            transition={{
              duration: 10,
              repeat: isSpinning ? Infinity : 0,
              ease: "linear",
            }}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background:
                "repeating-radial-gradient(circle at center, #101013 0px, #101013 3px, #1C1C22 4px, #101013 5px)",
              border: `1px solid ${DS.border2}`,
              boxShadow: "0 20px 44px rgba(0,0,0,0.75)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Subtle Vinyl Groove Reflection */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background:
                  "conic-gradient(from 35deg, transparent 0deg, rgba(255,255,255,0.07) 40deg, transparent 85deg, transparent 180deg, rgba(255,255,255,0.07) 220deg, transparent 265deg)",
              }}
            />

            {/* Center Album Cover Art */}
            <div
              style={{
                position: "relative",
                width: "52%",
                height: "52%",
                borderRadius: "50%",
                overflow: "hidden",
                border: "3px solid #09090B",
                boxShadow: "0 0 0 1px rgba(255,255,255,0.16)",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={artUrl}
                  src={artUrl}
                  alt=""
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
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

              {/* Center Spindle */}
              <span
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#09090B",
                  border: `2px solid ${
                    isSpotifyPlaying ? DS.red : DS.border2
                  }`,
                }}
              />
            </div>
          </motion.div>

          {/* Progress Arc along the visible right edge of the disc */}
          <svg
            viewBox="0 0 200 200"
            style={{
              position: "absolute",
              inset: -4,
              width: "calc(100% + 8px)",
              height: "calc(100% + 8px)",
              transform: "rotate(-90deg)",
            }}
          >
            <circle
              cx="100"
              cy="100"
              r="98"
              fill="none"
              stroke={isSpotifyPlaying ? DS.red : "rgba(255,255,255,0.18)"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 98}
              strokeDashoffset={2 * Math.PI * 98 * (1 - progress)}
              style={{ transition: "stroke-dashoffset 0.5s linear" }}
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
