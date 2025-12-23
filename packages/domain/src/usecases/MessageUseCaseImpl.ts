import type { MessageUseCase, Message, MessageGetAllRepository,MessageSendRepository } from "core";

export class MessageUseCaseImpl implements MessageUseCase {

  private messageGetAllRepo: MessageGetAllRepository;
  private messageSendRepo: MessageSendRepository;


  constructor({
    messageGetAllRepo,
    messageSendRepo
  }: {
    messageGetAllRepo: MessageGetAllRepository;
    messageSendRepo: MessageSendRepository;
  }) {
    this.messageGetAllRepo = messageGetAllRepo;
    this.messageSendRepo = messageSendRepo;
  }

  getAllMessages(
    threadId: string,
    callback: (messages: Message[]) => void
  ): () => void {
    return this.messageGetAllRepo.getAllMessages(threadId, (messages) => {
      const sorted = [...messages].sort(
        (a, b) => a.date - b.date 
      );
      callback(sorted);
    });
  }
  async sendMessage(address: string, body: string): Promise<void> {
    if (!body.trim()) return; 
    await this.messageSendRepo.sendMessage(address, body);
  }
}
