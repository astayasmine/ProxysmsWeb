import type {
  ConversationUseCase,
  Conversation,
  ConversationGetAllRepository,
}
  from "core";

export class ConversationUseCaseImpl implements ConversationUseCase {

  private conversationGetAllRepo: ConversationGetAllRepository

  constructor({ conversationGetAllRepo}:
    {
      conversationGetAllRepo: ConversationGetAllRepository,
    }
  ) {
    this.conversationGetAllRepo = conversationGetAllRepo;
  }

  getAllConversations(
    callback: (items: Conversation[]) => void
  ): () => void {
    return this.conversationGetAllRepo.getAllConversations((conversations) => {
      const sorted = [...conversations].sort(
        (a, b) => b.lastMessageDate - a.lastMessageDate
      );
      callback(sorted);
    });
  }
}










