"use client";

import { Box } from "@mui/material";
import { useEffect, useRef } from "react";
import { useContainer } from "core";
import type { ConversationDetailHook } from "../conversationDetail/ConversationDetailHook";
import { ConversationDetailTopBar } from "../../components/conversationDetail/ConversationDetailTopBar";
import { MessageList } from "../../components/conversationDetail/MessageList";
import { useParams, useSearchParams } from "next/navigation";
import { getAvatarColor } from "../../components/conversation/avatar";
import { MessageSend } from "../../components/conversationDetail/MessageSend";

export function ConversationDetail() {
  const params = useParams();
  const searchParams = useSearchParams();

  const conversationId =
    Array.isArray(params.id) ? params.id[0] : params.id ?? "";

  const participantName = searchParams.get("name");
  const address = searchParams.get("address");

  const displayName = participantName ?? conversationId;

  const avatarColor = getAvatarColor(conversationId);
  const avatarContent = displayName?.[0] ?? "?";

  const container = useContainer();
  const hook = container.resolve<ConversationDetailHook>(
    "conversationDetailHook"
  );

  const { messages, loading, sendMessage } = hook.useConversationDetail(
    conversationId,
    participantName,
    address ?? conversationId
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
  }, [messages]);

  if (loading) {
    return <Box sx={{ color: "#fff", p: 2 }} />;
  }

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#121212",
      }}
    >
      {/* TOP BAR */}
      <Box sx={{ flexShrink: 0 }}>
        <ConversationDetailTopBar participantName={displayName} />
      </Box>

      {/* MESSAGES */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          px: 1,
        }}
      >
        <MessageList
          messages={messages}
          avatarColor={avatarColor}
          avatarContent={avatarContent}
        />
        <div ref={messagesEndRef} />
      </Box>

      {/* ENVOI MESSAGE */}
      <Box sx={{ flexShrink: 0 }}>
        <MessageSend onSend={sendMessage} />
      </Box>
    </Box>
  );
}









/*"use client";

import { Box } from "@mui/material";
import { useEffect, useRef } from "react";
import { useContainer } from "core";
import type { ConversationDetailHook } from "../conversationDetail/ConversationDetailHook";
import { ConversationDetailTopBar } from "../../components/conversationDetail/ConversationDetailTopBar";
import { MessageList } from "../../components/conversationDetail/MessageList";
import { useParams, useSearchParams } from "next/navigation";
import { getAvatarColor } from "../../components/conversation/avatar";
import { MessageSend } from "../../components/conversationDetail/MessageSend";

export function ConversationDetail() {
  const params = useParams();
  const searchParams = useSearchParams();

  const conversationId = Array.isArray(params.id) ? params.id[0] : params.id ?? "";
  const participantName = searchParams.get("name");
  const address = searchParams.get("address");

  const avatarColor = getAvatarColor(conversationId);
  const avatarContent = participantName?.[0] ?? "?";

  const container = useContainer();
  const hook = container.resolve<ConversationDetailHook>("conversationDetailHook");

  const { messages, loading, sendMessage } = hook.useConversationDetail(
    conversationId,
    participantName,
    address
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
  }, [messages]);

  if (loading) {
    return <Box sx={{ color: "#fff", p: 2 }} />;
  }

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#121212",
      }}
    >
      <Box sx={{ flexShrink: 0 }}>
        <ConversationDetailTopBar participantName={participantName} />
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          px: 1,
        }}
      >
        <MessageList
          messages={messages}
          avatarColor={avatarColor}
          avatarContent={avatarContent}
        />
        <div ref={messagesEndRef} />
      </Box>

      {/* Champ d'envoi de message *///}
     /* <Box sx={{ flexShrink: 0 }}>
        <MessageSend onSend={sendMessage} />
      </Box>
    </Box>
  );
}

*/