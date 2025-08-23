import dotenv from "dotenv";
import express from "express";
import { OpenAI } from "openai";
import cors from "cors";
import { fileURLToPath } from "url";
import path from "path";

// dotenv.config();

// Get root dir here (two levels up from /api/server.js)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

console.log(
  "✅ OPENAI_API_KEY:",
  process.env.OPENAI_API_KEY ? "Loaded" : "Missing"
);

const app = express();
app.use(cors());
app.use(express.json());

// OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // set in vercel set up as well
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

// Debug log if missing
if (!process.env.OPENAI_API_KEY) {
  console.error("❌ OPENAI_API_KEY is missing!");
}
console.log("🔑 OPENAI_API_KEY present?", !!process.env.OPENAI_API_KEY);

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    const response = await client.chat.completions.create({
      model: "gemini-1.5-flash",
      messages,
    });

    res.json({ reply: response.choices[0].message.content });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/", (req, res) => {
  res.send("🚀 Backend is running!");
});

// Export for Vercel
export default app;

// for locally running
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () =>
    console.log(`🚀 Server running locally at http://localhost:${PORT}`)
  );
}
