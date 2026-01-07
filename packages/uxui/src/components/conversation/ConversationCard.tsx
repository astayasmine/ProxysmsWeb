"use client";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
} from "@mui/material";
import MessageIcon from "@mui/icons-material/Message";
import { useRouter } from "next/navigation";

import type { Conversation } from "core";
import { getAvatarColor } from "./avatar";

interface Props {
  conversations: Conversation[];
  onSelectConversation?: (conv: {
    id: string;
    nameOrNumber: string;
    address?: string;
  }) => void;
}

export function ConversationCard({ conversations, onSelectConversation }: Props) {
  const router = useRouter();
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%", backgroundColor: "#121212" }}>
      <Box sx={{ flex: 1, overflowY: "auto", p: 2 }}>
        <Button
          variant="contained"
          startIcon={<MessageIcon />}
          sx={{
            mb: 2,
            ml: 7,
            borderRadius: 8,
            backgroundColor: "#1e88e5",
            color: "#fff",
            textTransform: "none",
            "&:hover": { backgroundColor: "#1565c0" },
          }}
          onClick={() => router.push("/conversations/new")}
        >
          Démarrer une discussion
        </Button>

        <Stack spacing={1}>
          {conversations.map((conv) => {
            const nameOrNumber =
              conv.participantNames?.trim() ||
              conv.address?.trim() ||
              "…";

            const avatarContent = !/^\+?\d/.test(nameOrNumber)
              ? nameOrNumber[0].toUpperCase()
              : "";

            const avatarColor = getAvatarColor(conv.threadId);

            return (
              <Card
                key={conv.threadId}
                sx={{
                  borderRadius: 3,
                  backgroundColor: "#1e1e1e",
                  cursor: "pointer",
                  "&:hover": { backgroundColor: "#2a2a2a" },
                }}
                onClick={() =>
                  onSelectConversation?.({
                    id: conv.threadId,
                    nameOrNumber,
                    address: conv.address,
                  })
                }
              >
                <CardContent sx={{ display: "flex", alignItems: "center", p: 1.5 }}>
                  <Avatar
                    sx={{
                      bgcolor: avatarColor,
                      width: 40,
                      height: 40,
                      mr: 2,
                      fontSize: 16,
                    }}
                  >
                    {avatarContent}
                  </Avatar>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle2" color="white" noWrap>
                      {nameOrNumber}
                    </Typography>
                    <Typography variant="body2" color="gray" noWrap>
                      {conv.lastMessage || "…"}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}


