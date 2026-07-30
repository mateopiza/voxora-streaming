# SegmentedTabs

Two roles in the product:
1. Language switcher (`size="sm"`) — ES / EN / RU.
2. **Primary in-app navigation** — this design system is deliberately no-scroll and tab-driven, so this is the workhorse for switching between VOXORA modules (Voice / Studio / Connect / Agent) without scrolling.

```jsx
<SegmentedTabs
  value={tab}
  onChange={setTab}
  size="lg"
  items={[
    { value: "voice",   label: "Voice",   icon: <Mic2 size={14}/> },
    { value: "studio",  label: "Studio",  icon: <Layers size={14}/> },
    { value: "connect", label: "Connect", icon: <MessageSquare size={14}/> },
    { value: "agent",   label: "Agent",   icon: <Bot size={14}/> },
  ]}
/>
```
