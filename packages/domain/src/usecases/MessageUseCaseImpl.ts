import type { MessageUseCase, Message, MessageGetAllRepository } from "core";

export class MessageUseCaseImpl implements MessageUseCase {

  private messageGetAllRepo: MessageGetAllRepository;

  constructor({
    messageGetAllRepo
  }: {
    messageGetAllRepo: MessageGetAllRepository;
  }) {
    this.messageGetAllRepo = messageGetAllRepo;
  }

  getAllMessages(
    threadId: string,
    callback: (messages: Message[]) => void
  ): () => void {
    return this.messageGetAllRepo.getAllMessages(threadId, (messages) => {
      const sorted = [...messages].sort(
        (a, b) => b.date - a.date 
      );
      callback(sorted);
    });
  }
}
