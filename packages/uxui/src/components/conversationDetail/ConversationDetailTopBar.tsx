"use client";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";

interface Props {
  participantName?: string;
  address?: string;         
}

export function ConversationDetailTopBar({
  participantName,
  address,
}: Props) {

  const displayText = participantName || address || "";

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "#121212",
        borderBottom: "1px solid #333",
      }}
    >
      <Toolbar>
        <Box sx={{ display: "flex", alignItems: "center", overflow: "hidden" }}>
          <Typography
            variant="subtitle1"
            noWrap
            sx={{ color: "white", maxWidth: "calc(100vw - 32px)", fontWeight: 500 }}
          >
            {displayText}
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
