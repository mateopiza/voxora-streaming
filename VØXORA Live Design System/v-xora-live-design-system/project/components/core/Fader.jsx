import React from "react";
/** Vertical channel fader for the Audio Mixer. */
export function Fader({ value = 60, onChange, label, color = "var(--brand-cyan)" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-black)", fontFamily: "var(--font-display)" }}>{value}</span>
      <input
        type="range" min={0} max={100} value={value}
        onChange={(e) => onChange?.(+e.target.value)}
        style={{
          WebkitAppearance: "slider-vertical",
          appearance: "slider-vertical",
          width: 24, height: 120,
          accentColor: color,
        }}
        orient="vertical"
      />
      <span style={{
        fontSize: 9, fontWeight: 700, letterSpacing: "var(--tracking-wider)",
        textTransform: "uppercase", color: "var(--text-muted)",
      }}>{label}</span>
    </div>
  );
}
