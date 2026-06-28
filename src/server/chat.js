import { callOllama } from "./ollama.js";
import { createPlan } from "./planner.js";
import { buildChatPrompt } from "./prompts.js";
import { retrieveMemories } from "./memoryEngine.js";
import { reflectOnMemory } from "./reflection.js";
import { buildConversationBrain } from "./conversationBrain.js";
import { resolveMemoryAnswer } from "./memoryResolver.js";

export async function generateChatReply({ message, memory = {}, history = [] }) {
  const safeHistory = Array.isArray(history) ? history.slice(-8) : [];

  const directMemoryAnswer = resolveMemoryAnswer({
    message,
    memory,
    history: safeHistory,
  });

  console.log("DIRECT MEMORY ANSWER:", directMemoryAnswer);

  if (directMemoryAnswer.found) {
    return {
      reply: directMemoryAnswer.answer,
      reflection: {
        shouldRemember: false,
        category: "facts",
        memory: "",
      },
    };
  }

  const plan = await createPlan({ message });

  const brain = buildConversationBrain({
    message,
    plan,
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
    brain,
  });

  const reply =
    (await callOllama(prompt, {
      temperature: 0.82,
      top_p: 0.9,
      repeat_penalty: 1.18,
      num_predict: 300,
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