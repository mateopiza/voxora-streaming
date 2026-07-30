/**
 * Vertical audio-mixer channel fader.
 * @startingPoint section="Product" subtitle="Audio fader" viewport="120x220"
 */
export interface FaderProps {
  value?: number;
  onChange?: (v: number) => void;
  label?: string;
  color?: string;
}
export function Fader(props: FaderProps): JSX.Element;
