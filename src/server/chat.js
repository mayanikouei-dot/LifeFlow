import { callOllama } from "./ollama.js";
import { createPlan } from "./planner.js";
import { buildChatPrompt } from "./prompts.js";

export async function generateChatReply({
  message,
  memories = [],
  history = [],
}) {
  const safeMemories = Array.isArray(memories) ? memories : [];
  const safeHistory = Array.isArray(history) ? history.slice(-8) : [];

  const plan = await createPlan({
    message,
    memories: safeMemories,
  });

  const prompt = buildChatPrompt({
    message,
    memories: safeMemories,
    history: safeHistory,
    plan,
  });

  const reply = await callOllama(prompt, {
    temperature: 0.85,
    top_p: 0.9,
    repeat_penalty: 1.12,
    num_predict: 420,
  });

  return (
    reply ||
    "My brain glitched for a second. Can you say that one more time?"
  );
}