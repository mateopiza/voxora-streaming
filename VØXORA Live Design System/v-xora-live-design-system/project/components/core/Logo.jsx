import React from "react";

/**
 * The VØXORA wordmark — always font-light, wide tracking, followed by a
 * cyan "LIVE" tag one grade smaller and slightly baseline-lifted.
 */
export function Logo({ size = "md", tag = "LIVE" }) {
  const scale = { sm: "1.25rem", md: "1.5rem", lg: "2rem", xl: "2.5rem" }[size] || size;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-display)" }}>
      <span style={{
        fontSize: scale,
        fontWeight: "var(--type-wordmark-weight)",
        letterSpacing: "var(--type-wordmark-tracking)",
        color: "var(--ink-void)",
        lineHeight: 1,
      }}>VØXORA</span>
      {tag ? (
        <span style={{
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: "var(--tracking-widest)",
          color: "var(--brand-cyan)",
          marginTop: 4,
        }}>{tag}</span>
      ) : null}
    </div>
  );
}
