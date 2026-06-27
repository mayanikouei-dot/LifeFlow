import { callOllama } from "./ollama.js";
import { buildPlannerPrompt } from "./prompts.js";

export async function createPlan({ message, memories = [] }) {
  const prompt = buildPlannerPrompt({
    message,
    memories,
  });

  const plan = await callOllama(prompt, {
    temperature: 0.25,
    top_p: 0.8,
    repeat_penalty: 1.1,
    num_predict: 220,
  });

  return (
    plan ||
    `Intent: Answer the user's message.
Emotion: Neutral.
Relevant memories: Use only if helpful.
Things to avoid: Do not sound robotic.
Response strategy: Be clear, natural, and helpful.`
  );
}