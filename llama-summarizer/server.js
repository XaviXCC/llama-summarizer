import express from "express";
import cors from "cors";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

// let index.html autoload
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

// Ollama
const client = new OpenAI({
  baseURL: "http://localhost:11434/v1",
  apiKey: "ollama"
});

app.post("/summarize", async (req, res) => {
  const text = req.body.text;

  const response = await client.chat.completions.create({
    model: "llama3",
    messages: [
      { role: "user", content: `Summarize:\n${text}` }
    ]
  });

  res.json({ summary: response.choices[0].message.content });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});