/**
 * The universal VØXORA surface: translucent white with heavy backdrop-blur
 * and a hairline white border. Pretty much every panel is one of these.
 * @startingPoint section="Foundations" subtitle="Glass surface" viewport="360x220"
 */
export interface GlassCardProps extends React.HTMLAttributes<HTMLElement> {
  /** Opacity of the white fill. 60 = default. 70 = auth card. 50 = feature card. */
  tone?: "40" | "50" | "60" | "70";
  /** Radius token. 2xl for CTA / plans, 3xl for auth, xl for module cards. */
  radius?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "pill" | string;
  padding?: "sm" | "md" | "lg" | "xl" | string;
  /** md = default, lg = CTA, auth = auth card, pro = highlighted plan. */
  shadow?: "none" | "sm" | "md" | "lg" | "auth" | "pro";
  blur?: "md" | "lg" | "xl" | string;
  as?: keyof JSX.IntrinsicElements;
}
export function GlassCard(props: GlassCardProps): JSX.Element;
