"use client";
import type { Conversation } from "core";

type Props = {
  conversation: Conversation;
};

export function ConversationItem({ conversation }: Props) {
  return (
    <div>
      <div>{conversation.participantNames}</div>
      <div>{conversation.lastMessage}</div>
    </div>
  );
}
