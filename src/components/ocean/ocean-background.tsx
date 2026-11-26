"use client";

import Image from "next/image";

export function OceanBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden">
      {/* Subtle monochrome background photograph */}
      <Image
        src="/landscape.jpg"
        alt=""
        fill
        priority
        quality={85}
        className="object-cover object-center"
        style={{
          filter:
            "brightness(0.32) contrast(1.08) saturate(0.15) grayscale(0.75) blur(3px)",
          transform: "scale(1.05)",
        }}
      />
      {/* Deep charcoal wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 90% 80% at 50% 15%, rgba(9, 9, 11, 0.65) 0%, rgba(9, 9, 11, 0.92) 100%)",
        }}
      />
      {/* Clean 32px architectural grid overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: [
            "linear-gradient(to right, rgba(255, 255, 255, 0.026) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(255, 255, 255, 0.026) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)",
        }}
      />
    </div>
  );
}
