/**
 * Pricing tier card. Session / Pro / Enterprise in the source.
 * @startingPoint section="Marketing" subtitle="Pricing tier card" viewport="360x520"
 */
export interface PlanFeature { label: string; highlight?: boolean; }
export interface PlanCardProps {
  name: string;
  price: string;
  priceLabel?: string;
  credits?: number | string;
  liveHours?: number | string;
  features?: (string | PlanFeature)[];
  ctaLabel?: string;
  onCta?: () => void;
  highlight?: boolean;
  eyebrow?: string;
  ribbon?: string;
  disabled?: boolean;
}
export function PlanCard(props: PlanCardProps): JSX.Element;
