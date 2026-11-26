import { DS } from "@/lib/ds";

export function SectionHead({
  index,
  title,
  meta,
}: {
  index: string;
  title: string;
  meta?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 16,
        paddingBottom: 14,
        marginBottom: 8,
        borderBottom: `1px solid ${DS.border}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
        <span
          style={{
            fontFamily: DS.dot,
            fontSize: 13,
            color: DS.red,
            letterSpacing: "0.06em",
          }}
        >
          {index}
        </span>
        <h2
          style={{
            fontFamily: DS.font,
            fontSize: "clamp(22px, 5vw, 28px)",
            fontWeight: 600,
            letterSpacing: "-0.03em",
            color: DS.text,
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          {title}
        </h2>
      </div>
      {meta && (
        <span
          style={{
            fontFamily: DS.mono,
            fontSize: 11,
            color: DS.text3,
            textAlign: "right",
            paddingBottom: 3,
          }}
        >
          {meta}
        </span>
      )}
    </div>
  );
}
