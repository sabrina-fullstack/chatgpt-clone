import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import {
  createConversation,
  getConversations,
  getMessages,
  sendMessage,
} from "../api";
import type { ConversationSummary, Message } from "../api";

const SUGGESTIONS = [
  { label: "✨ Summarize a topic", prompt: "Summarize this topic for me: " },
  { label: "💻 Debug React code", prompt: "Help me debug this React code: " },
  { label: "📝 Plan a project", prompt: "Help me plan this project: " },
];

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function refreshConversations() {
    try {
      setConversations(await getConversations());
    } catch {
      // the sidebar is optional: ignore errors
    }
  }

  useEffect(() => {
    getConversations()
      .then(setConversations)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const reset = () => {
      setMessages([]);
      setInput("");
      setConversationId(null);
      setError("");
    };
    window.addEventListener("new-chat", reset);
    return () => window.removeEventListener("new-chat", reset);
  }, []);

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
      let isNew = false;
      if (id === null) {
        id = await createConversation();
        setConversationId(id);
        isNew = true;
      }
      const reply = await sendMessage(id, content);
      setMessages((prev) => [...prev, reply]);
      if (isNew) refreshConversations();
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
    inputRef.current?.focus();
  }

  async function openConversation(id: number) {
    if (loading || id === conversationId) return;
    setError("");
    try {
      const history = await getMessages(id);
      setMessages(history);
      setConversationId(id);
    } catch {
      setError("Could not open this conversation.");
    }
  }

  function applySuggestion(prompt: string) {
    setInput(prompt);
    inputRef.current?.focus();
  }

  const started = messages.length > 0;

  return (
    <div className="home">
      <aside className="sidebar">
        <h2 className="sidebar-title">Recent Chats</h2>
        <ul className="chat-list">
          {conversations.length === 0 && (
            <li className="sidebar-empty">No conversations yet</li>
          )}
          {conversations.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className={
                  c.id === conversationId ? "chat-item active" : "chat-item"
                }
                onClick={() => openConversation(c.id)}
              >
                <svg
                  className="chat-item-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                </svg>
                <span className="chat-item-text">
                  <span className="chat-item-title">
                    {c.title ?? "New conversation"}
                  </span>
                  <span className="chat-item-date">
                    {formatDate(c.created_at)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="sidebar-new">
          <button
            type="button"
            className="sidebar-new-btn"
            onClick={handleNewChat}
          >
            + New Chat
          </button>
        </div>
      </aside>

      <main className={started ? "chat chat-started" : "chat"}>
        {!started && (
          <>
            <h1 className="chat-title">
              What's on the <span className="accent">agenda today?</span>
            </h1>
            <p className="chat-subtitle">
              Your continuous AI assistant powered by Google Gemini
            </p>
            <div className="quick-prompts">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className="prompt-tag"
                  onClick={() => applySuggestion(s.prompt)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </>
        )}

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
          <span className="input-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
            </svg>
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything"
            disabled={loading}
          />
          <button
            className="send-btn"
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>

        {!started && <p className="chat-note">Saved to MySQL · Gemini API</p>}
      </main>
    </div>
  );
}
