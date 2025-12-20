import type { Conversation } from "core";

export interface ConversationGetAllRepository {
  getAllConversations(callback: (conversations: Conversation[]) => void): () => void;
}