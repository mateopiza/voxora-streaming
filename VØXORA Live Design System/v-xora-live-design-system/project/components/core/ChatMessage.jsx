import React from "react";

/**
 * A row in the OmniChatFeed — platform pill, username, translated body,
 * optional tip badge. Translation is inline (violet italic).
 */
export function ChatMessage({ platform, username, message, translated, tipAmount, kind = "message" }) {
  const platformStyles = {
    chaturbate: { bg: "#F97316", fg: "#fff", label: "CB" },
    stripchat:  { bg: "#8B5CF6", fg: "#fff", label: "SC" },
    camsoda:    { bg: "#EF4444", fg: "#fff", label: "CS" },
    system:     { bg: "var(--ink-black)", fg: "#fff", label: "@" },
  };
  const p = platformStyles[platform] || platformStyles.chaturbate;
  const tipStyle = kind === "tip"
    ? { background: "rgba(245,158,11,0.10)", border: "1px solid rgba(245,158,11,0.30)" }
    : {};
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 10,
      padding: "10px 12px", borderRadius: "var(--radius-md)",
      background: "var(--glass-50)", border: "var(--border-glass-soft)",
      ...tipStyle,
    }}>
      <span style={{
        flexShrink: 0,
        width: 22, height: 22, borderRadius: 6,
        fontSize: 10, fontWeight: 900, letterSpacing: "0.05em",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        background: p.bg, color: p.fg,
      }}>{p.label}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--ink-black)" }}>{username}</span>
          {kind === "tip" && tipAmount ? (
            <span style={{
              fontSize: "0.625rem", fontWeight: 900, letterSpacing: "var(--tracking-wider)",
              textTransform: "uppercase", color: "#B45309",
              background: "rgba(245,158,11,0.15)", padding: "2px 8px", borderRadius: "var(--radius-pill)",
            }}>+{tipAmount} tk</span>
          ) : null}
        </div>
        <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: "var(--ink-slate-600)", wordBreak: "break-word" }}>{message}</p>
        {translated ? (
          <p style={{
            margin: "3px 0 0", fontSize: "0.6875rem", color: "var(--brand-violet)",
            fontStyle: "italic",
          }}>→ {translated}</p>
        ) : null}
      </div>
    </div>
  );
}
