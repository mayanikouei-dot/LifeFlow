import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

const LOCAL_KEY = "lifeflow_memory";

export const EMPTY_MEMORY = {
  profile: {
    name: "",
    birthday: "",
    location: "",
  },
  preferences: [],
  goals: [],
  projects: [],
  recentEvents: [],
  facts: [],
};

function normalizeText(text) {
  return text.trim().replace(/\s+/g, " ");
}

function removeDuplicates(items) {
  const seen = new Set();

  return items.filter((item) => {
    const key = item.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function normalizeMemory(memory) {
  if (!memory) return EMPTY_MEMORY;

  // Converts old memory format: { memories: [] }
  if (Array.isArray(memory.memories)) {
    return {
      ...EMPTY_MEMORY,
      facts: memory.memories,
    };
  }

  return {
    profile: {
      name: memory.profile?.name || "",
      birthday: memory.profile?.birthday || "",
      location: memory.profile?.location || "",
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

export async function getUserMemory(userId) {
  let localMemory = EMPTY_MEMORY;

  try {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (saved) localMemory = normalizeMemory(JSON.parse(saved));
  } catch {
    localMemory = EMPTY_MEMORY;
  }

  if (!userId) return localMemory;

  try {
    const ref = doc(db, "users", userId, "data", "memory");
    const snap = await getDoc(ref);

    if (snap.exists()) {
      const firebaseMemory = normalizeMemory(snap.data());
      localStorage.setItem(LOCAL_KEY, JSON.stringify(firebaseMemory));
      return firebaseMemory;
    }

    return localMemory;
  } catch (error) {
    console.error("Memory load error:", error);
    return localMemory;
  }
}

export async function saveUserMemory(userId, memory) {
  const cleanMemory = normalizeMemory(memory);

  localStorage.setItem(LOCAL_KEY, JSON.stringify(cleanMemory));

  if (!userId) return;

  try {
    const ref = doc(db, "users", userId, "data", "memory");
    await setDoc(ref, cleanMemory, { merge: true });
  } catch (error) {
    console.error("Memory save error:", error);
  }
}

export function detectMemoryType(text) {
  const lower = text.toLowerCase();

  if (lower.includes("my name is")) return "profileName";
  if (lower.includes("my birthday is")) return "profileBirthday";
  if (lower.includes("i live in") || lower.includes("i am from")) {
    return "profileLocation";
  }

  if (
    lower.includes("i like") ||
    lower.includes("i love") ||
    lower.includes("i prefer") ||
    lower.includes("favorite")
  ) {
    return "preferences";
  }

  if (
    lower.includes("my goal is") ||
    lower.includes("i want to") ||
    lower.includes("i'm trying to") ||
    lower.includes("i am trying to")
  ) {
    return "goals";
  }

  if (
    lower.includes("i am working on") ||
    lower.includes("i'm working on") ||
    lower.includes("my project") ||
    lower.includes("i am building") ||
    lower.includes("i'm building")
  ) {
    return "projects";
  }

  if (
    lower.includes("tomorrow") ||
    lower.includes("today") ||
    lower.includes("this week") ||
    lower.includes("soon")
  ) {
    return "recentEvents";
  }

  return "facts";
}

export function shouldRemember(text) {
  const lower = text.toLowerCase();

  return (
    lower.includes("remember that") ||
    lower.includes("my name is") ||
    lower.includes("my birthday is") ||
    lower.includes("i live in") ||
    lower.includes("i am from") ||
    lower.includes("i like") ||
    lower.includes("i love") ||
    lower.includes("i prefer") ||
    lower.includes("favorite") ||
    lower.includes("my goal is") ||
    lower.includes("i want to") ||
    lower.includes("i'm trying to") ||
    lower.includes("i am trying to") ||
    lower.includes("i am working on") ||
    lower.includes("i'm working on") ||
    lower.includes("my project") ||
    lower.includes("i am building") ||
    lower.includes("i'm building") ||
    lower.includes("from now on")
  );
}

export function cleanMemoryFact(text) {
  return normalizeText(
    text
      .replace(/remember that/gi, "")
      .replace(/i want you to remember/gi, "")
      .replace(/from now on/gi, "")
  );
}

export function addMemoryFact(memory, text) {
  const cleanMemory = normalizeMemory(memory);
  const fact = cleanMemoryFact(text);

  if (!fact) return cleanMemory;

  const type = detectMemoryType(fact);
  const updated = structuredClone(cleanMemory);

  if (type === "profileName") {
    updated.profile.name = fact.replace(/my name is/gi, "").trim();
    return updated;
  }

  if (type === "profileBirthday") {
    updated.profile.birthday = fact.replace(/my birthday is/gi, "").trim();
    return updated;
  }

  if (type === "profileLocation") {
    updated.profile.location = fact
      .replace(/i live in/gi, "")
      .replace(/i am from/gi, "")
      .trim();
    return updated;
  }

  updated[type] = removeDuplicates([fact, ...(updated[type] || [])]).slice(
    0,
    25
  );

  return updated;
}

export function getRelevantMemories(memory, message) {
  const cleanMemory = normalizeMemory(memory);
  const lower = message.toLowerCase();

  const results = [];

  if (cleanMemory.profile.name) {
    results.push(`Name: ${cleanMemory.profile.name}`);
  }

  if (lower.includes("birthday") && cleanMemory.profile.birthday) {
    results.push(`Birthday: ${cleanMemory.profile.birthday}`);
  }

  if (
    (lower.includes("where") ||
      lower.includes("near") ||
      lower.includes("local")) &&
    cleanMemory.profile.location
  ) {
    results.push(`Location: ${cleanMemory.profile.location}`);
  }

  if (
    lower.includes("eat") ||
    lower.includes("food") ||
    lower.includes("restaurant") ||
    lower.includes("favorite") ||
    lower.includes("like")
  ) {
    results.push(
      ...cleanMemory.preferences.map((item) => `Preference: ${item}`)
    );
  }

  if (
    lower.includes("goal") ||
    lower.includes("practice") ||
    lower.includes("improve") ||
    lower.includes("trying")
  ) {
    results.push(...cleanMemory.goals.map((item) => `Goal: ${item}`));
  }

  if (
    lower.includes("project") ||
    lower.includes("build") ||
    lower.includes("app") ||
    lower.includes("code")
  ) {
    results.push(...cleanMemory.projects.map((item) => `Project: ${item}`));
  }

  if (
    lower.includes("today") ||
    lower.includes("tomorrow") ||
    lower.includes("soon") ||
    lower.includes("this week")
  ) {
    results.push(
      ...cleanMemory.recentEvents.map((item) => `Recent event: ${item}`)
    );
  }

  results.push(...cleanMemory.facts.map((item) => `Fact: ${item}`));

  return removeDuplicates(results).slice(0, 10);
}