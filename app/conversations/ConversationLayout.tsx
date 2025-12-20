"use client";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { ConversationList } from "uxui";

interface Props {
  children: React.ReactNode;
}

export default function ConversationLayout({ children }: Props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      <AppBar position="static" sx={{ backgroundColor: "#202124", borderBottom: "1px solid #3c4043" }}>
        <Toolbar variant="dense">
          <Typography variant="h6">Proxysms Messages</Typography>
        </Toolbar>
      </AppBar>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ width: 400, borderRight: "1px solid #444", overflowY: "auto", display: "flex", flexDirection: "column" }}>
          <ConversationList />
        </div>

        <div style={{ flex: 1, backgroundColor: "#000", overflow: "hidden", display: "flex", flexDirection: "column" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
