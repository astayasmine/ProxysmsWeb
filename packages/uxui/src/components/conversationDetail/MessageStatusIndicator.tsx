"use client";
import { Typography } from "@mui/material";
import type { MessageStatus } from "core";

interface Props {
  status: MessageStatus;
}

export const MessageStatusIndicator: React.FC<Props> = ({ status }) => {
  let text = "";
  let color = "";

  switch (status) {
    case "SENDING":
      text = "Envoi…";
      color = "primary.main";
      break;

    case "SENT":
      text = "Envoyé";
      color = "primary.main";
      break;

    case "DELIVERED":
      text = "Envoyé";
      color = "primary.main";
      break;

    case "FAILED":
      text = "Message non envoyé";
      color = "error.main";
      break;

    case "RECEIVED":
      text = "Message reçu";
      color = "text.secondary";
      break;
  }

  return (
    <Typography
      variant="caption"
      sx={{ fontSize: "10px", color }}
    >
      {text}
    </Typography>
  );
};
