---
name: voxora-live-design
description: Use this skill to generate well-branded interfaces and assets for VØXORA Live — a Spanish-first real-time voice-translation + live-streaming suite for webcam creators — either for production or throwaway prototypes/mocks/etc. Contains the essential "Vocal Glass" (pastel lavender + cyan/violet/pink orbs, translucent white cards with backdrop-blur) guidelines, colors, type (Space Grotesk / Inter / JetBrains Mono), fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files:

- `styles.css` and everything under `tokens/` for the raw design tokens.
- `components/core/` for the reusable primitives — each has a `.jsx`, a `.d.ts`, and a `.prompt.md` with usage notes.
- `ui_kits/` for full-view recreations: `voxora_live/` (the studio, tabbed and no-scroll), `landing/` (marketing single-view), `auth/` (register + activate plan single-view).
- `guidelines/` for foundation specimen cards you can crib color/type/spacing from.

If creating visual artifacts (slides, mocks, throwaway prototypes, one-off HTML), copy the tokens and assets out and produce static HTML files that link `styles.css`. Every full-screen surface must wrap its content in a `position: relative` root with `<OrbBackdrop />` (or the equivalent hand-rolled three-blob backdrop) behind glass cards — that pastel-with-orbs canvas IS the brand. CTAs are always uppercase and tracked; the wordmark is always `VØXORA` with the slashed-O and the cyan `LIVE` tag. Prefer a single-view tabbed layout over scrolling wherever the surface allows.

If working on production code, copy assets and read the rules here to become an expert in designing with this brand. The upstream source of truth is https://github.com/mateopiza/VOXORALIVE — read `src/components/AuthScreen.tsx` and `src/components/PlansPanel.tsx` for the highest-fidelity examples.

If the user invokes this skill without any other guidance, ask them what they want to build or design (a specific module: Voice / Studio / Connect / Agent / Mixer? a marketing surface? a slide deck? a print asset?), ask a couple of clarifying questions about language (ES / EN / RU), and then act as an expert designer who outputs HTML artifacts *or* production code, depending on the need.
