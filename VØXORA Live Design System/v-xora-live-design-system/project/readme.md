# VØXORA Live — Design System

**Suite de producción, traducción y CRM en tiempo real para creadores de contenido en vivo.** This design system captures the "Vocal Glass" pastel aesthetic used across the VØXORA Live product — a Spanish-first live-streaming toolkit that combines real-time voice translation with a cloned voice, lip-sync, an omni-channel chat with CRM, an AI agent, an audio mixer, and multi-platform RTMP restreaming.

## Sources

- **GitHub codebase:** https://github.com/mateopiza/VOXORALIVE — the ground truth for tokens, layout, and copy tone. The screens in `src/components/AuthScreen.tsx` and `src/components/PlansPanel.tsx` defined every value in this system. The landing README (Spanish, in the repo root) is the marketing voice source. Explore that repo directly for deeper context on the Electron desktop shell, the Cloudflare Worker payments backend, and the OmniChatFeed / PrivateMessageBubbles chat implementation.
- **No Figma file was provided.**
- **No custom logo asset was provided** — VØXORA is a wordmark (Space Grotesk, weight 300, tracking 0.2em, always with the slashed-O). The favicon at `assets/icon.png` is the desktop-app icon copied from the repo.

## Product

VØXORA Live is five modules in one app:

- **VOXORA Voice** — transcribes, translates and re-synthesises speech with the user's cloned voice + lip-sync (Groq Whisper + Groq/OpenRouter LLM + ElevenLabs).
- **VOXORA Studio** — live scene production: zoom, mirror, overlays, filters, RTMP with NVENC.
- **VOXORA Connect** — a unified chat feed across Chaturbate / Stripchat / Camsoda, floating private-message bubbles, CRM per viewer, `@copilot` reply suggestions.
- **VOXORA Agent** — Advisor (recommendations) and Copilot (Playwright-driven browser actions, with a Gemini → GPT-4o → Claude visual-fallback cascade).
- **VOXORA Audio Mixer** — 4-channel live mix (Mic / Music / Voice / Fill) with automatic ducking on the fill track.

The design system is built to author these surfaces at high fidelity **without ever scrolling** — every UI kit is a single-view, tab-driven canvas that fits 1440×900.

## Content fundamentals

- **Language:** Spanish first (Colombia, informal); English and Russian mirrors exist in the source. Trilingual copy is a first-class citizen — the language switch is in the top-right of every marketing surface.
- **Tone:** direct, warm, aspirational, monetization-forward. "Multiplica tu audiencia por 10", "Tu pasaporte a la audiencia global", "Tu persona. Tu voz. En vivo." The audience is broadcasters, so copy reads more like a hype coach than a SaaS. Second person "tú"; never "usted".
- **Casing:** sentence-case headlines with sparingly-used italic/color accents. **CTAs are ALWAYS uppercase and tracked** (`letter-spacing: 0.2em`) — `CREAR MI CUENTA`, `INICIAR SESIÓN`, `PAGAR CON BOLD`. Eyebrow labels above headings are 10 px, uppercase, tracked to 0.3em.
- **Numerals:** COP-formatted prices with `.` thousands (`$40.000`, `$300.000`). Balances are integers + short units ("6 h", "1000 créditos"). Latency and bitrate use raw units ("620 ms", "4500 Kbps").
- **Wordmark:** `VØXORA` — the slashed-O carries the brand. Never render "VOXORA" in marketing surfaces (the ASCII spelling is fine in code / paths). The `LIVE` tag follows it in `#22D3EE`, weight 700, tracked to 0.2em, baseline-lifted.
- **Emoji:** none. The brand uses monoline Lucide icons (`Mic2`, `Languages`, `Video`, `Radio`, `MessageSquare`, `ShieldCheck`, `Bot`, `Sparkles`, `Cloud`, `Layers`, `Wand2`). ✧-glyphs stand in as placeholders in this design system where icon lookups aren't wired yet; keep replacing them with Lucide as pages are built.

## Visual foundations

- **Canvas:** `#F7F5FF` — a pastel lavender wash. Not white. Applied to `<body>` on every surface.
- **Orb backdrop:** three soft blobs — cyan `#22D3EE` (top-left, 40% opacity, 100 px blur, gentle pulse), violet `#8B5CF6` (bottom-right, 30%, 120 px blur), pink `#EC4899` (mid-right, 20%, 80 px blur) — all `mix-blend-mode: multiply`, absolutely positioned inside a `position: relative` root. Content sits on top at `zIndex: 10`.
- **Glass:** every panel is `rgba(255,255,255, 0.40 – 0.70)` with `backdrop-filter: blur(24–32px)`, a `1px solid rgba(255,255,255, 0.60)` hairline border, and one of the soft purpled drop-shadows in `tokens/effects.css`. Never grey shadows.
- **Radii:** chunky by default. Inputs `16`, buttons `16`, small cards `20`, plans `32`, auth card `40`. Nothing sharp.
- **Borders:** 1 px white translucent on glass; `rgba(13,8,22,0.05)` for internal dividers. No coloured strokes.
- **Type:** Space Grotesk for display, Inter for body, JetBrains Mono for diagnostics. Hero headlines are `weight: 300` with a `weight: 600` colored word inside them.
- **Gradients:** two — brand duo `linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%)` and brand tri `linear-gradient(90deg, #22D3EE, #8B5CF6, #EC4899)`. Reserved for one primary CTA per view and the highlighted plan card's fill.
- **Backgrounds:** the pastel canvas + orbs is the only background. Never full-bleed photography, never grain, never repeating patterns, never dark mode.
- **Animation:** short and soft — `700ms cubic-bezier(0.22, 1, 0.36, 1)` for hero entrance (`opacity 0→1 + y 30→0`), `250ms` for state changes. Hover on primary CTA `scale(1.03)`. Orbs pulse at 4 s. No bounces, no infinite decoration.
- **Hover:** on gradient buttons `scale(1.03)` + shadow deepens. On glass tiles opacity of the fill lifts. On text links color shifts violet → cyan.
- **Press:** subtle `scale(0.99)`, no color flash.
- **Transparency & blur:** everywhere. Glass without blur is a bug — every card, every header, every input relies on `backdrop-filter`.
- **Imagery vibe:** in the source there is no photography; the pastel orb backdrop IS the imagery. Fake camera frames are painted with `radial-gradient` blushes of pink and cyan on a `#1a1030` base — never realistic photos, never dark neutral greys.
- **Layout rules:** **no scroll**. Full-height (`100vh`), padded `16 px`, tabbed. Fixed elements are the header, the tab bar, and the private-message bubble stack (bottom-right).

## Iconography

The source uses **Lucide** (`lucide-react`) as the only icon system — monoline, 1.5 px stroke, no fills. All icons in the app are Lucide by name (`Mic2`, `Languages`, `Sparkles`, `Bot`, `ShieldCheck`, `MessageSquare`, `Cable`, `Radio`, `Video`, `Globe`, `Wand2`, `CheckCircle2`, `RefreshCw`, `ExternalLink`, `Cloud`, `Layers`).

- **Emoji:** never.
- **Custom SVG glyphs:** never draw your own — pull from `lucide.dev` or the CDN (`https://unpkg.com/lucide-static@latest/icons/<name>.svg`).
- **Fallback:** the design-system component thumbnails and this-repo prototypes use monoline unicode glyphs (◐ ◆ ✉ ✦ ☁ ≡ ♥) as placeholders because inline Babel can't import `lucide-react`. **Replace these with real Lucide SVGs when authoring production designs.** Each module has an assigned Lucide icon:
  - Voice → `Mic2` (`#22D3EE`)
  - Studio → `Layers` (`#8B5CF6`)
  - Connect → `MessageSquare` (`#EC4899`)
  - Agent → `Bot` (`#F59E0B`)
  - Cloud → `Cloud` (`#10B981`)
  - Mixer → `Cable` (`#3B82F6`)
- **Logo asset:** the only real image in the repo is `assets/icon.png` (a 468 KB rendered app icon). It is copied in as-is; the wordmark itself is type.

## Index

**Root**
- `styles.css` — the single import consumers link.
- `readme.md` — this file.
- `SKILL.md` — Agent-Skills-compatible skill descriptor.
- `assets/icon.png` — VØXORA Live desktop icon (copied from the repo).

**Tokens** — everything under `tokens/`
- `colors.css` — brand accents, ink, glass, gradients, module tints, semantic.
- `typography.css` — Space Grotesk / Inter / JetBrains scales, weights, tracking, eyebrow presets.
- `spacing.css` — 4-based scale + container widths.
- `effects.css` — radii, shadows, blur, motion, orb geometry.
- `fonts.css` — the Google Fonts CDN import.

**Components** — every export lives under `components/core/`
- `Logo` — VØXORA wordmark + LIVE tag lock-up.
- `OrbBackdrop` — three pastel orb blobs; the app's canvas texture.
- `GlassCard` — universal translucent surface (tones 40–70, radii xs–3xl).
- `Button` — brand / glass / dark / ghost / gradient-outline variants.
- `Input` — glass text field with an optional lead icon.
- `Badge` — uppercase pill in 8 tones.
- `Eyebrow` — 10 px uppercase caption in violet / cyan / pink / muted.
- `SegmentedTabs` — pill tab bar (language switcher + main app nav).
- `StatTile` — cyan/violet/pink balance tile (Créditos VOX, Horas Live).
- `IconTile` — tinted icon square (module glyph holder).
- `FeatureCard` — landing feature card (icon + title + body).
- `ModuleCard` — one VOXORA module (icon tile + name + description).
- `PlanCard` — pricing tier card with ribbon, eyebrow, stats and features.
- `ChatMessage` — OmniChatFeed row with platform pill and translation line.
- `PrivateBubble` — floating Messenger-style PM/tip bubble.
- `Toggle` — brand-gradient on/off switch.
- `Fader` — vertical audio-mixer channel fader.

**UI kits**
- `ui_kits/voxora_live/` — the main studio recreation. Tabbed single-view: Voice / Studio / Connect / Agent / Mixer. This is the "no scroll, single vista con varias pestañas" experience described in the brief.
- `ui_kits/landing/` — the marketing landing (hero + features + modules + plans), single-view.
- `ui_kits/auth/` — the sign-up + activate-plan combined view, single-view.

**Guidelines** — foundation specimen cards under `guidelines/`. All appear as cards in the Design System tab, grouped by Type / Colors / Spacing / Brand.

## Intentional additions

The VØXORA source doesn't ship a design-system-shaped component library — every screen mixes Tailwind classes with inline styles. This design system extracts recurring patterns as named components; every addition is grounded in a specific source occurrence:

- `SegmentedTabs` — extracted from the ES/EN/RU language switcher; also used to drive the top-level no-scroll navigation the brief requested.
- `Fader` — extracted from the description of `VOXORA Audio Mixer`'s 4-channel mix. The source stores levels but does not visualise them; this component is the visual missing piece.

Nothing else is invented — `PlanCard`, `ChatMessage`, `PrivateBubble`, `ModuleCard`, `StatTile`, `FeatureCard` all map to concrete JSX in `AuthScreen.tsx` / `PlansPanel.tsx` / `OmniChatFeed.tsx` / `PrivateMessageBubbles.tsx`.

## Caveats

- Icons are unicode-glyph placeholders in this system's own cards because inline Babel cannot import `lucide-react`; substitute real Lucide SVGs in production designs.
- Fonts are loaded from Google Fonts CDN, not bundled as `@font-face` files. Swap `tokens/fonts.css` for `@font-face` rules against local `.woff2` files if you need offline builds.
- No `.fig` file was provided; typography sizes and exact spacing were reverse-engineered from the JSX inline styles, not from a design source of truth.
