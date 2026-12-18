import "dotenv/config";
import express from "express";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT || 3000);
const here = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(here, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "myai-assistant" });
});

app.post("/api/chat", async (req, res) => {
  const { message, history = [] } = req.body ?? {};

  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Please enter a message." });
  }
  if (message.length > 4000) {
    return res.status(400).json({ error: "Message is too long (4,000 characters maximum)." });
  }
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: "The server is not configured yet. Add OPENAI_API_KEY to your .env file."
    });
  }

  const safeHistory = Array.isArray(history)
    ? history
        .filter((item) =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
        )
        .slice(-10)
        .map(({ role, content }) => ({ role, content: content.slice(0, 4000) }))
    : [];

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      messages: [
        { role: "system", content: "You are MyAI, a helpful, clear, and friendly assistant. Answer in the language used by the user." },
        ...safeHistory,
        { role: "user", content: message.trim() }
      ],
      temperature: 0.7
    });

    res.json({
      reply: completion.choices[0]?.message?.content || "I couldn't generate a response."
    });
  } catch (error) {
    console.error("OpenAI request failed:", error?.message || error);
    res.status(502).json({
      error: "The AI service could not complete the request. Check the server logs and API configuration."
    });
  }
});

app.listen(port, () => {
  console.log(`MyAI Assistant is running at http://localhost:${port}`);
});