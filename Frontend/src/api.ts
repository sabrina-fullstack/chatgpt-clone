const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

export type Message = {
  role: "user" | "assistant";
  content: string;
};

export type ConversationSummary = {
  id: number;
  created_at: string;
  title: string | null;
};

export async function createConversation(): Promise<number> {
  const res = await fetch(`${API_URL}/conversations`, { method: "POST" });
  if (!res.ok) throw new Error("Could not create conversation");
  const data = await res.json();
  return data.id;
}

export async function sendMessage(
  conversationId: number,
  content: string,
): Promise<Message> {
  const res = await fetch(
    `${API_URL}/conversations/${conversationId}/messages`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    },
  );
  if (!res.ok) throw new Error("Could not send message");
  return res.json();
}

export async function getConversations(): Promise<ConversationSummary[]> {
  const res = await fetch(`${API_URL}/conversations`);
  if (!res.ok) throw new Error("Could not load conversations");
  return res.json();
}

export async function getMessages(conversationId: number): Promise<Message[]> {
  const res = await fetch(
    `${API_URL}/conversations/${conversationId}/messages`,
  );
  if (!res.ok) throw new Error("Could not load messages");
  const rows: { role: "user" | "assistant"; content: string }[] =
    await res.json();
  return rows.map((r) => ({ role: r.role, content: r.content }));
}
