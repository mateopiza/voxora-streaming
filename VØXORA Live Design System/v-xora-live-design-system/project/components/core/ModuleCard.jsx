import React from "react";
import { GlassCard } from "./GlassCard.jsx";
import { IconTile } from "./IconTile.jsx";

/** One VOXORA module — icon tile + name + one-line description. */
export function ModuleCard({ name, description, color, icon }) {
  return (
    <GlassCard tone="60" radius="lg" padding="md" shadow="sm">
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <IconTile color={color}>{icon}</IconTile>
        <span style={{
          fontSize: "0.75rem", fontWeight: 900, color: "var(--ink-black)",
          fontFamily: "var(--font-display)",
        }}>{name}</span>
      </div>
      <p style={{
        margin: 0, fontSize: "0.6875rem", lineHeight: 1.65, color: "var(--text-muted)",
      }}>{description}</p>
    </GlassCard>
  );
}
