import React from "react";
/** Uppercase widetrack caption above headings — 10px, violet, 700, tracking 0.35em. */
export function Eyebrow({ tone = "violet", children, style, ...rest }) {
  const colors = { violet: "var(--brand-violet)", cyan: "var(--brand-cyan)", pink: "var(--brand-pink)", muted: "var(--text-quiet)" };
  return (
    <p {...rest} style={{
      margin: 0,
      fontSize: "var(--type-eyebrow-size)",
      fontWeight: "var(--type-eyebrow-weight)",
      letterSpacing: "var(--type-eyebrow-tracking)",
      textTransform: "uppercase",
      color: colors[tone] || tone,
      ...style,
    }}>{children}</p>
  );
}
