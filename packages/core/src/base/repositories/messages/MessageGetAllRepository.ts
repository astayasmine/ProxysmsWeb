import type { Message } from "core";

export interface MessageGetAllRepository {

  getAllMessages(threadId: string, callback: (messages: Message[]) => void): () => void;
}  