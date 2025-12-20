import type { Message, MessageGetAllRepository} from "core";
import type { Database } from "firebase/database";
import { ref, onValue, off } from "firebase/database";

const PHONES_REF = "phones";
const MESSAGES_REF = "messages";

export class MessageGetAllRepositoryImpl implements MessageGetAllRepository {
 
  private rtdb: Database
  private phoneNumber: string

  constructor({ rtdb, phoneNumber }:
    {
      rtdb: Database,
      phoneNumber: string
    }
  ) { 
    this.rtdb = rtdb
    this.phoneNumber= phoneNumber    
  }

  getAllMessages(threadId: string, callback: (messages: Message[]) => void): () => void {
    const path = `${PHONES_REF}/${this.phoneNumber}/${MESSAGES_REF}/${threadId}`;
    const messagesRef = ref(this.rtdb, path);
  
    const listener = onValue(messagesRef, (snapshot) => {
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
  
    return () => off(messagesRef, "value", listener);
  }
  
}


