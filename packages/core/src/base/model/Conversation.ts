export interface Conversation {
    threadId: string;
    address: string;
    lastMessage: string;
    lastMessageDate: number;
    messageCount?: number;
    hasUnread: boolean;
    participantNames: string;
  }
  