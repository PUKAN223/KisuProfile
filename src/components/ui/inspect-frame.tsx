"use client";

import { motion } from "framer-motion";
import { type ReactNode, useState } from "react";
import { DS } from "@/lib/ds";

const CORNERS = [
  { id: "tl", top: -3, left: -3 },
  { id: "tr", top: -3, right: -3 },
  { id: "bl", bottom: -3, left: -3 },
  { id: "br", bottom: -3, right: -3 },
] as const;

/**
 * Subtle Designer Inspect Frame:
 * Appears only on hover/focus (or when `active` is passed) with 4px corner handles
 * and a clean micro-spec badge — never clutters the default view.
 */
export function InspectFrame({
  children,
  label,
  active: controlledActive,
  badgePosition = "top-right",
  radius = 14,
  padding = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  label: string;
  active?: boolean;
  badgePosition?: "top-right" | "top-left" | "bottom-right";
  radius?: number;
  padding?: number | string;
  as?: "div" | "span";
}) {
  const [hovered, setHovered] = useState(false);
  const show = controlledActive !== undefined ? controlledActive : hovered;

  const badgePosStyle: React.CSSProperties =
    badgePosition === "top-left"
      ? { top: -11, left: 10 }
      : badgePosition === "bottom-right"
        ? { bottom: -11, right: 10 }
        : { top: -11, right: 10 };

  return (
    <Tag
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: Tag === "span" ? "inline-block" : "block",
        borderRadius: radius,
        padding,
        border: `1px dashed ${
          show ? "rgba(215, 25, 33, 0.45)" : "transparent"
        }`,
        transition: "border-color 0.22s ease",
      }}
    >
      {/* 4 Figma/Framer Corner Selection Nodes */}
      {CORNERS.map(({ id, ...pos }) => (
        <span
          key={id}
          aria-hidden="true"
          style={{
            position: "absolute",
            width: 5,
            height: 5,
            background: DS.bg,
            border: `1.5px solid ${DS.red}`,
            opacity: show ? 1 : 0,
            transform: show ? "scale(1)" : "scale(0.5)",
            transition:
              "opacity 0.18s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
            pointerEvents: "none",
            zIndex: 6,
            ...pos,
          }}
        />
      ))}

      {/* Floating Micro-Spec Badge */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: show ? 1 : 0,
          y: show ? 0 : 4,
          scale: show ? 1 : 0.94,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          ...badgePosStyle,
          background: DS.red,
          color: "#FFFFFF",
          fontFamily: DS.mono,
          fontSize: 9.5,
          letterSpacing: "0.04em",
          padding: "1.5px 7px",
          borderRadius: 4,
          whiteSpace: "nowrap",
          pointerEvents: "none",
          zIndex: 7,
          boxShadow: "0 4px 12px rgba(215, 25, 33, 0.35)",
        }}
      >
        {label}
      </motion.span>

      {children}
    </Tag>
  );
}
