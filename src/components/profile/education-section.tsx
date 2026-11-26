"use client";

import { motion } from "framer-motion";
import { SectionHead } from "@/components/layout/section-head";
import { education } from "@/data/education";
import { b, DS } from "@/lib/ds";

export function EducationSection() {
  return (
    <section>
      <SectionHead
        index="02"
        title="Background"
        meta={`${education.length} milestones`}
      />

      <div style={{ display: "flex", flexDirection: "column" }}>
        {education.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            style={{
              padding: "22px 0",
              borderBottom:
                i < education.length - 1
                  ? "1px dashed rgba(255,255,255,0.08)"
                  : "none",
              display: "grid",
              gridTemplateColumns: "44px 1fr",
              gap: 16,
              alignItems: "start",
            }}
          >
            {item.logo ? (
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.03)",
                  border: b,
                  padding: 7,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={item.logo}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            ) : (
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: DS.red,
                }}
              />
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                <h3
                  style={{
                    fontFamily: DS.font,
                    fontSize: 16,
                    fontWeight: 600,
                    color: DS.text,
                    letterSpacing: "-0.02em",
                    margin: 0,
                  }}
                >
                  {item.title}
                </h3>
                <span
                  style={{
                    fontFamily: DS.dot,
                    fontSize: 11,
                    color: item.period === "Present" ? DS.red : DS.text3,
                    letterSpacing: "0.06em",
                  }}
                >
                  {item.period.toUpperCase()}
                </span>
              </div>

              <p
                style={{
                  fontFamily: DS.mono,
                  fontSize: 11.5,
                  color: DS.text2,
                  margin: 0,
                }}
              >
                {item.institution}
              </p>

              <p
                style={{
                  fontFamily: DS.font,
                  fontSize: 13.5,
                  color: DS.text2,
                  lineHeight: 1.65,
                  margin: "2px 0 4px",
                }}
              >
                {item.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: DS.mono,
                      fontSize: 10.5,
                      color: DS.text3,
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
