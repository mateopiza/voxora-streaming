/**
 * Floating Messenger-style PM/tip bubble.
 * @startingPoint section="Product" subtitle="Private message bubble" viewport="360x160"
 */
export interface PrivateBubbleProps {
  username: string;
  message: string;
  translated?: string;
  tipAmount?: number;
  avatarColor?: string;
}
export function PrivateBubble(props: PrivateBubbleProps): JSX.Element;
