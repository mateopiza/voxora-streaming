/**
 * Uppercase pill. "Lanzamiento", "Más popular", status flags.
 * @startingPoint section="Core" subtitle="Status pills" viewport="700x120"
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "brand" | "cyan" | "violet" | "pink" | "success" | "neutral" | "danger" | "dark";
  size?: "xs" | "sm" | "md";
}
export function Badge(props: BadgeProps): JSX.Element;
