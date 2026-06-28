function getText(item) {
  if (typeof item === "string") return item;
  return item?.text || "";
}

function normalizeMemory(memory = {}) {
  return {
    preferences: Array.isArray(memory.preferences) ? memory.preferences : [],
    goals: Array.isArray(memory.goals) ? memory.goals : [],
    projects: Array.isArray(memory.projects) ? memory.projects : [],
    recentEvents: Array.isArray(memory.recentEvents) ? memory.recentEvents : [],
    facts: Array.isArray(memory.facts) ? memory.facts : [],
  };
}

function allMemoryText(memory, history = []) {
  const clean = normalizeMemory(memory);

  return [
    ...clean.preferences,
    ...clean.goals,
    ...clean.projects,
    ...clean.recentEvents,
    ...clean.facts,
    ...history.map((msg) => msg.text),
  ]
    .map(getText)
    .filter(Boolean);
}

export function resolveMemoryAnswer({ message, memory, history = [] }) {
  const text = message
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const memories = allMemoryText(memory, history);

  const isPositionQuestion =
    text.includes("position") ||
    text.includes("what do i play") ||
    text.includes("what role do i play");

  if (isPositionQuestion) {
    const match = memories.find((memoryText) => {
      const lower = memoryText.toLowerCase();

      return (
        lower.includes("outside hitter") ||
        lower.includes("setter") ||
        lower.includes("libero") ||
        lower.includes("middle blocker") ||
        lower.includes("opposite") ||
        lower.includes("volleyball")
      );
    });

    if (match) {
      return {
        found: true,
        answer: "You play outside hitter in volleyball. 🏐",
      };
    }

    return {
      found: true,
      answer: "I don't know yet.",
    };
  }

  return {
    found: false,
    answer: "",
  };
}