import React from "react";

/**
 * Three soft pastel orbs that sit behind glass surfaces — VØXORA's signature
 * canvas texture. Rendered position:absolute; wrap in a position:relative parent.
 */
export function OrbBackdrop({ variant = "trio" }) {
  const orbs = variant === "duo"
    ? [
        { c: "#22D3EE", size: 500, top: "-10%", left: "-10%", blur: 100, opacity: 0.4 },
        { c: "#8B5CF6", size: 600, bottom: "-10%", right: "-10%", blur: 120, opacity: 0.3 },
      ]
    : [
        { c: "#22D3EE", size: 500, top: "-10%", left: "-10%", blur: 100, opacity: 0.4, pulse: true },
        { c: "#8B5CF6", size: 600, bottom: "-10%", right: "-10%", blur: 120, opacity: 0.3 },
        { c: "#EC4899", size: 300, top: "20%", right: "10%", blur: 80, opacity: 0.2 },
      ];
  return (
    <React.Fragment>
      {orbs.map((o, i) => (
        <div
          key={i}
          aria-hidden="true"
          style={{
            position: "absolute",
            width: o.size, height: o.size,
            top: o.top, left: o.left, right: o.right, bottom: o.bottom,
            borderRadius: "50%",
            backgroundColor: o.c,
            mixBlendMode: "multiply",
            filter: `blur(${o.blur}px)`,
            opacity: o.opacity,
            pointerEvents: "none",
            animation: o.pulse ? "voxora-pulse 4s ease-in-out infinite" : undefined,
          }}
        />
      ))}
      <style>{`@keyframes voxora-pulse { 0%,100% { opacity: ${orbs[0].opacity} } 50% { opacity: ${orbs[0].opacity * 0.6} } }`}</style>
    </React.Fragment>
  );
}
