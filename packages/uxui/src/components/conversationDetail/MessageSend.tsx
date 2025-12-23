"use client";

import { useState } from "react";
import { Box, TextField, IconButton, Typography } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

interface MessageSendProps {
  onSend: (text: string) => void;
}

export function MessageSend({ onSend }: MessageSendProps) {
  const [text, setText] = useState("");

  const canSend = text.trim().length > 0;

  const handleSend = () => {
    if (!canSend) return;
    onSend(text.trim());
    setText("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        p: 2,
        backgroundColor: "#121212",
        borderTop: "1px solid #2c2c2c",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          maxWidth: 800,
          gap: 1.5,
        }}
      >
        {/* Zone de saisie */}
        <TextField
          multiline
          maxRows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress} 
          placeholder="Envoyer un message"
          variant="outlined"
          size="small"
          sx={{
            flex: 1,
            backgroundColor: "#e6e6e6",
            borderRadius: "24px",
            "& .MuiOutlinedInput-root": {
              padding: "8px 16px",
              "& fieldset": { border: "none" },
            },
          }}
        />

        {/* Bouton d'envoi */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0.3,
          }}
        >
          <IconButton
            onClick={handleSend}
            disabled={!canSend}
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              color: canSend ? "#1a73e8" : "#9aa0a6",
              backgroundColor: canSend ? "#d2e3fc" : "transparent",
              "&:hover": {
                backgroundColor: canSend ? "#c6dafc" : "transparent",
              },
              "&.Mui-disabled": {
                backgroundColor: "transparent",
                color: "#9aa0a6",
              },
              transition: "0.2s",
            }}
          >
            <SendIcon fontSize="small" />
          </IconButton>

          <Typography
            sx={{
              fontSize: "11px",
              color: "#9aa0a6",
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            SMS
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
