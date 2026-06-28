export function normalizeMemory(memory = {}) {
  return {
    profile: memory.profile || {
      name: "",
      birthday: "",
      location: "",
    },
    preferences: Array.isArray(memory.preferences) ? memory.preferences : [],
    goals: Array.isArray(memory.goals) ? memory.goals : [],
    projects: Array.isArray(memory.projects) ? memory.projects : [],
    recentEvents: Array.isArray(memory.recentEvents)
      ? memory.recentEvents
      : [],
    facts: Array.isArray(memory.facts) ? memory.facts : [],
  };
}

export function addReflectionToMemory(memory, reflection) {
  const updated = normalizeMemory(memory);

  if (!reflection?.shouldRemember || !reflection?.memory) {
    return updated;
  }

  const category = reflection.category || "facts";
  const text = reflection.memory.trim();

  if (!text) return updated;

  if (category === "profile") {
    updated.facts = [text, ...updated.facts];
    return updated;
  }

  if (!Array.isArray(updated[category])) {
    updated.facts = [text, ...updated.facts];
    return updated;
  }

  const alreadyExists = updated[category].some(
    (item) => item.toLowerCase() === text.toLowerCase()
  );

  if (!alreadyExists) {
    updated[category] = [text, ...updated[category]].slice(0, 25);
  }

  return updated;
}