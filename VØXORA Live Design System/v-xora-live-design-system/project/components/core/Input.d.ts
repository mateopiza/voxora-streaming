/**
 * Glass text input with an optional lead icon. Cyan focus ring.
 * @startingPoint section="Forms" subtitle="Text field" viewport="420x120"
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}
export function Input(props: InputProps): JSX.Element;
