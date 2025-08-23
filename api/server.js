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

import express from "express";
import dotenv from "dotenv";
import { OpenAI } from "openai";
import cors from "cors";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// OpenAI client with Gemini endpoint
const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    const response = await client.chat.completions.create({
      model: "gemini-1.5-flash",
      messages,
    });

    res.json({ reply: response.choices[0].message.content });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// ✅ Dual mode: local (app.listen) vs Vercel (export handler)
if (process.env.VERCEL) {
  // Vercel: export the app as default
  export default app;
} else {
  // Local: run app.listen
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running locally on http://localhost:${PORT}`);
  });
}
