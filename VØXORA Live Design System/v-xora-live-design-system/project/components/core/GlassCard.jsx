import React from "react";

/**
 * Translucent white card with backdrop-blur, hairline white border and a soft
 * purpled drop-shadow. Every surface in VØXORA is one of these.
 */
export function GlassCard({
  tone = "60",          // 40 | 50 | 60 | 70
  radius = "2xl",       // xs..3xl | pill
  padding = "lg",       // sm | md | lg | xl
  shadow = "md",        // none | sm | md | lg | auth | pro
  blur = "xl",          // md | lg | xl
  as: Tag = "div",
  style,
  children,
  ...rest
}) {
  const bg = ({
    "40": "var(--glass-40)", "50": "var(--glass-50)",
    "60": "var(--glass-60)", "70": "var(--glass-70)",
  })[tone] || tone;
  const rad = ({
    xs: "var(--radius-xs)", sm: "var(--radius-sm)", md: "var(--radius-md)",
    lg: "var(--radius-lg)", xl: "var(--radius-xl)", "2xl": "var(--radius-2xl)",
    "3xl": "var(--radius-3xl)", pill: "var(--radius-pill)",
  })[radius] || radius;
  const pad = ({
    sm: "1rem", md: "1.25rem", lg: "1.5rem", xl: "2rem",
  })[padding] || padding;
  const sh = ({
    none: "none",
    sm: "var(--shadow-glass-sm)",
    md: "var(--shadow-glass)",
    lg: "var(--shadow-glass-lg)",
    auth: "var(--shadow-glass-auth)",
    pro: "var(--shadow-pro)",
  })[shadow] || shadow;
  const bl = ({ md: "16px", lg: "24px", xl: "32px" })[blur] || blur;

  return (
    <Tag
      style={{
        background: bg,
        backdropFilter: `blur(${bl})`,
        WebkitBackdropFilter: `blur(${bl})`,
        border: "var(--border-glass)",
        borderRadius: rad,
        padding: pad,
        boxShadow: sh,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
