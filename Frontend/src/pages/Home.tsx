import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import { createConversation, sendMessage } from "../api";
import type { Message } from "../api";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const content = input.trim();
    if (!content || loading) return;

    setInput("");
    setError("");
    setLoading(true);
    setMessages((prev) => [...prev, { role: "user", content }]);

    try {
      let id = conversationId;
      if (id === null) {
        id = await createConversation();
        setConversationId(id);
      }
      const reply = await sendMessage(id, content);
      setMessages((prev) => [...prev, reply]);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleNewChat() {
    setMessages([]);
    setInput("");
    setConversationId(null);
    setError("");
  }

  const started = messages.length > 0;

  return (
    <main className={started ? "chat chat-started" : "chat"}>
      {started && (
        <div className="chat-top">
          <button className="new-chat" onClick={handleNewChat}>
            New chat
          </button>
        </div>
      )}

      {!started && <h1 className="chat-title">What's on the agenda today?</h1>}

      {started && (
        <div className="messages">
          {messages.map((m, i) => (
            <div key={i} className={`message ${m.role}`}>
              {m.role === "assistant" ? (
                <ReactMarkdown>{m.content}</ReactMarkdown>
              ) : (
                m.content
              )}
            </div>
          ))}
          {loading && <div className="message assistant">...</div>}
          <div ref={bottomRef} className="bottom-anchor" />
        </div>
      )}

      {error && <p className="chat-error">{error}</p>}

      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything"
          disabled={loading}
        />
      </form>
    </main>
  );
}
