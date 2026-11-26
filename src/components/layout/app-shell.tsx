"use client";

import { OceanBackground } from "../ocean/ocean-background";
import { Navbar } from "./navbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <OceanBackground />
      <Navbar />
      <main
        className="relative z-10 max-w-5xl mx-auto w-full px-5 sm:px-8 pt-10 md:pt-28 pb-32 md:pb-20"
        style={{ overflowX: "hidden" }}
      >
        {children}
      </main>
    </>
  );
}
