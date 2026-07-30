# OrbBackdrop

Absolutely-positioned pastel blobs (cyan / violet / pink) that live behind glass surfaces. It IS the VØXORA canvas — every full-screen surface renders it inside its `position:relative` root, then layers content at `zIndex: 10`.

```jsx
<div style={{ position: "relative", background: "var(--canvas)", minHeight: "100vh", overflow: "hidden" }}>
  <OrbBackdrop />
  <main style={{ position: "relative", zIndex: 10 }}>…</main>
</div>
```

- `variant="duo"` on auth cards (no pink orb, softer).
- Never place orbs inside a container with `overflow: visible` — they bleed by design and rely on the parent clipping.
