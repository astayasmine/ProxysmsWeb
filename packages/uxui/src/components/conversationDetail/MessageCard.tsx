"use client";
import { Box, Typography, Avatar } from "@mui/material";
import type { Message } from "core";
import { MessageStatusIndicator } from "./MessageStatusIndicator";

interface Props {
  message: Message;
  isMe: boolean;
  showAvatar: boolean;
  avatarColor?: string;
  avatarContent?: string;
}

export function MessageCard({
  message,
  isMe,
  showAvatar,
  avatarColor,
  avatarContent,
}: Props) {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: isMe ? "flex-end" : "flex-start",
        maxWidth: isMe ? "80%" : "70",
        gap: 3,
        px: 2,          
        mb: 0.8,
      }}
    >
  
      {!isMe && showAvatar && (
        <Avatar
          sx={{
            bgcolor: avatarColor || "#666",
            width: 32,
            height: 32,
            fontSize: 14,
          }}
        >
          {avatarContent}
        </Avatar>
      )}

      {/* Conteneur bulle + statut */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: isMe ? "flex-end" : "flex-start",
       maxWidth: isMe ? "50%" : "70"
        }}
      >
        {/* Bulle */}
        <Box
          sx={{
            backgroundColor: isMe ? "#1A73E8" : "#3C3C3C",
            color: "#FFFFFF",
            px: 2,
            py: 1,
            borderRadius: 3,

            borderTopLeftRadius: isMe ? 18 : 6,
            borderTopRightRadius: isMe ? 6 : 18,
            borderBottomLeftRadius: 18,
            borderBottomRightRadius: 18,

            boxShadow: "0px 1px 2px rgba(0,0,0,0.3)",
            wordBreak: "break-word",
          }}
        >
          <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
            {message.body}
          </Typography>
        </Box>

        {isMe && (
          <Box sx={{ mt: 0.2 }}>
            <MessageStatusIndicator status={message.status} />
          </Box>
        )}
      </Box>
    </Box>
  );
}

