import React from "react";

/** Glass input with a left icon slot — 12px 48px padding, cyan focus ring. */
export function Input({ icon, style, ...rest }) {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {icon ? (
        <span aria-hidden="true" style={{
          position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)",
          color: "var(--brand-violet)", opacity: 0.55,
          display: "inline-flex", pointerEvents: "none",
        }}>{icon}</span>
      ) : null}
      <input
        {...rest}
        style={{
          width: "100%",
          background: "var(--glass-50)",
          border: "var(--border-glass)",
          padding: icon ? "16px 16px 16px 48px" : "16px",
          borderRadius: "var(--radius-md)",
          color: "var(--ink-void)",
          fontFamily: "var(--font-sans)",
          fontSize: "0.875rem",
          outline: "none",
          transition: "box-shadow var(--dur-base), border-color var(--dur-base)",
          boxShadow: "var(--shadow-inner-soft)",
          ...style,
        }}
        onFocus={(e) => { e.currentTarget.style.boxShadow = "0 0 0 3px rgba(34,211,238,0.30)"; rest.onFocus?.(e); }}
        onBlur={(e) => { e.currentTarget.style.boxShadow = "var(--shadow-inner-soft)"; rest.onBlur?.(e); }}
      />
    </div>
  );
}
