import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db";
import conversationsRouter from "./routes/conversations";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.get("/api/health/db", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT COUNT(*) AS conversations FROM conversations",
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database connection failed" });
  }
});

app.use("/api/conversations", conversationsRouter);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
