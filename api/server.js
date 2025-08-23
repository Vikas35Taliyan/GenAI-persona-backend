// import express from "express";
// import dotenv from "dotenv";
// import { OpenAI } from "openai";
// import cors from "cors";

// dotenv.config();
// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// const client = new OpenAI({
//   apiKey: process.env.GEMINI_API_KEY,
//   baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
// });

// app.post("/api/chat", async (req, res) => {
//   try {
//     const { messages } = req.body;

//     const response = await client.chat.completions.create({
//       model: "gemini-1.5-flash",
//       messages: messages,
//     });

//     res.json({ reply: response.choices[0].message.content });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Something went wrong" });
//   }
// });

// app.listen(PORT, () =>
//   console.log(`🚀 Backend running on http://localhost:${PORT}`)
// );

import dotenv from "dotenv";
import express from "express";
import { OpenAI } from "openai";
import cors from "cors";
import { fileURLToPath } from "url";
import path from "path";

// Load local .env (won’t do anything on Vercel, but useful locally)
dotenv.config();

// Get root dir (two levels up from /api/server.js)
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
  apiKey: process.env.OPENAI_API_KEY, // ✅ must be set in Vercel project settings
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

// Debug log if missing
if (!process.env.OPENAI_API_KEY) {
  console.error("❌ OPENAI_API_KEY is missing!");
}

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

// Export for Vercel
export default app;

// Run locally
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () =>
    console.log(`🚀 Server running locally at http://localhost:${PORT}`)
  );
}
