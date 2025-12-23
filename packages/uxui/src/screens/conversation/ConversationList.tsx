"use client";
import { useContainer } from "core";
import { ConversationListHook } from "../conversation/ConversationListHook"; 
import { ConversationCard } from "../../components/conversation/ConversationCard"; 
import { useRouter } from "next/navigation";

export function ConversationList() {
  const container = useContainer();
  const hook = container.resolve<ConversationListHook>("conversationListHook");
  const { conversations, loading } = hook.useInit(); 
  const router = useRouter();

  if (loading) return <div>Synchronisation...</div>;

  return (
    <ConversationCard
      conversations={conversations}
      onSelectConversation={(conv) => {
        const params = new URLSearchParams();
        if (conv.nameOrNumber) params.set("name", conv.nameOrNumber); 
        if (conv.address) params.set("address", conv.address); 
  
        router.push(`/conversations/${conv.id}?${params.toString()}`);
      }}
    />
  );
}

