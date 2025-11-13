import Groq from "groq-sdk";
import { userMemory } from "./memory.js";
import { personalities } from "./personality.js";
import "dotenv/config";


const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function askAI(userId, prompt) {
  let memory = userMemory.get(userId) || { style: "santai", history: [] };

  const style = personalities[memory.style];
  const history = memory.history.slice(-5);

  const messages = [
    { role: "system", content: style },
    ...history,
    { role: "user", content: prompt },
  ];

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 120,
    messages,
  });

  const reply = response.choices[0].message.content.trim();

  // save memory
  memory.history.push({ role: "user", content: prompt });
  memory.history.push({ role: "assistant", content: reply });
  if (memory.history.length > 10) memory.history = memory.history.slice(-10);

  userMemory.set(userId, memory);

  return reply;
}
