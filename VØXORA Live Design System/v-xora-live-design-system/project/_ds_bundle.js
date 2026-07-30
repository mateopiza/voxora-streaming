/* @ds-bundle: {"format":4,"namespace":"VXORALiveDesignSystem_d19400","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"ChatMessage","sourcePath":"components/core/ChatMessage.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Fader","sourcePath":"components/core/Fader.jsx"},{"name":"FeatureCard","sourcePath":"components/core/FeatureCard.jsx"},{"name":"GlassCard","sourcePath":"components/core/GlassCard.jsx"},{"name":"IconTile","sourcePath":"components/core/IconTile.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"ModuleCard","sourcePath":"components/core/ModuleCard.jsx"},{"name":"OrbBackdrop","sourcePath":"components/core/OrbBackdrop.jsx"},{"name":"PlanCard","sourcePath":"components/core/PlanCard.jsx"},{"name":"PrivateBubble","sourcePath":"components/core/PrivateBubble.jsx"},{"name":"SegmentedTabs","sourcePath":"components/core/SegmentedTabs.jsx"},{"name":"StatTile","sourcePath":"components/core/StatTile.jsx"},{"name":"Toggle","sourcePath":"components/core/Toggle.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"5a11b12e30f3","components/core/Button.jsx":"68e53c1b0790","components/core/ChatMessage.jsx":"0b8d23a0d4db","components/core/Eyebrow.jsx":"9a252b814d1b","components/core/Fader.jsx":"f1ac573f2af5","components/core/FeatureCard.jsx":"b189a2b154bf","components/core/GlassCard.jsx":"b7a97edb9518","components/core/IconTile.jsx":"6691042cf9bb","components/core/Input.jsx":"5dafddc548b5","components/core/Logo.jsx":"39b9404c6afa","components/core/ModuleCard.jsx":"5579c24a37ac","components/core/OrbBackdrop.jsx":"71d433081875","components/core/PlanCard.jsx":"5271e243a854","components/core/PrivateBubble.jsx":"630a55a611d8","components/core/SegmentedTabs.jsx":"787a5c7dac5b","components/core/StatTile.jsx":"40cb9b39cf60","components/core/Toggle.jsx":"d991a3b3a82b","ui_kits/voxora_live/AgentView.jsx":"120ddc14779c","ui_kits/voxora_live/ConnectView.jsx":"0c47641ae9cc","ui_kits/voxora_live/Header.jsx":"b8a8c7480aa9","ui_kits/voxora_live/MixerView.jsx":"a92fa6c04500","ui_kits/voxora_live/StudioView.jsx":"4b8116b5b495","ui_kits/voxora_live/TabBar.jsx":"3f220a5310b1","ui_kits/voxora_live/VoiceView.jsx":"6c034b60fd21"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.VXORALiveDesignSystem_d19400 = window.VXORALiveDesignSystem_d19400 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small uppercase pill. Six tones cover every occurrence in the source
 * (Lanzamiento, Más popular, Disponible, Próximamente, error, cyan/violet counts).
 */
function Badge({
  tone = "cyan",
  size = "sm",
  children,
  style,
  ...rest
}) {
  const tones = {
    brand: {
      bg: "linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%)",
      fg: "#fff",
      border: "transparent"
    },
    cyan: {
      bg: "rgba(34,211,238,0.20)",
      fg: "#088395",
      border: "transparent"
    },
    violet: {
      bg: "rgba(139,92,246,0.10)",
      fg: "#7C3AED",
      border: "transparent"
    },
    pink: {
      bg: "rgba(236,72,153,0.12)",
      fg: "#BE185D",
      border: "transparent"
    },
    success: {
      bg: "var(--success-bg)",
      fg: "var(--success-fg)",
      border: "var(--success-border)"
    },
    neutral: {
      bg: "#F1F5F9",
      fg: "#94A3B8",
      border: "#E2E8F0"
    },
    danger: {
      bg: "var(--danger-bg)",
      fg: "var(--danger-fg)",
      border: "var(--danger-border)"
    },
    dark: {
      bg: "var(--ink-black)",
      fg: "#fff",
      border: "transparent"
    }
  };
  const t = tones[tone] || tones.cyan;
  const sz = size === "xs" ? {
    p: "2px 8px",
    f: "0.5rem"
  } : size === "md" ? {
    p: "4px 12px",
    f: "0.6875rem"
  } : {
    p: "2px 10px",
    f: "0.5625rem"
  };
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: sz.p,
      fontSize: sz.f,
      fontWeight: 900,
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      background: t.bg,
      color: t.fg,
      border: t.border === "transparent" ? "0" : `1px solid ${t.border}`,
      borderRadius: "var(--radius-pill)",
      whiteSpace: "nowrap",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The primary VØXORA CTA. Variants:
 * - "brand" gradient cyan→violet, white text, uppercase widetrack.
 * - "glass" translucent white pill for secondary (Login, back).
 * - "dark"  #0D0816 solid — Enterprise / Contactar Ventas.
 * - "ghost" no fill, just text (footer, "Back to home").
 * - "gradient-outline" 1px gradient border wrapping a glass fill.
 */
function Button({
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
    xs: {
      padY: 6,
      padX: 12,
      font: "0.625rem",
      radius: "var(--radius-pill)"
    },
    sm: {
      padY: 8,
      padX: 16,
      font: "0.6875rem",
      radius: "var(--radius-pill)"
    },
    md: {
      padY: 14,
      padX: 24,
      font: "0.75rem",
      radius: "var(--radius-md)"
    },
    lg: {
      padY: 16,
      padX: 32,
      font: "0.875rem",
      radius: "var(--radius-2xl)"
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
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
    width: fullWidth ? "100%" : undefined
  };
  let vs = {};
  if (variant === "brand") {
    vs = {
      background: "var(--gradient-brand)",
      color: "var(--text-on-accent)",
      boxShadow: "var(--shadow-cta)"
    };
  } else if (variant === "glass") {
    vs = {
      background: "var(--glass-50)",
      border: "var(--border-glass)",
      color: "var(--ink-black)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)"
    };
  } else if (variant === "dark") {
    vs = {
      background: "var(--ink-black)",
      color: "var(--text-on-accent)"
    };
  } else if (variant === "ghost") {
    vs = {
      background: "transparent",
      color: "var(--text-muted)",
      textTransform: "uppercase",
      boxShadow: "none"
    };
  } else if (variant === "gradient-outline") {
    return /*#__PURE__*/React.createElement(Tag, _extends({
      disabled: disabled,
      style: {
        ...base,
        padding: 1,
        background: "var(--gradient-brand-tri)",
        ...style
      },
      onMouseDown: e => !disabled && (e.currentTarget.style.transform = "scale(0.99)"),
      onMouseUp: e => e.currentTarget.style.transform = "",
      onMouseLeave: e => e.currentTarget.style.transform = ""
    }, rest), /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        width: "100%",
        padding: `${s.padY - 1}px ${s.padX - 1}px`,
        borderRadius: `calc(${s.radius} - 1px)`,
        background: "rgba(255,255,255,0.10)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        color: "var(--text-on-accent)",
        fontWeight: 700,
        letterSpacing: "var(--tracking-widest)",
        textTransform: "uppercase",
        fontSize: s.font
      }
    }, leadingIcon, children, trailingIcon));
  }
  return /*#__PURE__*/React.createElement(Tag, _extends({
    disabled: disabled,
    style: {
      ...base,
      ...vs,
      ...style
    },
    onMouseEnter: e => !disabled && variant === "brand" && (e.currentTarget.style.transform = "scale(1.03)"),
    onMouseLeave: e => e.currentTarget.style.transform = ""
  }, rest), leadingIcon, children, trailingIcon);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/ChatMessage.jsx
try { (() => {
/**
 * A row in the OmniChatFeed — platform pill, username, translated body,
 * optional tip badge. Translation is inline (violet italic).
 */
function ChatMessage({
  platform,
  username,
  message,
  translated,
  tipAmount,
  kind = "message"
}) {
  const platformStyles = {
    chaturbate: {
      bg: "#F97316",
      fg: "#fff",
      label: "CB"
    },
    stripchat: {
      bg: "#8B5CF6",
      fg: "#fff",
      label: "SC"
    },
    camsoda: {
      bg: "#EF4444",
      fg: "#fff",
      label: "CS"
    },
    system: {
      bg: "var(--ink-black)",
      fg: "#fff",
      label: "@"
    }
  };
  const p = platformStyles[platform] || platformStyles.chaturbate;
  const tipStyle = kind === "tip" ? {
    background: "rgba(245,158,11,0.10)",
    border: "1px solid rgba(245,158,11,0.30)"
  } : {};
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 10,
      padding: "10px 12px",
      borderRadius: "var(--radius-md)",
      background: "var(--glass-50)",
      border: "var(--border-glass-soft)",
      ...tipStyle
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      width: 22,
      height: 22,
      borderRadius: 6,
      fontSize: 10,
      fontWeight: 900,
      letterSpacing: "0.05em",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      background: p.bg,
      color: p.fg
    }
  }, p.label), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.75rem",
      fontWeight: 700,
      color: "var(--ink-black)"
    }
  }, username), kind === "tip" && tipAmount ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.625rem",
      fontWeight: 900,
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: "#B45309",
      background: "rgba(245,158,11,0.15)",
      padding: "2px 8px",
      borderRadius: "var(--radius-pill)"
    }
  }, "+", tipAmount, " tk") : null), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "2px 0 0",
      fontSize: "0.75rem",
      color: "var(--ink-slate-600)",
      wordBreak: "break-word"
    }
  }, message), translated ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "3px 0 0",
      fontSize: "0.6875rem",
      color: "var(--brand-violet)",
      fontStyle: "italic"
    }
  }, "\u2192 ", translated) : null));
}
Object.assign(__ds_scope, { ChatMessage });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ChatMessage.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Uppercase widetrack caption above headings — 10px, violet, 700, tracking 0.35em. */
function Eyebrow({
  tone = "violet",
  children,
  style,
  ...rest
}) {
  const colors = {
    violet: "var(--brand-violet)",
    cyan: "var(--brand-cyan)",
    pink: "var(--brand-pink)",
    muted: "var(--text-quiet)"
  };
  return /*#__PURE__*/React.createElement("p", _extends({}, rest, {
    style: {
      margin: 0,
      fontSize: "var(--type-eyebrow-size)",
      fontWeight: "var(--type-eyebrow-weight)",
      letterSpacing: "var(--type-eyebrow-tracking)",
      textTransform: "uppercase",
      color: colors[tone] || tone,
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Fader.jsx
try { (() => {
/** Vertical channel fader for the Audio Mixer. */
function Fader({
  value = 60,
  onChange,
  label,
  color = "var(--brand-cyan)"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "var(--ink-black)",
      fontFamily: "var(--font-display)"
    }
  }, value), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: 0,
    max: 100,
    value: value,
    onChange: e => onChange?.(+e.target.value),
    style: {
      WebkitAppearance: "slider-vertical",
      appearance: "slider-vertical",
      width: 24,
      height: 120,
      accentColor: color
    },
    orient: "vertical"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, label));
}
Object.assign(__ds_scope, { Fader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Fader.jsx", error: String((e && e.message) || e) }); }

// components/core/GlassCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Translucent white card with backdrop-blur, hairline white border and a soft
 * purpled drop-shadow. Every surface in VØXORA is one of these.
 */
function GlassCard({
  tone = "60",
  // 40 | 50 | 60 | 70
  radius = "2xl",
  // xs..3xl | pill
  padding = "lg",
  // sm | md | lg | xl
  shadow = "md",
  // none | sm | md | lg | auth | pro
  blur = "xl",
  // md | lg | xl
  as: Tag = "div",
  style,
  children,
  ...rest
}) {
  const bg = {
    "40": "var(--glass-40)",
    "50": "var(--glass-50)",
    "60": "var(--glass-60)",
    "70": "var(--glass-70)"
  }[tone] || tone;
  const rad = {
    xs: "var(--radius-xs)",
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
    xl: "var(--radius-xl)",
    "2xl": "var(--radius-2xl)",
    "3xl": "var(--radius-3xl)",
    pill: "var(--radius-pill)"
  }[radius] || radius;
  const pad = {
    sm: "1rem",
    md: "1.25rem",
    lg: "1.5rem",
    xl: "2rem"
  }[padding] || padding;
  const sh = {
    none: "none",
    sm: "var(--shadow-glass-sm)",
    md: "var(--shadow-glass)",
    lg: "var(--shadow-glass-lg)",
    auth: "var(--shadow-glass-auth)",
    pro: "var(--shadow-pro)"
  }[shadow] || shadow;
  const bl = {
    md: "16px",
    lg: "24px",
    xl: "32px"
  }[blur] || blur;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      background: bg,
      backdropFilter: `blur(${bl})`,
      WebkitBackdropFilter: `blur(${bl})`,
      border: "var(--border-glass)",
      borderRadius: rad,
      padding: pad,
      boxShadow: sh,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { GlassCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/GlassCard.jsx", error: String((e && e.message) || e) }); }

// components/core/FeatureCard.jsx
try { (() => {
/** Landing feature card: icon + title + one-line copy. */
function FeatureCard({
  icon,
  title,
  children,
  iconColor = "var(--brand-cyan)"
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.GlassCard, {
    tone: "50",
    radius: "xl",
    padding: "lg",
    shadow: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: iconColor,
      marginBottom: 16,
      display: "inline-flex"
    }
  }, icon), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      marginBottom: 6,
      fontSize: "0.875rem",
      fontWeight: 700,
      color: "var(--ink-black)",
      fontFamily: "var(--font-display)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "0.75rem",
      lineHeight: 1.65,
      color: "var(--text-muted)"
    }
  }, children));
}
Object.assign(__ds_scope, { FeatureCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/FeatureCard.jsx", error: String((e && e.message) || e) }); }

// components/core/IconTile.jsx
try { (() => {
/** Small tinted square holding an icon — the "avatar" for VOXORA modules. */
function IconTile({
  color = "var(--brand-cyan)",
  size = 28,
  radius = 8,
  children,
  style
}) {
  const bg = color.startsWith("var") ? `color-mix(in oklab, ${color} 10%, transparent)` : `${color}1A`;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      borderRadius: radius,
      background: bg,
      color,
      flexShrink: 0,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { IconTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconTile.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Glass input with a left icon slot — 12px 48px padding, cyan focus ring. */
function Input({
  icon,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%"
    }
  }, icon ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: 16,
      top: "50%",
      transform: "translateY(-50%)",
      color: "var(--brand-violet)",
      opacity: 0.55,
      display: "inline-flex",
      pointerEvents: "none"
    }
  }, icon) : null, /*#__PURE__*/React.createElement("input", _extends({}, rest, {
    style: {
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
      ...style
    },
    onFocus: e => {
      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(34,211,238,0.30)";
      rest.onFocus?.(e);
    },
    onBlur: e => {
      e.currentTarget.style.boxShadow = "var(--shadow-inner-soft)";
      rest.onBlur?.(e);
    }
  })));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
/**
 * The VØXORA wordmark — always font-light, wide tracking, followed by a
 * cyan "LIVE" tag one grade smaller and slightly baseline-lifted.
 */
function Logo({
  size = "md",
  tag = "LIVE"
}) {
  const scale = {
    sm: "1.25rem",
    md: "1.5rem",
    lg: "2rem",
    xl: "2.5rem"
  }[size] || size;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-display)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: scale,
      fontWeight: "var(--type-wordmark-weight)",
      letterSpacing: "var(--type-wordmark-tracking)",
      color: "var(--ink-void)",
      lineHeight: 1
    }
  }, "V\xD8XORA"), tag ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.75rem",
      fontWeight: 700,
      letterSpacing: "var(--tracking-widest)",
      color: "var(--brand-cyan)",
      marginTop: 4
    }
  }, tag) : null);
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/ModuleCard.jsx
try { (() => {
/** One VOXORA module — icon tile + name + one-line description. */
function ModuleCard({
  name,
  description,
  color,
  icon
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.GlassCard, {
    tone: "60",
    radius: "lg",
    padding: "md",
    shadow: "sm"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.IconTile, {
    color: color
  }, icon), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.75rem",
      fontWeight: 900,
      color: "var(--ink-black)",
      fontFamily: "var(--font-display)"
    }
  }, name)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "0.6875rem",
      lineHeight: 1.65,
      color: "var(--text-muted)"
    }
  }, description));
}
Object.assign(__ds_scope, { ModuleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ModuleCard.jsx", error: String((e && e.message) || e) }); }

// components/core/OrbBackdrop.jsx
try { (() => {
/**
 * Three soft pastel orbs that sit behind glass surfaces — VØXORA's signature
 * canvas texture. Rendered position:absolute; wrap in a position:relative parent.
 */
function OrbBackdrop({
  variant = "trio"
}) {
  const orbs = variant === "duo" ? [{
    c: "#22D3EE",
    size: 500,
    top: "-10%",
    left: "-10%",
    blur: 100,
    opacity: 0.4
  }, {
    c: "#8B5CF6",
    size: 600,
    bottom: "-10%",
    right: "-10%",
    blur: 120,
    opacity: 0.3
  }] : [{
    c: "#22D3EE",
    size: 500,
    top: "-10%",
    left: "-10%",
    blur: 100,
    opacity: 0.4,
    pulse: true
  }, {
    c: "#8B5CF6",
    size: 600,
    bottom: "-10%",
    right: "-10%",
    blur: 120,
    opacity: 0.3
  }, {
    c: "#EC4899",
    size: 300,
    top: "20%",
    right: "10%",
    blur: 80,
    opacity: 0.2
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, orbs.map((o, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    "aria-hidden": "true",
    style: {
      position: "absolute",
      width: o.size,
      height: o.size,
      top: o.top,
      left: o.left,
      right: o.right,
      bottom: o.bottom,
      borderRadius: "50%",
      backgroundColor: o.c,
      mixBlendMode: "multiply",
      filter: `blur(${o.blur}px)`,
      opacity: o.opacity,
      pointerEvents: "none",
      animation: o.pulse ? "voxora-pulse 4s ease-in-out infinite" : undefined
    }
  })), /*#__PURE__*/React.createElement("style", null, `@keyframes voxora-pulse { 0%,100% { opacity: ${orbs[0].opacity} } 50% { opacity: ${orbs[0].opacity * 0.6} } }`));
}
Object.assign(__ds_scope, { OrbBackdrop });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/OrbBackdrop.jsx", error: String((e && e.message) || e) }); }

// components/core/PrivateBubble.jsx
try { (() => {
/** Floating Messenger-style private message / tip bubble. */
function PrivateBubble({
  username,
  message,
  translated,
  tipAmount,
  avatarColor = "var(--brand-violet)"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 10,
      background: "var(--glass-70)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      border: "var(--border-glass)",
      borderRadius: "var(--radius-2xl)",
      borderBottomRightRadius: 6,
      padding: 14,
      maxWidth: 320,
      boxShadow: "var(--shadow-glass-lg)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: avatarColor,
      color: "#fff",
      fontWeight: 900,
      fontSize: 14,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0
    }
  }, username.slice(0, 2).toUpperCase()), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.75rem",
      fontWeight: 700,
      color: "var(--ink-black)"
    }
  }, username), tipAmount != null ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.625rem",
      fontWeight: 900,
      color: "#B45309",
      background: "rgba(245,158,11,0.15)",
      padding: "2px 8px",
      borderRadius: "var(--radius-pill)",
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase"
    }
  }, "+", tipAmount, " tk") : null), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "3px 0 0",
      fontSize: "0.75rem",
      color: "var(--ink-slate-600)"
    }
  }, message), translated ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "3px 0 0",
      fontSize: "0.6875rem",
      color: "var(--brand-violet)",
      fontStyle: "italic"
    }
  }, "\u2192 ", translated) : null));
}
Object.assign(__ds_scope, { PrivateBubble });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PrivateBubble.jsx", error: String((e && e.message) || e) }); }

// components/core/SegmentedTabs.jsx
try { (() => {
/**
 * Pill-shaped segmented control. Used for the language switcher AND as the
 * primary tab bar in the single-view (no-scroll) app layout.
 */
function SegmentedTabs({
  value,
  onChange,
  items = [],
  size = "md",
  tone = "dark"
}) {
  const sizes = {
    sm: {
      padY: 4,
      padX: 12,
      font: "0.625rem",
      gap: 2
    },
    md: {
      padY: 8,
      padX: 16,
      font: "0.6875rem",
      gap: 4
    },
    lg: {
      padY: 12,
      padX: 24,
      font: "0.75rem",
      gap: 4
    }
  }[size] || {};
  const activeBg = tone === "brand" ? "var(--gradient-brand)" : "var(--ink-black)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      gap: sizes.gap,
      padding: 4,
      background: "var(--glass-50)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      border: "var(--border-glass)",
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-glass)"
    }
  }, items.map(it => {
    const active = it.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      type: "button",
      onClick: () => onChange?.(it.value),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: `${sizes.padY}px ${sizes.padX}px`,
        fontSize: sizes.font,
        fontWeight: 700,
        letterSpacing: "var(--tracking-wider)",
        textTransform: "uppercase",
        border: 0,
        cursor: "pointer",
        borderRadius: "var(--radius-pill)",
        background: active ? activeBg : "transparent",
        color: active ? "#fff" : "var(--ink-black)",
        boxShadow: active ? "0 4px 12px rgba(13,8,22,0.15)" : "none",
        transition: "background var(--dur-base), color var(--dur-base)"
      }
    }, it.icon, it.label);
  }));
}
Object.assign(__ds_scope, { SegmentedTabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SegmentedTabs.jsx", error: String((e && e.message) || e) }); }

// components/core/StatTile.jsx
try { (() => {
/**
 * The two-color balance tile used for Créditos VOX (cyan) and Horas Live (violet).
 * Value on top, uppercase eyebrow beneath.
 */
function StatTile({
  value,
  label,
  unit,
  tone = "cyan",
  icon
}) {
  const tones = {
    cyan: {
      bg: "rgba(34,211,238,0.10)",
      fg: "#088395"
    },
    violet: {
      bg: "rgba(139,92,246,0.10)",
      fg: "#7C3AED"
    },
    pink: {
      bg: "rgba(236,72,153,0.10)",
      fg: "#BE185D"
    },
    amber: {
      bg: "rgba(245,158,11,0.12)",
      fg: "#B45309"
    },
    emerald: {
      bg: "rgba(16,185,129,0.10)",
      fg: "#059669"
    }
  };
  const t = tones[tone] || tones.cyan;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: t.bg,
      borderRadius: "var(--radius-md)",
      padding: "12px 14px",
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "1.25rem",
      fontWeight: 900,
      lineHeight: 1,
      color: "var(--ink-black)",
      fontFamily: "var(--font-display)"
    }
  }, value, unit ? /*#__PURE__*/React.createElement("small", {
    style: {
      fontSize: "0.75rem",
      fontWeight: 500,
      marginLeft: 4,
      color: t.fg
    }
  }, unit) : null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.5625rem",
      fontWeight: 700,
      letterSpacing: "var(--tracking-wider)",
      textTransform: "uppercase",
      color: t.fg,
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }
  }, icon, label));
}
Object.assign(__ds_scope, { StatTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatTile.jsx", error: String((e && e.message) || e) }); }

// components/core/PlanCard.jsx
try { (() => {
/** Pricing plan card. `highlight` = the Pro tier gradient-tinted variant. */
function PlanCard({
  name,
  price,
  priceLabel,
  credits,
  liveHours,
  features = [],
  ctaLabel = "Pagar con Bold",
  onCta,
  highlight = false,
  eyebrow,
  // e.g. "Lanzamiento"
  ribbon,
  // e.g. "Más popular"
  disabled
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: highlight ? "var(--gradient-pro-card)" : "var(--glass-60)",
      border: highlight ? "1px solid rgba(139,92,246,0.4)" : "var(--border-glass)",
      borderRadius: "var(--radius-2xl)",
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      gap: 16,
      boxShadow: highlight ? "var(--shadow-pro)" : "var(--shadow-glass-sm)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)"
    }
  }, ribbon ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -10,
      left: "50%",
      transform: "translateX(-50%)",
      background: "var(--gradient-brand)",
      color: "#fff",
      fontSize: "0.5625rem",
      fontWeight: 900,
      letterSpacing: "var(--tracking-widest)",
      textTransform: "uppercase",
      padding: "4px 12px",
      borderRadius: "var(--radius-pill)"
    }
  }, ribbon) : null, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "0.875rem",
      fontWeight: 900,
      letterSpacing: "var(--tracking-widest)",
      textTransform: "uppercase",
      color: "var(--ink-black)"
    }
  }, "Plan ", name), eyebrow ? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "cyan",
    size: "xs"
  }, eyebrow) : null), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      fontSize: "1.5rem",
      fontWeight: 300,
      color: "var(--ink-black)",
      fontFamily: "var(--font-display)"
    }
  }, price, priceLabel ? /*#__PURE__*/React.createElement("small", {
    style: {
      fontSize: "0.75rem",
      color: "var(--text-muted)",
      marginLeft: 6
    }
  }, priceLabel) : null)), (credits != null || liveHours != null) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8
    }
  }, credits != null && /*#__PURE__*/React.createElement(__ds_scope.StatTile, {
    tone: "cyan",
    value: credits,
    label: "Cr\xE9ditos VOX"
  }), liveHours != null && /*#__PURE__*/React.createElement(__ds_scope.StatTile, {
    tone: "violet",
    value: liveHours,
    unit: "h",
    label: "Horas Live"
  })), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 8,
      fontSize: "0.75rem",
      color: "var(--ink-slate-600)"
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 8,
      fontWeight: f.highlight ? 600 : 400,
      color: f.highlight ? "var(--ink-slate-800)" : undefined
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 14,
      height: 14,
      borderRadius: "50%",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      background: f.highlight ? "rgba(245,158,11,0.15)" : "rgba(16,185,129,0.15)",
      color: f.highlight ? "#F59E0B" : "#10B981",
      fontSize: 10,
      fontWeight: 900,
      marginTop: 2,
      flexShrink: 0
    }
  }, f.highlight ? "★" : "✓"), /*#__PURE__*/React.createElement("span", null, f.label ?? f)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: highlight ? "brand" : "glass",
    fullWidth: true,
    onClick: onCta,
    disabled: disabled
  }, ctaLabel)));
}
Object.assign(__ds_scope, { PlanCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PlanCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Toggle.jsx
try { (() => {
/** On/off switch — cyan track when active, glass track when idle. */
function Toggle({
  checked,
  onChange,
  label,
  disabled
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": !!checked,
    onClick: () => !disabled && onChange?.(!checked),
    style: {
      position: "relative",
      width: 36,
      height: 20,
      borderRadius: 999,
      background: checked ? "var(--gradient-brand)" : "rgba(13,8,22,0.15)",
      transition: "background var(--dur-base)",
      border: "var(--border-glass)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 2,
      left: checked ? 18 : 2,
      width: 14,
      height: 14,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
      transition: "left var(--dur-base) var(--ease-out)"
    }
  })), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.75rem",
      fontWeight: 500,
      color: "var(--ink-black)"
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Toggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Toggle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/voxora_live/AgentView.jsx
try { (() => {
const {
  GlassCard,
  Eyebrow,
  Badge,
  Button,
  IconTile,
  Toggle
} = window.VXORALiveDesignSystem_d19400;
const ADVICE = [{
  color: '#22D3EE',
  title: 'Sube el bitrate a 4500 Kbps',
  body: 'La bitrate actual está saturada; los últimos 3 min mostraron 6% de frame drop.',
  tag: 'Video'
}, {
  color: '#EC4899',
  title: 'Responde a whale_42',
  body: 'Ha dado 3 tips en 8 minutos y aún no le respondes por nombre. Puntuación VIP.',
  tag: 'Chat'
}, {
  color: '#8B5CF6',
  title: 'Cambia a Eleven v3 para mensajes cortos',
  body: 'Flash está introduciendo un delay perceptible en frases de <4 palabras.',
  tag: 'Voz'
}];
const LOG = [{
  t: '19:04',
  kind: 'copilot',
  text: 'Título de sala cambiado: "Live translation night · EN/JP" '
}, {
  t: '19:02',
  kind: 'copilot',
  text: 'Mensaje enviado al chat: "Thanks for the tips!"'
}, {
  t: '18:57',
  kind: 'advisor',
  text: 'Sugerencia aplicada: reducir ganancia del ruido de relleno -3dB'
}, {
  t: '18:52',
  kind: 'copilot',
  text: 'Login manual detectado · chaturbate.com'
}];
function AgentView() {
  const [copilot, setCopilot] = React.useState(true);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr',
      gap: 16,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: 'auto 1fr',
      gap: 16,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "2xl",
    padding: "lg",
    shadow: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "pink"
  }, "VOXORA Agent"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      fontFamily: 'var(--font-display)',
      marginTop: 4
    }
  }, "Copilot \xB7 Chaturbate"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)',
      marginTop: 4,
      maxWidth: 520
    }
  }, "Un agente que cambia escenas, bitrate, idioma, voz y destinos con instrucciones naturales \u2014 con auditor\xEDa de cada acci\xF3n.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: copilot,
    onChange: setCopilot,
    label: "Copilot activo"
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: copilot ? 'success' : 'neutral',
    size: "xs"
  }, copilot ? 'Login manual OK' : 'Standby')))), /*#__PURE__*/React.createElement(GlassCard, {
    tone: "50",
    radius: "2xl",
    padding: "lg",
    shadow: "md",
    style: {
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Advisor \xB7 sugerencias en vivo"), /*#__PURE__*/React.createElement(Badge, {
    tone: "cyan",
    size: "xs"
  }, "3 nuevas")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 12,
      overflow: 'auto'
    }
  }, ADVICE.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 12,
      padding: '12px 14px',
      borderRadius: 16,
      background: 'var(--glass-60)',
      border: 'var(--border-glass-soft)'
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    color: a.color,
    size: 36,
    radius: 12
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 900
    }
  }, "\u2726")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--ink-black)',
      fontFamily: 'var(--font-display)'
    }
  }, a.title), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    size: "xs"
  }, a.tag)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)',
      marginTop: 4
    }
  }, a.body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "brand",
    size: "xs"
  }, "APLICAR"), /*#__PURE__*/React.createElement(Button, {
    variant: "glass",
    size: "xs"
  }, "DESCARTAR")))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: 'auto 1fr',
      gap: 16,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "2xl",
    padding: "lg",
    shadow: "md"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Cascada de visi\xF3n"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 10
    }
  }, ['Gemini 2.0', 'GPT-4o', 'Claude'].map((n, i) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      flex: 1,
      background: i === 0 ? 'rgba(34,211,238,.10)' : i === 1 ? 'rgba(139,92,246,.10)' : 'rgba(236,72,153,.10)',
      border: 'var(--border-glass-soft)',
      borderRadius: 14,
      padding: '10px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      fontWeight: 900,
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: i === 0 ? '#088395' : i === 1 ? '#7C3AED' : '#BE185D'
    }
  }, "Nivel ", i + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--ink-black)',
      marginTop: 4
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, i === 0 ? '92% aciertos' : i === 1 ? '7% caídas' : 'último recurso'))))), /*#__PURE__*/React.createElement(GlassCard, {
    tone: "50",
    radius: "2xl",
    padding: "md",
    shadow: "md",
    style: {
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Auditor\xEDa \xB7 \xFAltimas acciones"), /*#__PURE__*/React.createElement(Badge, {
    tone: "dark",
    size: "xs"
  }, "200 max")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      marginTop: 10,
      overflow: 'auto'
    }
  }, LOG.map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      padding: '8px 10px',
      borderRadius: 12,
      background: 'var(--glass-60)',
      border: 'var(--border-glass-soft)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 10,
      color: 'var(--text-quiet)',
      fontWeight: 700
    }
  }, l.t), /*#__PURE__*/React.createElement(Badge, {
    tone: l.kind === 'copilot' ? 'violet' : 'cyan',
    size: "xs"
  }, l.kind), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 11,
      color: 'var(--ink-slate-600)'
    }
  }, l.text)))))));
}
window.AgentView = AgentView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/voxora_live/AgentView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/voxora_live/ConnectView.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  GlassCard,
  Eyebrow,
  Badge,
  ChatMessage,
  PrivateBubble,
  Input,
  Button,
  IconTile
} = window.VXORALiveDesignSystem_d19400;
const FEED = [{
  platform: 'chaturbate',
  username: 'mike_88',
  message: 'beautiful, where are you from?',
  translated: 'qué hermosa, ¿de dónde eres?'
}, {
  platform: 'stripchat',
  username: 'tokyo_fan',
  message: 'konnichiwa!',
  translated: '¡hola!'
}, {
  platform: 'chaturbate',
  username: 'whale_42',
  message: 'you\'re the best',
  translated: 'eres la mejor',
  kind: 'tip',
  tipAmount: 200
}, {
  platform: 'camsoda',
  username: 'roma_star',
  message: 'ciao bella!',
  translated: '¡hola bella!'
}, {
  platform: 'stripchat',
  username: 'paris_lover',
  message: 'ton sourire est magnifique',
  translated: 'tu sonrisa es hermosa'
}, {
  platform: 'chaturbate',
  username: 'silver_shark',
  message: 'take a chance, i tipped 500',
  translated: 'aprovéchalo, di un tip de 500',
  kind: 'tip',
  tipAmount: 500
}, {
  platform: 'system',
  username: '@copilot',
  message: 'Sugerencia: agradece a mike_88 en inglés — parece nuevo en la sala.'
}];
const VIEWERS = [{
  user: 'whale_42',
  tips: 12800,
  msg: 41,
  flag: 'VIP',
  color: '#F59E0B'
}, {
  user: 'silver_shark',
  tips: 6400,
  msg: 22,
  flag: 'VIP',
  color: '#8B5CF6'
}, {
  user: 'tokyo_fan',
  tips: 3100,
  msg: 18,
  flag: '',
  color: '#22D3EE'
}, {
  user: 'mike_88',
  tips: 900,
  msg: 12,
  flag: 'nuevo',
  color: '#10B981'
}, {
  user: 'roma_star',
  tips: 600,
  msg: 8,
  flag: '',
  color: '#EC4899'
}, {
  user: 'paris_lover',
  tips: 400,
  msg: 5,
  flag: '',
  color: '#3B82F6'
}];
function ConnectView() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 360px 300px',
      gap: 16,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "2xl",
    padding: "lg",
    shadow: "lg",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "OmniChatFeed \xB7 p\xFAblico"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      fontFamily: 'var(--font-display)'
    }
  }, "3 plataformas \xB7 sin iframes")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "cyan",
    size: "xs"
  }, "CB \xB7 128"), /*#__PURE__*/React.createElement(Badge, {
    tone: "violet",
    size: "xs"
  }, "SC \xB7 47"), /*#__PURE__*/React.createElement(Badge, {
    tone: "danger",
    size: "xs"
  }, "CS \xB7 12"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      paddingRight: 4
    }
  }, FEED.map((m, i) => /*#__PURE__*/React.createElement(ChatMessage, _extends({
    key: i
  }, m)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "@copilot escribe una respuesta corta y coqueta\u2026"
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "brand",
    size: "sm"
  }, "ENVIAR"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    style: {
      padding: '0 4px'
    }
  }, "Privados \xB7 alta prioridad"), /*#__PURE__*/React.createElement(PrivateBubble, {
    username: "whale_42",
    tipAmount: 500,
    message: "Show me your smile princess!",
    translated: "\xA1Mu\xE9strame tu sonrisa, princesa!",
    avatarColor: "#F59E0B"
  }), /*#__PURE__*/React.createElement(PrivateBubble, {
    username: "silver_shark",
    tipAmount: 200,
    message: "What's your favorite drink?",
    translated: "\xBFCu\xE1l es tu bebida favorita?",
    avatarColor: "#8B5CF6"
  }), /*#__PURE__*/React.createElement(PrivateBubble, {
    username: "tokyo_fan",
    message: "You look amazing tonight.",
    translated: "Te ves incre\xEDble esta noche.",
    avatarColor: "#22D3EE"
  })), /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "2xl",
    padding: "md",
    shadow: "md",
    style: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "CRM \xB7 top viewers"), /*#__PURE__*/React.createElement(Badge, {
    tone: "dark",
    size: "xs"
  }, "7d")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      marginTop: 8
    }
  }, VIEWERS.map(v => /*#__PURE__*/React.createElement("div", {
    key: v.user,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: 8,
      borderRadius: 12,
      background: 'var(--glass-40)',
      border: 'var(--border-glass-soft)'
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    color: v.color,
    size: 30,
    radius: 999
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 900
    }
  }, v.user.slice(0, 2).toUpperCase())), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--ink-black)'
    }
  }, v.user), v.flag ? /*#__PURE__*/React.createElement(Badge, {
    tone: v.flag === 'VIP' ? 'amber' : 'success',
    size: "xs"
  }, v.flag) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-muted)'
    }
  }, v.msg, " msg \xB7 \xFAltimo visto hace 3 min")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 900,
      color: '#B45309',
      fontFamily: 'var(--font-display)'
    }
  }, v.tips.toLocaleString('es-CO'), /*#__PURE__*/React.createElement("small", {
    style: {
      fontWeight: 500,
      marginLeft: 2
    }
  }, "tk")))))));
}
window.ConnectView = ConnectView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/voxora_live/ConnectView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/voxora_live/Header.jsx
try { (() => {
const {
  Logo,
  Badge,
  StatTile,
  SegmentedTabs,
  Button
} = window.VXORALiveDesignSystem_d19400;
function Header({
  lang,
  setLang,
  balance
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'auto 1fr auto',
      alignItems: 'center',
      gap: 20,
      padding: '10px 16px',
      background: 'var(--glass-70)',
      backdropFilter: 'blur(32px)',
      WebkitBackdropFilter: 'blur(32px)',
      border: 'var(--border-glass)',
      borderRadius: 'var(--radius-3xl)',
      boxShadow: 'var(--shadow-glass-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    size: "sm"
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: "cyan",
    size: "xs"
  }, "Vocal Glass")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 150
    }
  }, /*#__PURE__*/React.createElement(StatTile, {
    tone: "cyan",
    value: balance.credits,
    label: "Cr\xE9ditos VOX",
    icon: /*#__PURE__*/React.createElement("span", null, "\u25D0")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 150
    }
  }, /*#__PURE__*/React.createElement(StatTile, {
    tone: "violet",
    value: balance.hours,
    unit: "h",
    label: "Horas Live",
    icon: /*#__PURE__*/React.createElement("span", null, "\u25D1")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 120
    }
  }, /*#__PURE__*/React.createElement(StatTile, {
    tone: "pink",
    value: balance.viewers,
    label: "En sala",
    icon: /*#__PURE__*/React.createElement("span", null, "\u2665")
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SegmentedTabs, {
    size: "sm",
    value: lang,
    onChange: setLang,
    items: [{
      value: 'es',
      label: 'ES'
    }, {
      value: 'en',
      label: 'EN'
    }, {
      value: 'ru',
      label: 'RU'
    }]
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "brand",
    size: "sm",
    trailingIcon: "\u2192"
  }, "EN VIVO")));
}
window.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/voxora_live/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/voxora_live/MixerView.jsx
try { (() => {
const {
  GlassCard,
  Eyebrow,
  Badge,
  Fader,
  Toggle,
  IconTile,
  Button
} = window.VXORALiveDesignSystem_d19400;
function MixerView() {
  const [levels, setLevels] = React.useState({
    mic: 72,
    music: 38,
    voice: 88,
    fill: 20
  });
  const [ducking, setDucking] = React.useState(true);
  const [fill, setFill] = React.useState('room');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "2xl",
    padding: "lg",
    shadow: "lg",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Audio Mixer \xB7 4 canales"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      fontFamily: 'var(--font-display)'
    }
  }, "Mezcla en vivo")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "cyan",
    size: "xs"
  }, "-14 LUFS"), /*#__PURE__*/React.createElement(Badge, {
    tone: "violet",
    size: "xs"
  }, "48 kHz \xB7 24-bit"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      justifyContent: 'center',
      flex: 1,
      alignItems: 'center',
      padding: 12,
      background: 'var(--glass-40)',
      borderRadius: 20
    }
  }, [['mic', 'Mic', '#22D3EE'], ['music', 'Music', '#8B5CF6'], ['voice', 'Voice', '#EC4899'], ['fill', 'Fill', '#F59E0B']].map(([k, l, c]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      padding: '10px 6px',
      background: 'var(--glass-60)',
      borderRadius: 16,
      border: 'var(--border-glass-soft)',
      minWidth: 70
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    color: c,
    size: 28
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 900
    }
  }, l[0])), /*#__PURE__*/React.createElement(Fader, {
    value: levels[k],
    onChange: v => setLevels({
      ...levels,
      [k]: v
    }),
    label: l,
    color: c
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '.15em',
      textTransform: 'uppercase',
      color: 'var(--text-quiet)'
    }
  }, levels[k] < 5 ? 'muted' : 'live')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: ducking,
    onChange: setDucking,
    label: "Ducking autom\xE1tico"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "glass",
    size: "sm"
  }, "RESET"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: 'auto 1fr auto',
      gap: 12,
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "xl",
    padding: "md",
    shadow: "sm"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Relleno de pausas"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 6,
      marginTop: 8
    }
  }, [['white', 'Ruido blanco'], ['pink', 'Ruido rosa'], ['room', 'Ambiente 6s']].map(([k, n]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setFill(k),
    style: {
      padding: '12px 6px',
      borderRadius: 12,
      cursor: 'pointer',
      background: fill === k ? 'var(--gradient-brand)' : 'var(--glass-40)',
      color: fill === k ? '#fff' : 'var(--ink-black)',
      border: fill === k ? 'none' : '1px solid var(--glass-hairline-soft)',
      fontSize: 10,
      fontWeight: 900,
      letterSpacing: '.15em',
      textTransform: 'uppercase'
    }
  }, n)))), /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "xl",
    padding: "md",
    shadow: "sm",
    style: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Waveform \xB7 \xFAltimos 20s"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      marginTop: 8,
      borderRadius: 14,
      background: 'linear-gradient(180deg, rgba(34,211,238,.08), rgba(139,92,246,.06))',
      border: 'var(--border-glass-soft)',
      padding: 12,
      position: 'relative',
      overflow: 'hidden',
      minHeight: 120
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 400 100",
    preserveAspectRatio: "none",
    style: {
      width: '100%',
      height: '100%'
    }
  }, Array.from({
    length: 60
  }).map((_, i) => {
    const h = 20 + Math.abs(Math.sin(i * 0.5) * 30) + Math.abs(Math.sin(i * 0.13) * 25);
    return /*#__PURE__*/React.createElement("rect", {
      key: i,
      x: i * 6 + 2,
      y: 50 - h / 2,
      width: "3",
      height: h,
      rx: "1",
      fill: i < 30 ? '#22D3EE' : '#8B5CF6',
      opacity: 0.7
    });
  })))), /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "xl",
    padding: "md",
    shadow: "sm"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Enrutamiento"), /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    size: "xs"
  }, "VB-Cable OK")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      marginTop: 8,
      fontSize: 11,
      color: 'var(--ink-slate-600)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Salida principal"), /*#__PURE__*/React.createElement("b", null, "CABLE-A Input (VB-Audio)")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Monitor"), /*#__PURE__*/React.createElement("b", null, "MacBook Pro Speakers")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", null, "OBS \u2194 Voice bus"), /*#__PURE__*/React.createElement("b", null, "Ruteado"))))));
}
window.MixerView = MixerView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/voxora_live/MixerView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/voxora_live/StudioView.jsx
try { (() => {
const {
  GlassCard,
  Eyebrow,
  Button,
  Badge,
  Toggle,
  IconTile
} = window.VXORALiveDesignSystem_d19400;
function StudioView() {
  const [scene, setScene] = React.useState('main');
  const [mirror, setMirror] = React.useState(true);
  const [zoom, setZoom] = React.useState(1.2);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 340px',
      gap: 16,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "2xl",
    padding: "lg",
    shadow: "lg",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Canvas \xB7 sale por RTMP"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      fontFamily: 'var(--font-display)'
    }
  }, "Escena \xB7 ", scene === 'main' ? 'Principal' : scene === 'chill' ? 'Chill' : 'Party')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "cyan",
    size: "xs"
  }, "Zoom ", zoom.toFixed(1), "\xD7"), /*#__PURE__*/React.createElement(Badge, {
    tone: "violet",
    size: "xs"
  }, "Espejo ", mirror ? 'ON' : 'OFF'), /*#__PURE__*/React.createElement(Badge, {
    tone: "dark",
    size: "xs"
  }, "3 overlays"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      borderRadius: 20,
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg,#0f172a,#1e1b4b)',
      minHeight: 320
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(circle at 30% 30%, rgba(236,72,153,.35), transparent 45%), radial-gradient(circle at 70% 60%, rgba(34,211,238,.30), transparent 45%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '42%',
      left: '50%',
      transform: 'translate(-50%,-50%) scale(' + zoom + ')',
      width: 180,
      height: 180,
      borderRadius: '50%',
      background: 'radial-gradient(circle at 40% 35%, #FBCFE8, #F472B6)',
      boxShadow: '0 20px 60px rgba(0,0,0,.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 16,
      right: 16,
      background: 'rgba(0,0,0,.55)',
      backdropFilter: 'blur(16px)',
      color: '#fff',
      padding: '8px 14px',
      borderRadius: 14,
      border: '1px solid rgba(255,255,255,.15)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: '#22D3EE'
    }
  }, "Meta del d\xEDa"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 900,
      fontFamily: 'var(--font-display)'
    }
  }, "2 480 ", /*#__PURE__*/React.createElement("small", {
    style: {
      fontSize: 10,
      fontWeight: 500
    }
  }, "/ 5 000 tk"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      bottom: 16,
      background: 'linear-gradient(135deg,#22D3EE,#8B5CF6)',
      color: '#fff',
      padding: '8px 14px',
      borderRadius: 14,
      boxShadow: '0 10px 25px -5px rgba(139,92,246,.5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '.2em',
      textTransform: 'uppercase'
    }
  }, "Room"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 900,
      letterSpacing: '.05em'
    }
  }, "LUNA_VELVET")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 16,
      right: 16,
      padding: '6px 10px',
      borderRadius: 12,
      background: 'rgba(255,255,255,.15)',
      backdropFilter: 'blur(16px)',
      color: '#fff',
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '.15em',
      textTransform: 'uppercase'
    }
  }, "1080p \xB7 NVENC")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: mirror,
    onChange: setMirror,
    label: "Espejo"
  }), /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    onChange: () => {},
    label: "Filtros"
  }), /*#__PURE__*/React.createElement(Toggle, {
    checked: false,
    onChange: () => {},
    label: "Grabar"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, "Zoom"), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "1",
    max: "3",
    step: "0.1",
    value: zoom,
    onChange: e => setZoom(+e.target.value),
    style: {
      accentColor: '#22D3EE',
      width: 120
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: 'auto auto 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "xl",
    padding: "md",
    shadow: "sm"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Perfiles de escena"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 6,
      marginTop: 8
    }
  }, ['main', 'chill', 'party'].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onClick: () => setScene(s),
    style: {
      padding: '12px 6px',
      borderRadius: 12,
      cursor: 'pointer',
      background: scene === s ? 'var(--gradient-brand)' : 'var(--glass-40)',
      color: scene === s ? '#fff' : 'var(--ink-black)',
      border: scene === s ? 'none' : '1px solid var(--glass-hairline-soft)',
      fontSize: 10,
      fontWeight: 900,
      letterSpacing: '.2em',
      textTransform: 'uppercase'
    }
  }, s)))), /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "xl",
    padding: "md",
    shadow: "sm"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Multi-stream \xB7 3 destinos"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      marginTop: 8
    }
  }, [['#F97316', 'Chaturbate', 'luna_velvet', 'On air'], ['#8B5CF6', 'Stripchat', 'LunaVelvetHD', 'On air'], ['#EF4444', 'Camsoda', 'LunaVelvet', 'Idle']].map(([c, n, u, st]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: 8,
      borderRadius: 12,
      background: 'var(--glass-40)',
      border: 'var(--border-glass-soft)'
    }
  }, /*#__PURE__*/React.createElement(IconTile, {
    color: c,
    size: 26,
    radius: 7
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 900
    }
  }, n[0])), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--ink-black)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-muted)'
    }
  }, u)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 900,
      letterSpacing: '.15em',
      textTransform: 'uppercase',
      color: st === 'On air' ? '#059669' : '#94A3B8'
    }
  }, st))))), /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "xl",
    padding: "md",
    shadow: "sm"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Overlays activos"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      marginTop: 8
    }
  }, [['Meta del día · 2 480 tk', 'texto', '#22D3EE'], ['Nameplate LUNA_VELVET', 'texto', '#8B5CF6'], ['Logo esquina', 'imagen', '#EC4899']].map(([t, k, c], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 10px',
      borderRadius: 10,
      background: 'var(--glass-50)',
      border: 'var(--border-glass-soft)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: c
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 11,
      color: 'var(--ink-black)'
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      letterSpacing: '.15em',
      textTransform: 'uppercase',
      color: 'var(--text-quiet)',
      fontWeight: 700
    }
  }, k)))))));
}
window.StudioView = StudioView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/voxora_live/StudioView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/voxora_live/TabBar.jsx
try { (() => {
const {
  SegmentedTabs
} = window.VXORALiveDesignSystem_d19400;
function TabBar({
  tab,
  setTab
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      margin: '14px 0'
    }
  }, /*#__PURE__*/React.createElement(SegmentedTabs, {
    size: "lg",
    tone: "dark",
    value: tab,
    onChange: setTab,
    items: [{
      value: 'voice',
      label: 'Voice',
      icon: /*#__PURE__*/React.createElement("span", null, "\u25D0")
    }, {
      value: 'studio',
      label: 'Studio',
      icon: /*#__PURE__*/React.createElement("span", null, "\u25C6")
    }, {
      value: 'connect',
      label: 'Connect',
      icon: /*#__PURE__*/React.createElement("span", null, "\u2709")
    }, {
      value: 'agent',
      label: 'Agent',
      icon: /*#__PURE__*/React.createElement("span", null, "\u2726")
    }, {
      value: 'mixer',
      label: 'Mixer',
      icon: /*#__PURE__*/React.createElement("span", null, "\u2261")
    }]
  }));
}
window.TabBar = TabBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/voxora_live/TabBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/voxora_live/VoiceView.jsx
try { (() => {
const {
  GlassCard,
  Eyebrow,
  Button,
  Badge,
  Toggle
} = window.VXORALiveDesignSystem_d19400;
const LANGS = [{
  c: 'EN',
  n: 'English',
  hex: '#22D3EE'
}, {
  c: 'IT',
  n: 'Italiano',
  hex: '#8B5CF6'
}, {
  c: 'FR',
  n: 'Français',
  hex: '#EC4899'
}, {
  c: 'JA',
  n: '日本語',
  hex: '#F59E0B'
}, {
  c: 'ZH',
  n: '中文',
  hex: '#10B981'
}, {
  c: 'PT',
  n: 'Português',
  hex: '#3B82F6'
}];
function VoiceView() {
  const [target, setTarget] = React.useState('EN');
  const [isLive, setLive] = React.useState(true);
  const [autoSync, setAutoSync] = React.useState(true);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 16,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "2xl",
    padding: "lg",
    shadow: "lg",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Camera \xB7 lip-sync"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      fontFamily: 'var(--font-display)'
    }
  }, "La c\xE1mara est\xE1 sincronizada")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: isLive ? '#10B981' : '#94A3B8',
      boxShadow: isLive ? '0 0 0 4px rgba(16,185,129,.15)' : 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 900,
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: isLive ? '#059669' : '#64748B'
    }
  }, isLive ? 'On air · 620ms' : 'Idle'))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      position: 'relative',
      borderRadius: 20,
      overflow: 'hidden',
      background: 'linear-gradient(135deg,#1a1030,#2d1a4a)',
      minHeight: 280
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(circle at 30% 40%, rgba(236,72,153,.4), transparent 40%), radial-gradient(circle at 70% 70%, rgba(34,211,238,.35), transparent 45%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '40%',
      left: '50%',
      transform: 'translate(-50%,-50%)',
      width: 120,
      height: 120,
      borderRadius: '50%',
      background: 'radial-gradient(circle at 40% 40%, #FBCFE8, #F472B6)',
      boxShadow: '0 12px 40px rgba(0,0,0,.4)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      left: 14,
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "dark",
    size: "xs"
  }, "1080p \xB7 30fps"), /*#__PURE__*/React.createElement(Badge, {
    tone: "pink",
    size: "xs"
  }, "\u25CF REC")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: 16,
      background: 'linear-gradient(180deg, transparent, rgba(0,0,0,.55))'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,.7)',
      fontWeight: 700
    }
  }, "Original \xB7 Espa\xF1ol"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: '#fff',
      fontWeight: 500,
      marginTop: 4
    }
  }, "Hola mi amor, hoy estoy s\xFAper feliz de verte por aqu\xED\u2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: '#22D3EE',
      fontWeight: 700,
      marginTop: 10
    }
  }, "Traducido \xB7 ", target), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: '#fff',
      fontWeight: 500,
      marginTop: 4,
      fontStyle: 'italic'
    }
  }, "Hi my love, today I'm so happy to see you here\u2026"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Toggle, {
    checked: autoSync,
    onChange: setAutoSync,
    label: "Auto lip-sync"
  }), /*#__PURE__*/React.createElement(Toggle, {
    checked: true,
    onChange: () => {},
    label: "Aislamiento de voz"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "glass",
    size: "sm"
  }, "CLONAR VOZ"), /*#__PURE__*/React.createElement(Button, {
    variant: isLive ? 'dark' : 'brand',
    size: "sm",
    onClick: () => setLive(!isLive)
  }, isLive ? 'DETENER' : 'INICIAR')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: 'auto 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(GlassCard, {
    tone: "60",
    radius: "2xl",
    padding: "lg",
    shadow: "md"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Idioma destino"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 8,
      marginTop: 10
    }
  }, LANGS.map(l => {
    const active = target === l.c;
    return /*#__PURE__*/React.createElement("button", {
      key: l.c,
      onClick: () => setTarget(l.c),
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        padding: '10px 6px',
        borderRadius: 14,
        cursor: 'pointer',
        background: active ? `${l.hex}20` : 'var(--glass-40)',
        border: active ? `1px solid ${l.hex}` : '1px solid var(--glass-hairline-soft)',
        color: 'var(--ink-black)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16,
        fontWeight: 900,
        fontFamily: 'var(--font-display)',
        color: active ? l.hex : 'var(--ink-black)'
      }
    }, l.c), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: '.15em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, l.n));
  }))), /*#__PURE__*/React.createElement(GlassCard, {
    tone: "50",
    radius: "2xl",
    padding: "lg",
    shadow: "md",
    style: {
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Historial \xB7 \xFAltimas 4 frases"), /*#__PURE__*/React.createElement(Badge, {
    tone: "violet",
    size: "xs"
  }, "v3 model")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      overflow: 'auto'
    }
  }, [['Hola mi amor…', 'Hi my love, today I\'m so happy to see you here…', '620ms'], ['¿Cómo estás cariño?', 'How are you sweetheart?', '580ms'], ['Gracias por el tip.', 'Thanks for the tip.', '490ms'], ['Ya vengo, un segundo.', 'Be right back, one second.', '510ms']].map(([es, en, lat], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: 10,
      borderRadius: 12,
      background: 'var(--glass-60)',
      border: 'var(--border-glass-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--ink-black)'
    }
  }, es), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--brand-violet)',
      fontStyle: 'italic',
      marginTop: 2
    }
  }, "\u2192 ", en), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: 'var(--text-quiet)',
      marginTop: 4,
      letterSpacing: '.15em',
      fontWeight: 700
    }
  }, lat, " \xB7 ELEVENLABS \xB7 v3")))))));
}
window.VoiceView = VoiceView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/voxora_live/VoiceView.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.ChatMessage = __ds_scope.ChatMessage;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Fader = __ds_scope.Fader;

__ds_ns.FeatureCard = __ds_scope.FeatureCard;

__ds_ns.GlassCard = __ds_scope.GlassCard;

__ds_ns.IconTile = __ds_scope.IconTile;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.ModuleCard = __ds_scope.ModuleCard;

__ds_ns.OrbBackdrop = __ds_scope.OrbBackdrop;

__ds_ns.PlanCard = __ds_scope.PlanCard;

__ds_ns.PrivateBubble = __ds_scope.PrivateBubble;

__ds_ns.SegmentedTabs = __ds_scope.SegmentedTabs;

__ds_ns.StatTile = __ds_scope.StatTile;

__ds_ns.Toggle = __ds_scope.Toggle;

})();
