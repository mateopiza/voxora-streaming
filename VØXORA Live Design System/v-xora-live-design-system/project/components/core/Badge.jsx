import React from "react";

/**
 * Small uppercase pill. Six tones cover every occurrence in the source
 * (Lanzamiento, Más popular, Disponible, Próximamente, error, cyan/violet counts).
 */
export function Badge({ tone = "cyan", size = "sm", children, style, ...rest }) {
  const tones = {
    brand:    { bg: "linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%)", fg: "#fff", border: "transparent" },
    cyan:     { bg: "rgba(34,211,238,0.20)",  fg: "#088395", border: "transparent" },
    violet:   { bg: "rgba(139,92,246,0.10)",  fg: "#7C3AED", border: "transparent" },
    pink:     { bg: "rgba(236,72,153,0.12)",  fg: "#BE185D", border: "transparent" },
    success:  { bg: "var(--success-bg)",      fg: "var(--success-fg)", border: "var(--success-border)" },
    neutral:  { bg: "#F1F5F9",                fg: "#94A3B8", border: "#E2E8F0" },
    danger:   { bg: "var(--danger-bg)",       fg: "var(--danger-fg)",  border: "var(--danger-border)" },
    dark:     { bg: "var(--ink-black)",       fg: "#fff", border: "transparent" },
  };
  const t = tones[tone] || tones.cyan;
  const sz = size === "xs"
    ? { p: "2px 8px",   f: "0.5rem"    }
    : size === "md"
    ? { p: "4px 12px",  f: "0.6875rem" }
    : { p: "2px 10px",  f: "0.5625rem" };
  return (
    <span
      {...rest}
      style={{
        display: "inline-flex", alignItems: "center", gap: 4,
        padding: sz.p, fontSize: sz.f,
        fontWeight: 900, letterSpacing: "var(--tracking-wider)",
        textTransform: "uppercase",
        background: t.bg, color: t.fg,
        border: t.border === "transparent" ? "0" : `1px solid ${t.border}`,
        borderRadius: "var(--radius-pill)",
        whiteSpace: "nowrap",
        ...style,
      }}
    >{children}</span>
  );
}
