"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { DS } from "@/lib/ds";

const ease = [0.22, 1, 0.36, 1] as const;
const LETTERS = profile.name.toUpperCase().split("");

export function ProfileHero() {
  const ref = useRef<HTMLElement>(null);
  const [time, setTime] = useState("");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Spring-damped scroll progress so fast scrolling still plays out smoothly
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    restDelta: 0.001,
  });

  // Parallax: Headphone in the back rises & tilts right; Foreground font glides down
  const hpY = useTransform(smoothScroll, [0, 1], [-18, -110]);
  const hpRotate = useTransform(smoothScroll, [0, 1], [14, 24]);
  const hpScale = useTransform(smoothScroll, [0, 1], [1, 0.92]);
  const nameY = useTransform(smoothScroll, [0, 1], [0, 88]);
  const fade = useTransform(smoothScroll, [0, 0.82], [1, 0]);

  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setTime(
        `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`,
      );
    };
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="min-h-[calc(100svh-104px)] md:min-h-[calc(100svh-136px)]"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingBottom: 16,
      }}
    >
      {/* Top Meta Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: DS.mono,
          fontSize: 11,
          color: DS.text3,
          letterSpacing: "0.02em",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: DS.red,
            }}
          />
          Portfolio ’26
        </span>
        <span>
          Thailand{time && <span style={{ color: DS.text2 }}> · {time}</span>}
        </span>
      </motion.div>

      {/* Center Stage: Clean Tilted Headphone (1) peeking BEHIND pure PUKAN typography */}
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "20px 0",
        }}
      >
        {/* BACK LAYER (zIndex 1): Clean Nothing Headphone (1) — No circle, no glow */}
        <motion.div
          style={{
            y: hpY,
            rotate: hpRotate,
            scale: hpScale,
            position: "relative",
            zIndex: 1,
            width: "min(74vw, 380px)",
            aspectRatio: "1",
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 36, rotate: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.18, ease }}
            style={{ width: "100%", height: "100%", willChange: "transform" }}
          >
            <motion.img
              src="/headphone.png"
              alt="Nothing Headphone (1)"
              width={400}
              height={400}
              fetchPriority="high"
              decoding="async"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                filter: "drop-shadow(0 28px 40px rgba(0,0,0,0.65))",
                pointerEvents: "none",
                userSelect: "none",
                willChange: "transform",
              }}
            />
          </motion.div>
        </motion.div>

        {/* FRONT LAYER (zIndex 2): Pure PUKAN typography — no trailing dot */}
        <motion.h1
          aria-label={profile.name}
          style={{
            y: nameY,
            opacity: fade,
            position: "absolute",
            top: "54%",
            left: 0,
            right: 0,
            translateY: "-50%",
            margin: 0,
            textAlign: "center",
            whiteSpace: "nowrap",
            fontFamily: DS.dot,
            fontWeight: 400,
            fontSize: "clamp(84px, 24.5vw, 244px)",
            lineHeight: 0.95,
            letterSpacing: "0.02em",
            color: DS.text,
            textShadow: "0 14px 36px rgba(0, 0, 0, 0.82)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        >
          {LETTERS.map((ch, i) => (
            <motion.span
              key={`${ch}-${i}`}
              aria-hidden="true"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.065, ease }}
              style={{ display: "inline-block" }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.h1>
      </div>

      {/* Bottom Tagline & Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.85, ease }}
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <p
          style={{
            fontFamily: DS.font,
            fontSize: "clamp(15.5px, 4vw, 18.5px)",
            lineHeight: 1.45,
            letterSpacing: "-0.015em",
            color: DS.text,
            margin: 0,
            maxWidth: 320,
          }}
        >
          Developer &amp; builder
          <br />
          <span style={{ color: DS.text2 }}>
            drawn to the art &amp; beauty of software
          </span>
        </p>

        <div
          aria-hidden="true"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: DS.mono,
              fontSize: 10,
              color: DS.text3,
              letterSpacing: "0.12em",
            }}
          >
            SCROLL
          </span>
          <div
            style={{
              position: "relative",
              width: 1,
              height: 38,
              background: DS.border2,
              overflow: "hidden",
            }}
          >
            <motion.span
              animate={{ y: [-38, 38] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                position: "absolute",
                left: 0,
                width: 1,
                height: 18,
                background: DS.red,
              }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
