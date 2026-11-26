import {
  ArrowUpRight,
  Camera,
  GitBranch,
  Mail,
  MessageCircle,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Reveal, ScrollProgress } from "@/components/layout/scroll-effects";
import { EducationSection } from "@/components/profile/education-section";
import { ProfileHero } from "@/components/profile/profile-hero";
import { ScrollStatement } from "@/components/profile/scroll-statement";
import { TechMarquee } from "@/components/profile/tech-marquee";
import { TechStack } from "@/components/profile/tech-stack";
import {
  type Project,
  ProjectSection,
} from "@/components/projects/project-section";
import { profile } from "@/data/profile";
import { projects as fallbackProjects } from "@/data/projects";
import { b, DS } from "@/lib/ds";

const SOCIALS = [
  { icon: GitBranch, label: "GitHub", href: profile.socials.github },
  { icon: MessageCircle, label: "Discord", href: profile.socials.discord },
  { icon: Camera, label: "Instagram", href: profile.socials.instagram },
  { icon: Mail, label: "Email", href: profile.socials.email },
];

async function getGitHubProjects(): Promise<Project[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/PUKAN223/repos?sort=updated&per_page=6",
      {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github.v3+json" },
      },
    );
    if (!res.ok) return fallbackProjects;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return fallbackProjects;

    return data.map(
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
  } catch {
    return fallbackProjects;
  }
}

export default async function Home() {
  const initialProjects = await getGitHubProjects();

  return (
    <AppShell>
      <ScrollProgress />

      {/* 00 · Full-Viewport Poster Hero: PUKAN + Tilted Nothing Headphone (1) Behind */}
      <ProfileHero />

      {/* 01 · Intro Statement + Static Half-Disc (Spotify API Integrated) */}
      <div className="mt-28 md:mt-32">
        <ScrollStatement />
      </div>

      {/* 02 · Kinetic Tech Marquee Strip */}
      <div className="mt-14 md:mt-20">
        <TechMarquee />
      </div>

      {/* 03 · Selected Works (Pre-rendered on server for zero layout shift) */}
      <div id="projects" className="mt-16 md:mt-24">
        <Reveal>
          <ProjectSection initialProjects={initialProjects} />
        </Reveal>
      </div>

      {/* 04 · Asymmetrical Split: Background & Craft */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start mt-16 md:mt-24">
        <div id="education" className="lg:col-span-5">
          <Reveal>
            <EducationSection />
          </Reveal>
        </div>
        <div id="tech" className="lg:col-span-7">
          <Reveal delay={0.08}>
            <TechStack />
          </Reveal>
        </div>
      </div>

      {/* 05 · Editorial Sign-off & Social Connect */}
      <Reveal y={20}>
        <footer
          style={{
            marginTop: "clamp(64px, 12vw, 112px)",
            paddingTop: 32,
            borderTop: b,
          }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div
                style={{
                  fontFamily: DS.dot,
                  fontSize: 11,
                  color: DS.red,
                  letterSpacing: "0.12em",
                  marginBottom: 10,
                }}
              >
                ● CONNECT
              </div>
              <h2
                style={{
                  fontFamily: DS.font,
                  fontSize: "clamp(28px, 7vw, 44px)",
                  fontWeight: 600,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.1,
                  color: DS.text,
                  margin: 0,
                }}
              >
                Let&apos;s build something
                <br />
                <span
                  style={{
                    fontFamily: DS.dot,
                    fontWeight: 400,
                    letterSpacing: "0.02em",
                  }}
                >
                  memorable
                </span>
              </h2>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "10px 16px",
                      borderRadius: 999,
                      border: b,
                      background: "rgba(255,255,255,0.03)",
                      color: DS.text,
                      fontFamily: DS.font,
                      fontSize: 13,
                      fontWeight: 500,
                      textDecoration: "none",
                    }}
                  >
                    <Icon size={14} />
                    {s.label}
                    <ArrowUpRight size={13} style={{ color: DS.text3 }} />
                  </a>
                );
              })}
            </div>
          </div>

          <div
            style={{
              marginTop: 32,
              paddingTop: 18,
              borderTop: "1px dashed rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: DS.mono,
              fontSize: 11,
              color: DS.text3,
            }}
          >
            <span>© 2026 PUKAN · THAILAND</span>
            <a
              href="/design"
              style={{
                color: DS.text2,
                textDecoration: "none",
              }}
            >
              Design System →
            </a>
          </div>
        </footer>
      </Reveal>
    </AppShell>
  );
}
