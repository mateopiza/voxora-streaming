import React from "react";

/**
 * The primary VØXORA CTA. Variants:
 * - "brand" gradient cyan→violet, white text, uppercase widetrack.
 * - "glass" translucent white pill for secondary (Login, back).
 * - "dark"  #0D0816 solid — Enterprise / Contactar Ventas.
 * - "ghost" no fill, just text (footer, "Back to home").
 * - "gradient-outline" 1px gradient border wrapping a glass fill.
 */
export function Button({
  variant = "brand",
  size = "md",
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  disabled,
  as: Tag = "button",
  children,
  style,
  ...rest
}) {
  const sizes = {
    xs: { padY: 6,  padX: 12, font: "0.625rem", radius: "var(--radius-pill)" },
    sm: { padY: 8,  padX: 16, font: "0.6875rem", radius: "var(--radius-pill)" },
    md: { padY: 14, padX: 24, font: "0.75rem",  radius: "var(--radius-md)"   },
    lg: { padY: 16, padX: 32, font: "0.875rem", radius: "var(--radius-2xl)"  },
  };
  const s = sizes[size] || sizes.md;

  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 8,
    padding: `${s.padY}px ${s.padX}px`,
    fontSize: s.font,
    fontFamily: "var(--font-sans)",
    fontWeight: 700,
    letterSpacing: "var(--tracking-widest)",
    textTransform: "uppercase",
    borderRadius: s.radius,
    border: "0",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background var(--dur-base)",
    width: fullWidth ? "100%" : undefined,
  };

  let vs = {};
  if (variant === "brand") {
    vs = {
      background: "var(--gradient-brand)",
      color: "var(--text-on-accent)",
      boxShadow: "var(--shadow-cta)",
    };
  } else if (variant === "glass") {
    vs = {
      background: "var(--glass-50)",
      border: "var(--border-glass)",
      color: "var(--ink-black)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
    };
  } else if (variant === "dark") {
    vs = { background: "var(--ink-black)", color: "var(--text-on-accent)" };
  } else if (variant === "ghost") {
    vs = {
      background: "transparent", color: "var(--text-muted)",
      textTransform: "uppercase", boxShadow: "none",
    };
  } else if (variant === "gradient-outline") {
    return (
      <Tag
        disabled={disabled}
        style={{ ...base, padding: 1, background: "var(--gradient-brand-tri)", ...style }}
        onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = "scale(0.99)")}
        onMouseUp={(e) => (e.currentTarget.style.transform = "")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
        {...rest}
      >
        <span style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
          width: "100%",
          padding: `${s.padY - 1}px ${s.padX - 1}px`,
          borderRadius: `calc(${s.radius} - 1px)`,
          background: "rgba(255,255,255,0.10)",
          backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
          color: "var(--text-on-accent)", fontWeight: 700,
          letterSpacing: "var(--tracking-widest)", textTransform: "uppercase",
          fontSize: s.font,
        }}>
          {leadingIcon}{children}{trailingIcon}
        </span>
      </Tag>
    );
  }

  return (
    <Tag
      disabled={disabled}
      style={{ ...base, ...vs, ...style }}
      onMouseEnter={(e) => !disabled && variant === "brand" && (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
      {...rest}
    >
      {leadingIcon}{children}{trailingIcon}
    </Tag>
  );
}
