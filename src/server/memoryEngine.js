function memoryText(item) {
  if (typeof item === "string") return item;
  return item?.text || "";
}

function normalizeMemory(memory) {
  return {
    version: memory?.version || 1,
    profile: memory?.profile || {},
    preferences: Array.isArray(memory?.preferences) ? memory.preferences : [],
    goals: Array.isArray(memory?.goals) ? memory.goals : [],
    projects: Array.isArray(memory?.projects) ? memory.projects : [],
    recentEvents: Array.isArray(memory?.recentEvents)
      ? memory.recentEvents
      : [],
    facts: Array.isArray(memory?.facts) ? memory.facts : [],
  };
}

function sortByImportance(items = []) {
  return [...items].sort((a, b) => {
    const importanceA = typeof a?.importance === "number" ? a.importance : 0.5;
    const importanceB = typeof b?.importance === "number" ? b.importance : 0.5;

    return importanceB - importanceA;
  });
}

export function retrieveMemories({ memory, plan }) {
  const cleanMemory = normalizeMemory(memory);

  if (!plan?.useMemory) return [];

  const results = [];

  const addMemoryList = (label, items = []) => {
    sortByImportance(items).forEach((item) => {
      const text = memoryText(item);
      if (text) results.push(`${label}: ${text}`);
    });
  };

  const addAllMemories = () => {
    if (cleanMemory.profile.name) results.push(`Name: ${cleanMemory.profile.name}`);
    if (cleanMemory.profile.birthday) results.push(`Birthday: ${cleanMemory.profile.birthday}`);
    if (cleanMemory.profile.location) results.push(`Location: ${cleanMemory.profile.location}`);

    addMemoryList("Preference", cleanMemory.preferences);
    addMemoryList("Goal", cleanMemory.goals);
    addMemoryList("Project", cleanMemory.projects);
    addMemoryList("Recent event", cleanMemory.recentEvents);
    addMemoryList("Fact", cleanMemory.facts);
  };

  if (plan.intent === "memory_question") {
    addAllMemories();
    return [...new Set(results)].slice(0, 20);
  }

  const categories = Array.isArray(plan.categories) ? plan.categories : [];

  if (categories.includes("profile")) {
    if (cleanMemory.profile.name) results.push(`Name: ${cleanMemory.profile.name}`);
    if (cleanMemory.profile.birthday) results.push(`Birthday: ${cleanMemory.profile.birthday}`);
    if (cleanMemory.profile.location) results.push(`Location: ${cleanMemory.profile.location}`);
  }

  if (categories.includes("preferences")) {
    addMemoryList("Preference", cleanMemory.preferences);
  }

  if (categories.includes("goals")) {
    addMemoryList("Goal", cleanMemory.goals);
  }

  if (categories.includes("projects")) {
    addMemoryList("Project", cleanMemory.projects);
  }

  if (categories.includes("recentEvents")) {
    addMemoryList("Recent event", cleanMemory.recentEvents);
  }

  if (categories.includes("facts")) {
    addMemoryList("Fact", cleanMemory.facts);
  }

  return [...new Set(results)].slice(0, 12);
}