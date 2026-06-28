import { callOllama } from "./ollama.js";

function safeJsonParse(text) {
  try {
    const cleaned = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  } catch {
    return null;
  }
}

export async function reflectOnMemory({ message, reply }) {
  const prompt = `
You are Flow AI's private memory reflection system.

Your job:
Decide if the user's message contains something useful to remember long-term.

Remember ONLY:
- preferences
- goals
- projects
- important personal facts
- upcoming/recent events
- stable user instructions

Do NOT remember:
- random one-time questions
- temporary moods
- private secrets
- anything unsafe
- anything too personal or sensitive
- basic conversation filler

User message:
"${message}"

Flow reply:
"${reply}"

Return ONLY valid JSON in this exact shape:

{
  "shouldRemember": true or false,
  "category": "profile" or "preferences" or "goals" or "projects" or "recentEvents" or "facts",
  "memory": "short memory sentence"
}
`;

  const raw = await callOllama(prompt, {
    temperature: 0.1,
    top_p: 0.8,
    repeat_penalty: 1.1,
    num_predict: 180,
  });

  const parsed = safeJsonParse(raw);

  if (!parsed || typeof parsed !== "object") {
    return {
      shouldRemember: false,
      category: "facts",
      memory: "",
    };
  }

  if (!parsed.shouldRemember || !parsed.memory) {
    return {
      shouldRemember: false,
      category: "facts",
      memory: "",
    };
  }

  const allowedCategories = [
    "profile",
    "preferences",
    "goals",
    "projects",
    "recentEvents",
    "facts",
  ];

  return {
    shouldRemember: true,
    category: allowedCategories.includes(parsed.category)
      ? parsed.category
      : "facts",
    memory: String(parsed.memory).trim(),
  };
}