import type { Message }  from "../..";

export interface MessageUseCase {
  getAllMessages(threadId: string, callback: (messages: Message[]) => void): () => void;
  sendMessage(address: string, body: string): Promise<void>;
}