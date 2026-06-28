function normalizeMemory(memory) {
  return {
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

export function retrieveMemories({ memory, plan }) {
  const cleanMemory = normalizeMemory(memory);

  if (!plan?.useMemory) return [];

  const categories = Array.isArray(plan.categories) ? plan.categories : [];
  const results = [];

  if (categories.includes("profile")) {
    if (cleanMemory.profile.name) results.push(`Name: ${cleanMemory.profile.name}`);
    if (cleanMemory.profile.birthday)
      results.push(`Birthday: ${cleanMemory.profile.birthday}`);
    if (cleanMemory.profile.location)
      results.push(`Location: ${cleanMemory.profile.location}`);
  }

  if (categories.includes("preferences")) {
    results.push(
      ...cleanMemory.preferences.map((item) => `Preference: ${item}`)
    );
  }

  if (categories.includes("goals")) {
    results.push(...cleanMemory.goals.map((item) => `Goal: ${item}`));
  }

  if (categories.includes("projects")) {
    results.push(...cleanMemory.projects.map((item) => `Project: ${item}`));
  }

  if (categories.includes("recentEvents")) {
    results.push(
      ...cleanMemory.recentEvents.map((item) => `Recent event: ${item}`)
    );
  }

  results.push(...cleanMemory.facts.map((item) => `Fact: ${item}`));

  return [...new Set(results)].slice(0, 10);
}