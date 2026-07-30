import React from "react";

/**
 * Pill-shaped segmented control. Used for the language switcher AND as the
 * primary tab bar in the single-view (no-scroll) app layout.
 */
export function SegmentedTabs({ value, onChange, items = [], size = "md", tone = "dark" }) {
  const sizes = {
    sm: { padY: 4, padX: 12, font: "0.625rem", gap: 2 },
    md: { padY: 8, padX: 16, font: "0.6875rem", gap: 4 },
    lg: { padY: 12, padX: 24, font: "0.75rem", gap: 4 },
  }[size] || {};
  const activeBg = tone === "brand" ? "var(--gradient-brand)" : "var(--ink-black)";
  return (
    <div style={{
      display: "inline-flex", gap: sizes.gap,
      padding: 4,
      background: "var(--glass-50)",
      backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
      border: "var(--border-glass)",
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-glass)",
    }}>
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            onClick={() => onChange?.(it.value)}
            style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: `${sizes.padY}px ${sizes.padX}px`,
              fontSize: sizes.font,
              fontWeight: 700, letterSpacing: "var(--tracking-wider)",
              textTransform: "uppercase",
              border: 0, cursor: "pointer",
              borderRadius: "var(--radius-pill)",
              background: active ? activeBg : "transparent",
              color: active ? "#fff" : "var(--ink-black)",
              boxShadow: active ? "0 4px 12px rgba(13,8,22,0.15)" : "none",
              transition: "background var(--dur-base), color var(--dur-base)",
            }}
          >
            {it.icon}{it.label}
          </button>
        );
      })}
    </div>
  );
}
