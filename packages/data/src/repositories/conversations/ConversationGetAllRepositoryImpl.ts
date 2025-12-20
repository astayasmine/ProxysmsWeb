import type { ConversationGetAllRepository, Conversation } from "../../../../core";
import type { Database } from "firebase/database";
import { ref, get, onValue , off } from "firebase/database";

const PHONES_REF = "phones";
const CONVERSATIONS_REF = "conversations";

export class ConversationGetAllRepositoryImpl implements ConversationGetAllRepository {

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

 getAllConversations(callback: (conversations: Conversation[]) => void): () => void {
    const path = `${PHONES_REF}/${this.phoneNumber}/${CONVERSATIONS_REF}`;
    const conversationsRef = ref(this.rtdb, path);

    const listener = onValue(conversationsRef, (snapshot) => {
      if (!snapshot.exists()) {
        callback([]);
        return;
      }

      const data = snapshot.val();
      const conversations: Conversation[] = Object.keys(data).map((threadId) => {
        const item = data[threadId];
        return {
          threadId,
          address: item.address,
          participantNames: item.contactName || item.address,
          lastMessage: item.body || "",
          lastMessageDate: item.date,
          hasUnread: !item.read,
        } as Conversation;
      });

      callback(conversations);
    });

    return () => off(conversationsRef, "value", listener);
  }
}

