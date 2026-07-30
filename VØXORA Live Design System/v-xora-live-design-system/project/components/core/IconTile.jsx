import React from "react";
/** Small tinted square holding an icon — the "avatar" for VOXORA modules. */
export function IconTile({ color = "var(--brand-cyan)", size = 28, radius = 8, children, style }) {
  const bg = color.startsWith("var") ? `color-mix(in oklab, ${color} 10%, transparent)` : `${color}1A`;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: size, height: size,
      borderRadius: radius,
      background: bg, color,
      flexShrink: 0,
      ...style,
    }}>{children}</span>
  );
}
