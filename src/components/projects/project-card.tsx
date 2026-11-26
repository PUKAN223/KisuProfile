"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { b, DS } from "@/lib/ds";

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status: string;
  link: string;
}

export function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.985 }}
      style={{
        cursor: "pointer",
        position: "relative",
        zIndex: 1,
        height: "100%",
      }}
      onClick={onClick}
    >
      <div
        style={{
          height: "100%",
          padding: "20px 22px",
          borderRadius: 18,
          background: DS.surf,
          border: b,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 16,
          transition: "border-color 0.2s, background 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = DS.border2;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = DS.border;
        }}
      >
        <div>
          {/* Top metadata row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontFamily: DS.dot,
                fontSize: 10,
                color: DS.text3,
                letterSpacing: "0.08em",
              }}
            >
              PRJ · {String(index + 1).padStart(2, "0")}
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontFamily: DS.mono,
                fontSize: 10,
                color: DS.text2,
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: DS.red,
                }}
              />
              {project.status}
            </span>
          </div>

          {/* Title + Arrow pill */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 8,
            }}
          >
            <h3
              style={{
                fontFamily: DS.font,
                fontSize: 16,
                fontWeight: 600,
                color: DS.text,
                margin: 0,
                lineHeight: 1.3,
                letterSpacing: "-0.02em",
              }}
            >
              {project.title}
            </h3>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: DS.surf2,
                border: b,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: DS.text2 }}
              />
            </div>
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: DS.font,
              fontSize: 13,
              color: DS.text2,
              margin: 0,
              lineHeight: 1.65,
            }}
          >
            {project.description}
          </p>
        </div>

        {/* Bottom dotted divider + Tech chips */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              width: "100%",
              height: 1,
              backgroundImage: `radial-gradient(circle, ${DS.border2} 1px, transparent 1px)`,
              backgroundSize: "6px 1px",
              backgroundRepeat: "repeat-x",
            }}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {project.technologies.map((t) => (
              <span
                key={t}
                style={{
                  fontFamily: DS.mono,
                  fontSize: 10,
                  color: DS.text2,
                  background: DS.bgElevated,
                  border: b,
                  borderRadius: 999,
                  padding: "3px 10px",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
