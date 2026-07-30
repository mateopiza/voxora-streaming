# PlanCard

Three-tier pricing layout used on the activate-account view.

```jsx
<PlanCard name="Pro" highlight ribbon="Más popular"
  price="$300.000" priceLabel="COP" credits={10000} liveHours={30}
  features={[{ label: "IA que orquesta la traducción", highlight: true }, "Multistreaming (3 destinos)"]}
  onCta={() => buy("pro")} />
```
