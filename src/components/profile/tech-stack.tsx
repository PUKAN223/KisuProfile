"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SectionHead } from "@/components/layout/section-head";
import { InspectFrame } from "@/components/ui/inspect-frame";
import { allTech, techStack } from "@/data/techstack";
import { DS } from "@/lib/ds";

// Stack Synergy Graph: Hovering or tapping a tool highlights the ecosystem tools used together
const SYNERGY_MAP: Record<string, string[]> = {
  TypeScript: ["Next.js", "React", "Bun", "Elysia", "Node.js", "Prisma"],
  Python: ["OpenAI API", "Anthropic", "MCP", "Linux"],
  "C++": ["C", "Linux", "Git"],
  C: ["C++", "Linux"],
  JavaScript: ["TypeScript", "React", "Next.js", "Node.js"],
  Bash: ["Linux", "Docker", "Git", "GitHub Actions"],
  "Next.js": ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
  React: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  "Tailwind CSS": ["Next.js", "React", "Framer Motion"],
  "Framer Motion": ["React", "Next.js", "Tailwind CSS"],
  Bun: ["Elysia", "TypeScript", "Docker"],
  Elysia: ["Bun", "TypeScript", "PostgreSQL", "Prisma"],
  "Node.js": ["TypeScript", "JavaScript", "Prisma", "PostgreSQL"],
  PostgreSQL: ["Prisma", "Supabase", "Elysia"],
  Prisma: ["PostgreSQL", "TypeScript", "Next.js", "Elysia"],
  Redis: ["PostgreSQL", "Docker", "Bun"],
  Supabase: ["PostgreSQL", "Next.js", "TypeScript"],
  "OpenAI API": ["MCP", "Anthropic", "Python", "TypeScript"],
  MCP: ["Anthropic", "OpenAI API", "TypeScript", "Elysia"],
  Anthropic: ["MCP", "OpenAI API", "TypeScript"],
  Git: ["GitHub Actions", "Linux", "Bash"],
  Docker: ["Linux", "Bash", "PostgreSQL", "Redis"],
  Vercel: ["Next.js", "GitHub Actions", "Git"],
  "GitHub Actions": ["Git", "Docker", "Vercel"],
  Linux: ["Bash", "Docker", "Git", "C++"],
};

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [focusedName, setFocusedName] = useState<string | null>("Next.js");
  const [isInteracting, setIsInteracting] = useState(false);

  const categories = ["All", ...techStack.map((g) => g.category)];

  const allItems = techStack.flatMap((g) =>
    g.items.map((item) => ({
      name: item.name,
      icon: item.icon,
      color: g.color,
      category: g.category,
    })),
  );

  const filteredTools =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  // Auto-cycle through tools over time when the user isn't actively hovering/tapping
  useEffect(() => {
    if (isInteracting || filteredTools.length === 0) return;

    const timer = setInterval(() => {
      setFocusedName((prev) => {
        const currentIndex = filteredTools.findIndex((t) => t.name === prev);
        const nextIndex = (currentIndex + 1) % filteredTools.length;
        return filteredTools[nextIndex]?.name ?? filteredTools[0].name;
      });
    }, 2600);

    return () => clearInterval(timer);
  }, [isInteracting, filteredTools]);

  const relatedList = focusedName ? (SYNERGY_MAP[focusedName] ?? []) : [];

  return (
    <section>
      <SectionHead
        index="03"
        title="Craft & Stack"
        meta={
          focusedName
            ? `${focusedName} + ${relatedList.length} linked`
            : `${allTech.length} modules`
        }
      />

      {/* ── Category Filter Pills + Count Badges ─────────────────────────── */}
      <div
        style={{
          display: "flex",
          gap: 6,
          overflowX: "auto",
          padding: "8px 0 18px",
          scrollbarWidth: "none",
        }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          const count =
            cat === "All"
              ? allItems.length
              : allItems.filter((i) => i.category === cat).length;

          return (
            <button
              type="button"
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                const nextList =
                  cat === "All"
                    ? allItems
                    : allItems.filter((i) => i.category === cat);
                setFocusedName(nextList[0]?.name ?? null);
                setIsInteracting(false);
              }}
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: DS.font,
                fontSize: 12.5,
                fontWeight: 500,
                padding: "6px 13px",
                borderRadius: 999,
                border: "none",
                background: "transparent",
                color: isActive ? DS.text : DS.text3,
                cursor: "pointer",
                whiteSpace: "nowrap",
                zIndex: 1,
                transition: "color 0.18s",
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="tech-cat-pill"
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.08)",
                    border: `1px solid ${DS.border2}`,
                    zIndex: -1,
                  }}
                />
              )}
              <span>{cat}</span>
              <span
                style={{
                  fontFamily: DS.mono,
                  fontSize: 10,
                  color: isActive ? DS.red : DS.text3,
                }}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Interactive Ecosystem Cloud (Auto-cycles + Hover/Tap override) ── */}
      <motion.div
        layout
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        {filteredTools.map((tool) => {
          const isSelected = focusedName === tool.name;
          const isRelated = relatedList.includes(tool.name);
          const isDimmed =
            focusedName !== null && !isSelected && !isRelated;

          return (
            <motion.div
              layout
              key={tool.name}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{
                opacity: isDimmed ? 0.34 : 1,
                scale: 1,
              }}
              transition={{ duration: 0.28 }}
              onMouseEnter={() => {
                setIsInteracting(true);
                setFocusedName(tool.name);
              }}
              onClick={() => {
                setFocusedName(tool.name);
              }}
            >
              <InspectFrame
                active={isSelected}
                label={tool.category}
                badgePosition="top-right"
                radius={999}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 14px",
                    borderRadius: 999,
                    background: isSelected
                      ? "rgba(255,255,255,0.09)"
                      : isRelated
                        ? "rgba(255,255,255,0.045)"
                        : "rgba(255,255,255,0.025)",
                    border: `1px solid ${
                      isSelected
                        ? DS.border2
                        : isRelated
                          ? "rgba(215, 25, 33, 0.35)"
                          : DS.border
                    }`,
                    cursor: "pointer",
                    transition: "all 0.18s ease",
                  }}
                >
                  <Icon
                    icon={tool.icon}
                    style={{ color: tool.color, fontSize: 15 }}
                  />
                  <span
                    style={{
                      fontFamily: DS.font,
                      fontSize: 12.5,
                      fontWeight: isSelected ? 600 : 500,
                      color: isSelected || isRelated ? DS.text : DS.text2,
                    }}
                  >
                    {tool.name}
                  </span>

                  {/* Subtle Red Link Dot on tools that pair with the hovered tool */}
                  {isRelated && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: DS.red,
                      }}
                    />
                  )}
                </div>
              </InspectFrame>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
