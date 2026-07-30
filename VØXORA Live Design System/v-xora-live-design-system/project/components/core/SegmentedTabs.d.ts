/**
 * Pill segmented control. Language switcher AND the app's primary tab bar.
 * @startingPoint section="Navigation" subtitle="Segmented tabs" viewport="700x120"
 */
export interface SegmentedTabItem {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
}
export interface SegmentedTabsProps {
  value: string;
  onChange?: (v: string) => void;
  items: SegmentedTabItem[];
  size?: "sm" | "md" | "lg";
  /** dark = active pill is #0D0816 (default). brand = gradient cyan→violet. */
  tone?: "dark" | "brand";
}
export function SegmentedTabs(props: SegmentedTabsProps): JSX.Element;
