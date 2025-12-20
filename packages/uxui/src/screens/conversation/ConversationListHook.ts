"use client";
import type { Conversation, ConversationUseCase } from "core";
import { useEffect, useState } from "react";

export class ConversationListHook {
  private conversationUseCase: ConversationUseCase;

  constructor({ conversationUseCase }: { conversationUseCase: ConversationUseCase }) {
    this.conversationUseCase = conversationUseCase;
  }

  useInit() {
    console.log("ConversationListHook.init called");
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
  
      const unsubscribe = this.conversationUseCase.getAllConversations((c:Conversation[]) => {
        setConversations(c);
        setLoading(false);
      });

      return () => unsubscribe();
    }, []);

    return { conversations , loading };
  }
}
