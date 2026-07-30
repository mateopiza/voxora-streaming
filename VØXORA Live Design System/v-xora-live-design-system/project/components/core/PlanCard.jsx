import React from "react";
import { Badge } from "./Badge.jsx";
import { Button } from "./Button.jsx";
import { StatTile } from "./StatTile.jsx";

/** Pricing plan card. `highlight` = the Pro tier gradient-tinted variant. */
export function PlanCard({
  name, price, priceLabel,
  credits, liveHours,
  features = [],
  ctaLabel = "Pagar con Bold",
  onCta,
  highlight = false,
  eyebrow,          // e.g. "Lanzamiento"
  ribbon,           // e.g. "Más popular"
  disabled,
}) {
  return (
    <div style={{
      position: "relative",
      background: highlight ? "var(--gradient-pro-card)" : "var(--glass-60)",
      border: highlight ? "1px solid rgba(139,92,246,0.4)" : "var(--border-glass)",
      borderRadius: "var(--radius-2xl)",
      padding: "24px",
      display: "flex", flexDirection: "column", gap: 16,
      boxShadow: highlight ? "var(--shadow-pro)" : "var(--shadow-glass-sm)",
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
    }}>
      {ribbon ? (
        <span style={{
          position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)",
          background: "var(--gradient-brand)", color: "#fff",
          fontSize: "0.5625rem", fontWeight: 900, letterSpacing: "var(--tracking-widest)",
          textTransform: "uppercase",
          padding: "4px 12px", borderRadius: "var(--radius-pill)",
        }}>{ribbon}</span>
      ) : null}

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
          <h3 style={{
            margin: 0, fontSize: "0.875rem", fontWeight: 900,
            letterSpacing: "var(--tracking-widest)", textTransform: "uppercase",
            color: "var(--ink-black)",
          }}>Plan {name}</h3>
          {eyebrow ? <Badge tone="cyan" size="xs">{eyebrow}</Badge> : null}
        </div>
        <p style={{ margin: "4px 0 0", fontSize: "1.5rem", fontWeight: 300, color: "var(--ink-black)", fontFamily: "var(--font-display)" }}>
          {price}
          {priceLabel ? <small style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginLeft: 6 }}>{priceLabel}</small> : null}
        </p>
      </div>

      {(credits != null || liveHours != null) && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {credits != null && <StatTile tone="cyan" value={credits} label="Créditos VOX" />}
          {liveHours != null && <StatTile tone="violet" value={liveHours} unit="h" label="Horas Live" />}
        </div>
      )}

      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: "0.75rem", color: "var(--ink-slate-600)" }}>
        {features.map((f, i) => (
          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontWeight: f.highlight ? 600 : 400, color: f.highlight ? "var(--ink-slate-800)" : undefined }}>
            <span aria-hidden="true" style={{
              width: 14, height: 14, borderRadius: "50%",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              background: f.highlight ? "rgba(245,158,11,0.15)" : "rgba(16,185,129,0.15)",
              color: f.highlight ? "#F59E0B" : "#10B981",
              fontSize: 10, fontWeight: 900, marginTop: 2, flexShrink: 0,
            }}>{f.highlight ? "★" : "✓"}</span>
            <span>{f.label ?? f}</span>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "auto" }}>
        <Button
          variant={highlight ? "brand" : "glass"}
          fullWidth
          onClick={onCta}
          disabled={disabled}
        >{ctaLabel}</Button>
      </div>
    </div>
  );
}
