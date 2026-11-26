"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { allTech } from "@/data/techstack";
import { DS } from "@/lib/ds";

export function TechMarquee() {
  const items = [...allTech, ...allTech];
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "18px 0",
        borderTop: `1px solid ${DS.border}`,
        borderBottom: `1px solid ${DS.border}`,
        maskImage:
          "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        style={{
          display: "flex",
          alignItems: "center",
          width: "max-content",
          gap: 28,
        }}
      >
        {items.map((t, i) => (
          <span
            key={`${t.name}-${i}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: i % 3 === 0 ? DS.dot : DS.font,
              fontSize: "clamp(15px, 3.5vw, 18px)",
              fontWeight: i % 3 === 0 ? 400 : 500,
              letterSpacing: i % 3 === 0 ? "0.04em" : "-0.02em",
              color: i % 3 === 0 ? DS.text : DS.text2,
              whiteSpace: "nowrap",
            }}
          >
            <Icon icon={t.icon} style={{ color: t.color, fontSize: 17 }} />
            {t.name}
            <span
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: i % 4 === 0 ? DS.red : DS.text3,
                marginLeft: 14,
              }}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
