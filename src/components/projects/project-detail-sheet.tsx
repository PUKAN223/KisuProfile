"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { b, DS } from "@/lib/ds";

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status: string;
  link: string;
}

const STATUS_COLOR: Record<string, string> = {
  Active: DS.red,
  Building: DS.amber,
  Archived: DS.text3,
};

const ease = [0.16, 1, 0.3, 1] as const;

export function ProjectDetailSheet({
  project,
  onOpenChange,
}: {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
}) {
  if (!project) return null;

  const statusColor = STATUS_COLOR[project.status] ?? DS.text3;

  return (
    <Sheet open={!!project} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="p-0 flex flex-col overflow-y-auto"
        style={{
          height: "min(560px, 86svh)",
          background: "rgba(12, 12, 15, 0.92)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderTop: `1px solid ${DS.border2}`,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          outline: "none",
        }}
      >
        <SheetHeader className="sr-only">
          <SheetTitle>{project.title}</SheetTitle>
        </SheetHeader>

        {/* Drag handle */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "14px 0 2px",
          }}
        >
          <div
            style={{
              width: 40,
              height: 4,
              background: "rgba(255,255,255,0.16)",
              borderRadius: 999,
            }}
          />
        </div>

        {/* Top bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease }}
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 24px",
            borderBottom: b,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <h2
              style={{
                fontFamily: DS.font,
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "-0.025em",
                color: DS.text,
                margin: 0,
              }}
            >
              {project.title}
            </h2>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontFamily: DS.mono,
                fontSize: 10,
                color: DS.text2,
                background: "rgba(255,255,255,0.04)",
                border: b,
                padding: "3px 10px",
                borderRadius: 999,
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: statusColor,
                }}
              />
              {project.status}
            </span>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onOpenChange(false)}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
              border: b,
              cursor: "pointer",
              color: DS.text2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Close"
          >
            <X size={14} />
          </motion.button>
        </motion.div>

        {/* Body with staggered spring entrance */}
        <div style={{ padding: "24px", flex: 1 }}>
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.1, ease }}
            style={{
              fontFamily: DS.font,
              fontSize: 14.5,
              color: DS.text2,
              lineHeight: 1.75,
              marginBottom: 28,
            }}
          >
            {project.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.16, ease }}
            style={{ marginBottom: 28 }}
          >
            <p
              style={{
                fontFamily: DS.dot,
                fontSize: 11,
                color: DS.text3,
                letterSpacing: "0.08em",
                marginBottom: 12,
              }}
            >
              TECH STACK
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {project.technologies.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.2 + i * 0.04, ease }}
                  style={{
                    fontFamily: DS.mono,
                    fontSize: 11,
                    color: DS.text,
                    background: "rgba(255,255,255,0.04)",
                    border: b,
                    borderRadius: 999,
                    padding: "6px 14px",
                  }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, delay: 0.22, ease }}
          >
            <p
              style={{
                fontFamily: DS.dot,
                fontSize: 11,
                color: DS.text3,
                letterSpacing: "0.08em",
                marginBottom: 10,
              }}
            >
              OVERVIEW
            </p>
            <p
              style={{
                fontFamily: DS.font,
                fontSize: 13.5,
                color: DS.text2,
                lineHeight: 1.75,
              }}
            >
              Source repository, commit history, and technical documentation are
              available on GitHub.
            </p>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26, ease }}
          style={{ padding: "0 24px 28px" }}
        >
          <motion.a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "14px",
              fontFamily: DS.font,
              fontSize: 13.5,
              fontWeight: 600,
              color: DS.bg,
              background: DS.text,
              textDecoration: "none",
              borderRadius: 999,
            }}
          >
            Open on GitHub
            <ArrowUpRight size={15} />
          </motion.a>
        </motion.div>
      </SheetContent>
    </Sheet>
  );
}
