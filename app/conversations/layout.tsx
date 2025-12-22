"use client";

import ConversationLayout from "./ConversationLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ConversationLayout>{children}</ConversationLayout>;
}
