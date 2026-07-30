/**
 * Landing-page feature card: icon on top, small title, muted body.
 * @startingPoint section="Marketing" subtitle="Feature grid card" viewport="360x200"
 */
export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  iconColor?: string;
}
export function FeatureCard(props: FeatureCardProps): JSX.Element;
