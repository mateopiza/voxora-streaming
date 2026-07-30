/**
 * OmniChatFeed row.
 * @startingPoint section="Product" subtitle="Chat message row" viewport="700x120"
 */
export interface ChatMessageProps {
  platform: "chaturbate" | "stripchat" | "camsoda" | "system";
  username: string;
  message: string;
  translated?: string;
  tipAmount?: number;
  kind?: "message" | "tip" | "follow";
}
export function ChatMessage(props: ChatMessageProps): JSX.Element;
