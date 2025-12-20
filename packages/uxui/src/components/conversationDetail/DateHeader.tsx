"use client";
import { Box, Card, Typography } from "@mui/material";

interface Props {
  timestamp: number;
}

export function DateHeader({ timestamp }: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const msgDate = new Date(timestamp);
  const msgDateWithoutTime = new Date(timestamp);
  msgDateWithoutTime.setHours(0, 0, 0, 0);

  const oneDay = 24 * 60 * 60 * 1000;

  let dateText: string;

  if (msgDateWithoutTime.getTime() === today.getTime()) {
    dateText = "Aujourd'hui";
  } else if (msgDateWithoutTime.getTime() === today.getTime() - oneDay) {
    dateText = "Hier";
  } else {
    dateText = msgDate.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    dateText =
      dateText.charAt(0).toUpperCase() + dateText.slice(1);
  }

  
  const timeText = msgDate.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).replace(":", "h");

  return (
    <Box sx={{ display: "flex", justifyContent: "center", py: 1 }}>
      <Card
        sx={{
          px: 2,
          py: 0.5,
          backgroundColor: "#1e1e1e",
        }}
        elevation={1}
      >
        <Typography variant="caption" sx={{ color: "#ccc", textAlign: "center" }}>
          {dateText} à {timeText}
        </Typography>
      </Card>
    </Box>
  );
}

