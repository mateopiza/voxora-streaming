import React from "react";

/**
 * The two-color balance tile used for Créditos VOX (cyan) and Horas Live (violet).
 * Value on top, uppercase eyebrow beneath.
 */
export function StatTile({ value, label, unit, tone = "cyan", icon }) {
  const tones = {
    cyan:   { bg: "rgba(34,211,238,0.10)", fg: "#088395" },
    violet: { bg: "rgba(139,92,246,0.10)", fg: "#7C3AED" },
    pink:   { bg: "rgba(236,72,153,0.10)", fg: "#BE185D" },
    amber:  { bg: "rgba(245,158,11,0.12)", fg: "#B45309" },
    emerald:{ bg: "rgba(16,185,129,0.10)", fg: "#059669" },
  };
  const t = tones[tone] || tones.cyan;
  return (
    <div style={{
      background: t.bg,
      borderRadius: "var(--radius-md)",
      padding: "12px 14px",
      display: "flex", flexDirection: "column", gap: 4,
    }}>
      <span style={{
        fontSize: "1.25rem", fontWeight: 900, lineHeight: 1,
        color: "var(--ink-black)", fontFamily: "var(--font-display)",
      }}>{value}{unit ? <small style={{ fontSize: "0.75rem", fontWeight: 500, marginLeft: 4, color: t.fg }}>{unit}</small> : null}</span>
      <span style={{
        fontSize: "0.5625rem", fontWeight: 700, letterSpacing: "var(--tracking-wider)",
        textTransform: "uppercase", color: t.fg,
        display: "inline-flex", alignItems: "center", gap: 4,
      }}>{icon}{label}</span>
    </div>
  );
}
