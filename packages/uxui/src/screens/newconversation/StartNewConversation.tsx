"use client";

import { Box, TextField, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useContainer } from "core";
import { StartNewConversationHook } from "./StartNewConversationHook";

export function StartNewConversation() {
  const router = useRouter();

  const container = useContainer();
  const hook = container.resolve<StartNewConversationHook>(
    "startNewConversationHook"
  );

  const { number, setNumber } = hook.useInit();

  const handleStartConversation = () => {
    if (!number.trim()) return;

    router.push(
      `/conversations/${encodeURIComponent(number)}`
    );
    
   /* router.push(
      `/conversations/new?address=${encodeURIComponent(number)}`
    );*/

    setNumber("");
  };

  return (
    <Box
      sx={{
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        height: "100%",
        backgroundColor: "#f5f5f5",
      }}
    >
      <TextField
        label="Numéro de téléphone"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        fullWidth
      />

      <Button
        variant="contained"
        onClick={handleStartConversation}
        disabled={!number.trim()}
      >
        Démarrer une discussion
      </Button>
    </Box>
  );
}
