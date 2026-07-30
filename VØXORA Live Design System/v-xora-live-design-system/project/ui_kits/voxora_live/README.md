# VØXORA Live — UI kit

Single-view, no-scroll recreation of the VØXORA Live desktop app.
The whole app fits at 1440×900 with a header + tab bar; each of the five
modules is a full-view tab — never scrolls, never opens modals.

**Files**
- `index.html` — mounts the app and wires the tab state.
- `Header.jsx` — logo, balance tiles, language switcher, plan chip.
- `TabBar.jsx` — segmented control that switches modules.
- `VoiceView.jsx` — VOXORA Voice (camera + transcript + language dial).
- `StudioView.jsx` — scene, overlays, camera controls.
- `ConnectView.jsx` — OmniChatFeed + PrivateBubble stack + CRM.
- `AgentView.jsx` — Advisor + Copilot cards, action log.
- `MixerView.jsx` — 4-channel Audio Mixer with faders.
- `fake.js` — sample fixtures (messages, viewers, plans).
