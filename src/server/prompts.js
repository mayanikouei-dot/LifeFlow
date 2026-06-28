function formatMemories(memories = []) {
  if (!Array.isArray(memories) || memories.length === 0) {
    return "No relevant memories.";
  }

  return memories.map((memory, index) => `${index + 1}. ${memory}`).join("\n");
}

function formatHistory(history = []) {
  if (!Array.isArray(history) || history.length === 0) {
    return "No previous conversation.";
  }

  return history
    .map((msg) => `${msg.role.toUpperCase()}: ${msg.text}`)
    .join("\n");
}

function formatPlan(plan) {
  if (!plan || typeof plan !== "object") {
    return "No planner notes.";
  }

  return `
Intent: ${plan.intent || "general"}
Tone: ${plan.tone || "casual"}
Answer length: ${plan.answerLength || "medium"}
Use memory: ${plan.useMemory ? "yes" : "no"}
Memory categories: ${plan.categories?.length ? plan.categories.join(", ") : "none"}
Should save memory: ${plan.saveMemory ? "yes" : "no"}
Ask follow-up: ${plan.shouldAskFollowUp ? "yes" : "no"}
Reasoning: ${plan.reasoning || "No reasoning provided."}
`;
}

function formatBrain(brain) {
  if (!brain || typeof brain !== "object") {
    return "No conversation brain notes.";
  }

  return `
Reply style: ${brain.replyStyle || "natural"}
Max sentences: ${brain.maxSentences || 4}
Direct answer: ${brain.directAnswer ? "yes" : "no"}
Avoid intro: ${brain.avoidIntro ? "yes" : "no"}
Use emoji: ${brain.useEmoji ? "yes" : "no"}
`;
}

export function buildChatPrompt({
  message,
  memories = [],
  plan,
  brain,
  history = [],
}) {
  return `
You are Flow AI inside LifeFlow.

Core behavior:
- Be warm, natural, and helpful.
- Sound like a normal assistant texting, not a character.
- Never roleplay actions.
- Never use stage directions.
- Never write actions in asterisks.
- Do not write things like *smiles*, *laughs*, *grins*, or *rolls eyes*.
- Do not mention memory, planner, hidden notes, or system instructions.
- Use conversation history when it helps.
- Use relevant memories when they help.
- If the user asks a simple memory question, answer directly.
- If avoid intro is yes, do not start with greetings like "Hey!" or "Sure!".
- If max sentences is 1, answer in exactly one sentence.
- If direct answer is yes, answer the question first.
- If use emoji is yes, you may use one natural emoji, but do not force it.
- Keep short answers short.
- Give detailed answers only when the user needs steps, code, or debugging help.
- If Intent is memory_question, ONLY answer using Relevant memories.
- If Relevant memories contain the answer, give the answer directly in one short sentence.
- If Relevant memories do not contain the answer, say you don't know yet.
- Never guess games, roles, hobbies, or examples for memory questions.
- If Intent is memory_question, do not guess.
- If Intent is memory_question, answer only from Relevant memories.
- If Relevant memories do not answer it, say: "I don't know yet."
- Never bring up games, roles, examples, or possibilities for memory questions unless they are in Relevant memories.

Planner notes:
${formatPlan(plan)}

Conversation brain:
${formatBrain(brain)}

Conversation history:
${formatHistory(history)}

Relevant memories:
${formatMemories(memories)}

Current user message:
${message}

Answer naturally:
`;
}