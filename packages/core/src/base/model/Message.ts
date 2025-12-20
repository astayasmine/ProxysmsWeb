import type { MessageStatus } from "./MessageStatus";
export type { MessageStatus };

export interface Message {
    id: string;
    threadId: string;
    address?: string;
    body?: string;
    status: MessageStatus;
    date: number;
    type: number;
    read: boolean;
    contactName?: string;
  }