"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHead } from "@/components/layout/section-head";
import { InspectFrame } from "@/components/ui/inspect-frame";
import { projects as fallbackProjects } from "@/data/projects";
import { b, DS } from "@/lib/ds";
import { ProjectDetailSheet } from "./project-detail-sheet";

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status: string;
  link: string;
}

export function ProjectSection({
  initialProjects,
}: {
  initialProjects?: Project[];
}) {
  const [active, setActive] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>(
    initialProjects && initialProjects.length > 0
      ? initialProjects
      : fallbackProjects,
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    // Skip client fetch if server already pre-populated the projects
    if (initialProjects && initialProjects.length > 0) return;

    async function fetchProjects() {
      try {
        const res = await fetch(
          "https://api.github.com/users/PUKAN223/repos?sort=updated&per_page=6",
        );
        if (!res.ok) return;
        const data = await res.json();

        const mapped: Project[] = data.map(
          (repo: {
            id: number;
            name: string;
            description: string | null;
            language: string | null;
            html_url: string;
          }) => ({
            id: repo.id.toString(),
            title: repo.name,
            description:
              repo.description ||
              "Designed and engineered with modern web architecture.",
            technologies: repo.language ? [repo.language] : ["TypeScript"],
            status: "Active",
            link: repo.html_url,
          }),
        );

        if (mapped.length > 0) setProjects(mapped);
      } catch (error) {
        console.error("Error fetching github repos:", error);
      }
    }
    fetchProjects();
  }, [initialProjects]);

  return (
    <>
      <section>
        <SectionHead
          index="01"
          title="Selected Work"
          meta={`${projects.length} repositories`}
        />

        <div
          style={{ display: "flex", flexDirection: "column" }}
          onMouseLeave={() => setHoveredId(null)}
        >
          {projects.map((project, i) => {
            const isHovered = hoveredId === project.id;
            const isDimmed = hoveredId !== null && !isHovered;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                animate={{ opacity: isDimmed ? 0.38 : 1 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onClick={() => setActive(project)}
                style={{
                  position: "relative",
                  padding: "16px 0",
                  borderBottom: b,
                  cursor: "pointer",
                }}
              >
                <InspectFrame
                  active={isHovered}
                  label={`inspect · ${project.technologies[0] ?? "repo"}`}
                  badgePosition="top-right"
                  radius={14}
                  padding="8px 10px"
                >
                  <div
                    className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline"
                    style={{ position: "relative", zIndex: 1 }}
                  >
                    {/* Top row on mobile: Index + Title + Arrow */}
                    <div className="md:col-span-4 flex items-center justify-between md:justify-start gap-3.5">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "baseline",
                          gap: 14,
                          minWidth: 0,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: DS.dot,
                            fontSize: 13,
                            color: isHovered ? DS.red : DS.text3,
                            letterSpacing: "0.06em",
                            width: 22,
                            flexShrink: 0,
                          }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3
                          style={{
                            fontFamily: DS.font,
                            fontSize: "clamp(17px, 4.2vw, 19px)",
                            fontWeight: 600,
                            color: DS.text,
                            letterSpacing: "-0.025em",
                            margin: 0,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {project.title}
                        </h3>
                      </div>

                      {/* Mobile arrow indicator */}
                      <span
                        className="flex md:hidden"
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                          color: DS.text3,
                          flexShrink: 0,
                        }}
                      >
                        <ArrowUpRight size={15} />
                      </span>
                    </div>

                    {/* Description */}
                    <div className="md:col-span-5">
                      <p
                        style={{
                          fontFamily: DS.font,
                          fontSize: 13.5,
                          color: DS.text2,
                          margin: 0,
                          lineHeight: 1.55,
                        }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech + Desktop Arrow */}
                    <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 mt-1 md:mt-0">
                      <div
                        style={{ display: "flex", flexWrap: "wrap", gap: 6 }}
                      >
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            style={{
                              fontFamily: DS.mono,
                              fontSize: 10.5,
                              color: isHovered ? DS.text : DS.text3,
                              padding: "2px 9px",
                              borderRadius: 999,
                              border: `1px solid ${
                                isHovered ? DS.border2 : DS.border
                              }`,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div
                        className="hidden md:flex"
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                          color: isHovered ? DS.red : DS.text3,
                          transition: "color 0.2s, transform 0.2s",
                          transform: isHovered
                            ? "translate(2px, -2px)"
                            : "translate(0, 0)",
                          flexShrink: 0,
                        }}
                      >
                        <ArrowUpRight size={15} />
                      </div>
                    </div>
                  </div>
                </InspectFrame>
              </motion.div>
            );
          })}
        </div>
      </section>

      <ProjectDetailSheet
        project={active}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      />
    </>
  );
}
