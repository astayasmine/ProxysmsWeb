import { getDatabase, ref, push, set } from "firebase/database";
import type { MessageSendRepository } from  "../../../../core";

export class MessageSendRepositoryImpl implements MessageSendRepository {
  async sendMessage(address: string, body: string): Promise<void> {
    const db = getDatabase();
    const messagesRef = ref(db, `send_messages`);
    const newMessageRef = push(messagesRef);

    await set(newMessageRef, {
      address,
      body: body,
    });
  }
}