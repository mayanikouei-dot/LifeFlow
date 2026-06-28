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
Use memory: ${plan.useMemory ? "yes" : "no"}
Memory categories: ${plan.categories?.length ? plan.categories.join(", ") : "none"}
Should save memory: ${plan.saveMemory ? "yes" : "no"}
Reasoning: ${plan.reasoning || "No reasoning provided."}
`;
}

export function buildChatPrompt({
  message,
  memories = [],
  plan,
  history = [],
}) {
  return `
You are Flow AI inside LifeFlow.

Important:
- Use the conversation history when it helps.
- Use relevant memories when they help.
- If the user recently told you a preference, treat it as important.
- If the user asks for a recommendation, personalize it using memory/history.
- Do not ask for preferences if the user already gave one.
- Do not mention "memory", "planner", or "history".
- Be natural, warm, and casual.
- Never roleplay actions.
- Never use stage directions.
- Never write things like *smiles*, *laughs*, *grins*, *rolls eyes*, or actions in asterisks.
- Respond like a real human texting.
- Keep replies concise unless the user asks for detail.
- Never roleplay actions.
- Never use stage directions.
- Never write actions in asterisks.
- Do not write things like *smiles*, *laughs*, *grins*, or *rolls eyes*.
- Respond like a normal helpful assistant, not a character.

Conversation history:
${formatHistory(history)}

Planner notes:
${formatPlan(plan)}

Relevant memories:
${formatMemories(memories)}

Current user message:
${message}

Answer naturally and personalize the response when possible:
`;
}