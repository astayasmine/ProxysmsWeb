import type { Conversation } from "../../model/Conversation";

export interface ConversationGetAllRepository {
  getAllConversations(callback: (conversations: Conversation[]) => void): () => void;
}