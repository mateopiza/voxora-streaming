import React from "react";

/** Floating Messenger-style private message / tip bubble. */
export function PrivateBubble({ username, message, translated, tipAmount, avatarColor = "var(--brand-violet)" }) {
  return (
    <div style={{
      display: "flex", alignItems: "flex-end", gap: 10,
      background: "var(--glass-70)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
      border: "var(--border-glass)",
      borderRadius: "var(--radius-2xl)",
      borderBottomRightRadius: 6,
      padding: 14, maxWidth: 320,
      boxShadow: "var(--shadow-glass-lg)",
    }}>
      <span style={{
        width: 36, height: 36, borderRadius: "50%",
        background: avatarColor, color: "#fff", fontWeight: 900, fontSize: 14,
        display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>{username.slice(0, 2).toUpperCase()}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 6 }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--ink-black)" }}>{username}</span>
          {tipAmount != null ? (
            <span style={{
              fontSize: "0.625rem", fontWeight: 900, color: "#B45309",
              background: "rgba(245,158,11,0.15)", padding: "2px 8px", borderRadius: "var(--radius-pill)",
              letterSpacing: "var(--tracking-wider)", textTransform: "uppercase",
            }}>+{tipAmount} tk</span>
          ) : null}
        </div>
        <p style={{ margin: "3px 0 0", fontSize: "0.75rem", color: "var(--ink-slate-600)" }}>{message}</p>
        {translated ? (
          <p style={{ margin: "3px 0 0", fontSize: "0.6875rem", color: "var(--brand-violet)", fontStyle: "italic" }}>→ {translated}</p>
        ) : null}
      </div>
    </div>
  );
}
