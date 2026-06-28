import { callOllama } from "./ollama.js";
import { createPlan } from "./planner.js";
import { buildChatPrompt } from "./prompts.js";
import { retrieveMemories } from "./memoryEngine.js";
import { reflectOnMemory } from "./reflection.js";

export async function generateChatReply({
  message,
  memory = {},
  history = [],
}) {
  const safeHistory = Array.isArray(history) ? history.slice(-8) : [];

  const plan = await createPlan({
    message,
  });

  const relevantMemories = retrieveMemories({
    memory,
    plan,
  });

  const prompt = buildChatPrompt({
    message,
    memories: relevantMemories,
    history: safeHistory,
    plan,
  });

  const reply =
    (await callOllama(prompt, {
      temperature: 0.85,
      top_p: 0.9,
      repeat_penalty: 1.12,
      num_predict: 420,
    })) || "My brain glitched for a second. Can you say that one more time?";

  const reflection = await reflectOnMemory({
    message,
    reply,
  });

  return {
    reply,
    reflection,
  };
}