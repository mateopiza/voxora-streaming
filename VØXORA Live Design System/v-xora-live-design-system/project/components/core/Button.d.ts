/**
 * VØXORA primary action. Uppercase widetrack labels — always.
 * @startingPoint section="Core" subtitle="Buttons & CTAs" viewport="700x220"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "brand" | "glass" | "dark" | "ghost" | "gradient-outline";
  size?: "xs" | "sm" | "md" | "lg";
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}
export function Button(props: ButtonProps): JSX.Element;
