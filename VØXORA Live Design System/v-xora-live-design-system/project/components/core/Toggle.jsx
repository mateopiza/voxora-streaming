import React from "react";

/** On/off switch — cyan track when active, glass track when idle. */
export function Toggle({ checked, onChange, label, disabled }) {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1 }}>
      <span
        role="switch"
        aria-checked={!!checked}
        onClick={() => !disabled && onChange?.(!checked)}
        style={{
          position: "relative",
          width: 36, height: 20, borderRadius: 999,
          background: checked ? "var(--gradient-brand)" : "rgba(13,8,22,0.15)",
          transition: "background var(--dur-base)",
          border: "var(--border-glass)",
          flexShrink: 0,
        }}>
        <span style={{
          position: "absolute", top: 2, left: checked ? 18 : 2,
          width: 14, height: 14, borderRadius: "50%",
          background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          transition: "left var(--dur-base) var(--ease-out)",
        }}/>
      </span>
      {label ? <span style={{ fontSize: "0.75rem", fontWeight: 500, color: "var(--ink-black)" }}>{label}</span> : null}
    </label>
  );
}
