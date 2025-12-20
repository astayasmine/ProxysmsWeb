import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/conversations");
}


/*"use client";
export default function ConversationsPage() {
  return <div />;
}*/
