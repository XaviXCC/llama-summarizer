// This js file was created for test locally

import OpenAI from "openai";
import readline from "readline-sync";

const userInput = readline.question("Paste your article:\n");


// connect local Ollama
const client = new OpenAI({
  baseURL: "http://localhost:11434/v1",
  apiKey: "ollama" 
});

async function summarizeText(text) {
  try {
    const response = await client.chat.completions.create({
      model: "llama3",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that summarizes articles clearly."
        },
        {
          role: "user",
          content: `Summarize this article in a short paragraph:\n\n${text}`
        }
      ]
    });

    console.log("\n===== SUMMARY =====\n");
    console.log(response.choices[0].message.content);

  } catch (error) {
    console.error("Error:", error);
  }
}

// test
// const article = `
// Artificial intelligence is transforming industries, but it also consumes significant energy...
// `;

summarizeText(userInput);