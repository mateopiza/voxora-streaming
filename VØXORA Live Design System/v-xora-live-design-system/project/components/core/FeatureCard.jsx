import React from "react";
import { GlassCard } from "./GlassCard.jsx";

/** Landing feature card: icon + title + one-line copy. */
export function FeatureCard({ icon, title, children, iconColor = "var(--brand-cyan)" }) {
  return (
    <GlassCard tone="50" radius="xl" padding="lg" shadow="md">
      <div style={{ color: iconColor, marginBottom: 16, display: "inline-flex" }}>{icon}</div>
      <h3 style={{
        margin: 0, marginBottom: 6, fontSize: "0.875rem", fontWeight: 700,
        color: "var(--ink-black)", fontFamily: "var(--font-display)",
      }}>{title}</h3>
      <p style={{
        margin: 0, fontSize: "0.75rem", lineHeight: 1.65,
        color: "var(--text-muted)",
      }}>{children}</p>
    </GlassCard>
  );
}
