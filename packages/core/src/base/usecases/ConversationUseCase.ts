import type { Conversation }  from "../../../../core";

export interface ConversationUseCase {
  getAllConversations(callback: (items: Conversation[]) => void): () => void;
}

