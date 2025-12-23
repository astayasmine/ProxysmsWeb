import type { Message, MessageGetAllRepository } from "core";
import type { Database } from "firebase/database";
import { ref, onValue, off, query, orderByChild } from "firebase/database";

const PHONES_REF = "phones";
const MESSAGES_REF = "messages";

export class MessageGetAllRepositoryImpl implements MessageGetAllRepository {
  private rtdb: Database;
  private phoneNumber: string;

  constructor({
    rtdb,
    phoneNumber,
  }: {
    rtdb: Database;
    phoneNumber: string;
  }) {
    this.rtdb = rtdb;
    this.phoneNumber = phoneNumber;
  }

  getAllMessages(threadId: string, callback: (messages: Message[]) => void): () => void {
    const path = `${PHONES_REF}/${this.phoneNumber}/${MESSAGES_REF}/${threadId}`;
    const messagesQuery = query(ref(this.rtdb, path), orderByChild("date"));

    const listener = onValue(messagesQuery, (snapshot) => {
      if (!snapshot.exists()) {
        callback([]);
        return;
      }

      const data = snapshot.val();
      const messages: Message[] = Object.keys(data).map((id) => {
        const item = data[id];
        return {
          ...item,
          threadId: id,
          contactName: item.contactName || item.person || "",
        } as Message;
      });
      callback(messages);
    });

    return () => off(messagesQuery, "value", listener);
  }
}



