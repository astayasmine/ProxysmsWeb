"use client";

import { useState, useEffect } from "react";
import type { MessageUseCase, Message } from "core";

export class ConversationDetailHook {
  private messageUseCase: MessageUseCase;

  constructor({ messageUseCase }: { messageUseCase: MessageUseCase }) {
    this.messageUseCase = messageUseCase;
  }

  useConversationDetail(threadId: string, participantName?: string, address?: string) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      if (!threadId) return;

      setLoading(true);

      const unsubscribe = this.messageUseCase.getAllMessages(threadId, (msgs: Message[]) => {
        setMessages(msgs); 
        setLoading(false);
      });

      return () => unsubscribe();
    }, [threadId]);

    const sendMessage = async (text: string) => {
      if (!threadId || !text.trim()) return;

      const tempMessage: Message = {
        id: `temp-${Date.now()}`,
        threadId,
        body: text,
        type: 2,
        status: "SENDING",
        date: Date.now(),
        read: false,
        address: address,
        contactName: participantName || "",
      };
      setMessages((prev) => [...prev, tempMessage]);

      await this.messageUseCase.sendMessage(address || "", text);
    };

    return { messages, loading, sendMessage };
  }
}



