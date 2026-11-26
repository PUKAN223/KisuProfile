"use client";

import { motion } from "framer-motion";
import { FolderGit2, GraduationCap, Layers, User } from "lucide-react";
import { useEffect, useState } from "react";
import { b, DS } from "@/lib/ds";

const NAV_ITEMS = [
  { label: "Home", href: "#home", icon: User },
  { label: "Work", href: "#projects", icon: FolderGit2 },
  { label: "Story", href: "#education", icon: GraduationCap },
  { label: "Craft", href: "#tech", icon: Layers },
];

export function Navbar() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.querySelector(
          NAV_ITEMS[i].href,
        ) as HTMLElement | null;
        if (el && el.offsetTop <= scrollPos) {
          setActive(NAV_ITEMS[i].href);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href) as HTMLElement | null;
    if (target) {
      window.scrollTo({
        top: href === "#home" ? 0 : target.offsetTop - 84,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* Desktop: floating top pill */}
      <motion.header
        className="hidden md:flex"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 20,
          left: 0,
          right: 0,
          zIndex: 50,
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            padding: "5px 6px",
            background: scrolled ? DS.glass : "rgba(18,18,21,0.5)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: b,
            borderRadius: 999,
            pointerEvents: "auto",
            transition: "background 0.25s",
          }}
        >
          <a
            href="#home"
            onClick={(e) => go(e, "#home")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "6px 14px 6px 10px",
              textDecoration: "none",
              borderRight: b,
              marginRight: 4,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: DS.red,
              }}
            />
            <span
              style={{
                fontFamily: DS.dot,
                fontSize: 12,
                color: DS.text,
                letterSpacing: "0.1em",
              }}
            >
              PUKAN
            </span>
          </a>

          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                style={{
                  position: "relative",
                  padding: "7px 15px",
                  fontFamily: DS.font,
                  fontSize: 12.5,
                  fontWeight: 500,
                  color: isActive ? DS.text : DS.text2,
                  textDecoration: "none",
                  transition: "color 0.2s",
                  zIndex: 1,
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill-desktop"
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.08)",
                      zIndex: -1,
                    }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>
      </motion.header>

      {/* Mobile: fixed bottom dock with fixed equal-width items */}
      <div
        className="flex md:hidden"
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: "calc(12px + env(safe-area-inset-bottom))",
          zIndex: 50,
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            alignItems: "center",
            gap: 2,
            padding: 5,
            width: "min(336px, calc(100vw - 28px))",
            borderRadius: 999,
            pointerEvents: "auto",
            background: "rgba(16, 16, 19, 0.86)",
            backdropFilter: "blur(22px)",
            WebkitBackdropFilter: "blur(22px)",
            border: `1px solid ${DS.border2}`,
            boxShadow: "0 14px 40px rgba(0,0,0,0.55)",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                aria-label={item.label}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  height: 38,
                  borderRadius: 999,
                  color: isActive ? DS.text : DS.text2,
                  textDecoration: "none",
                  fontFamily: DS.font,
                  fontSize: 12,
                  fontWeight: 500,
                  zIndex: 1,
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill-mobile"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.1)",
                      zIndex: -1,
                    }}
                  />
                )}
                <Icon
                  size={14}
                  style={{ color: isActive ? DS.red : "inherit" }}
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </motion.nav>
      </div>
    </>
  );
}
