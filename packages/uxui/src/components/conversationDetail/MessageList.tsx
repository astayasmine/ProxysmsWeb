"use client";
import { useEffect, useRef } from "react";
import { Box, Stack } from "@mui/material";
import type { Message } from "core";
import { MessageCard } from "./MessageCard";
import { DateHeader } from "./DateHeader";

interface Props {
  messages: Message[];
  avatarColor?: string;
  avatarContent?: string;
}

export const MessageList: React.FC<Props> = ({
  messages,
  avatarColor,
  avatarContent,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const OUTGOING = [2, 4, 5, 6]; 

  const groupedMessages: Record<string, Message[]> = {};
  messages.forEach((msg) => {
  const dateKey = new Date(msg.date).toISOString().slice(0, 10);
  if (!groupedMessages[dateKey]) groupedMessages[dateKey] = [];
  groupedMessages[dateKey].push(msg);
});


  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;

    if (distanceFromBottom < 50) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  return (
    <Box
      ref={containerRef}
      sx={{
        width: "100%",
        height: "100%",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        p: 1,
      }}
    >
       <Box sx={{ marginTop: "auto" }}>
      {Object.entries(groupedMessages).map(([dateKey, dayMessages]) => (
        <Stack spacing={0.5} key={dateKey}>
          <DateHeader timestamp={dayMessages[0].date} />

          {dayMessages.map((msg, i) => {
            const isMe = OUTGOING.includes(msg.type);
            const prevMsg = dayMessages[i - 1];
            const prevIsMe = prevMsg && OUTGOING.includes(prevMsg.type);
            const showAvatar = !isMe && (!prevMsg || prevIsMe);

            return (
              <MessageCard
                key={msg.id}
                message={msg}
                isMe={isMe}
                showAvatar={showAvatar}
                avatarColor={avatarColor}
                avatarContent={avatarContent}
              />
            );
          })}
        </Stack>
      ))}
    </Box>
    </Box>
  );
};
