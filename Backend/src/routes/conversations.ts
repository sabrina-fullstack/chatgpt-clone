import { Router } from "express";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../db";
import { generateReply, type ChatMessage } from "../ai";
const router = Router();

router.post("/", async (_req, res) => {
  try {
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO conversations () VALUES ()",
    );
    res.status(201).json({ id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not create conversation" });
  }
});

router.get("/", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.id, c.created_at,
        (SELECT LEFT(m.content, 60) FROM messages m
          WHERE m.conversation_id = c.id AND m.role = 'user'
          ORDER BY m.id LIMIT 1) AS title
       FROM conversations c
       WHERE EXISTS (SELECT 1 FROM messages m WHERE m.conversation_id = c.id)
       ORDER BY c.id DESC
       LIMIT 20`,
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load conversations" });
  }
});

router.get("/:id/messages", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query(
      "SELECT id, role, content, created_at FROM messages WHERE conversation_id = ? ORDER BY id",
      [id],
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load messages" });
  }
});

router.post("/:id/messages", async (req, res) => {
  const id = Number(req.params.id);
  const content =
    typeof req.body?.content === "string" ? req.body.content.trim() : "";

  if (!Number.isInteger(id) || !content) {
    res.status(400).json({ error: "content is required" });
    return;
  }

  try {
    const [conv] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM conversations WHERE id = ?",
      [id],
    );
    if (conv.length === 0) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }

    await pool.query(
      "INSERT INTO messages (conversation_id, role, content) VALUES (?, 'user', ?)",
      [id, content],
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT role, content FROM messages WHERE conversation_id = ? ORDER BY id",
      [id],
    );

    const reply = await generateReply(rows as ChatMessage[]);

    await pool.query(
      "INSERT INTO messages (conversation_id, role, content) VALUES (?, 'assistant', ?)",
      [id, reply],
    );

    res.status(201).json({ role: "assistant", content: reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not get a reply" });
  }
});

export default router;
