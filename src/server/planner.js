export async function createPlan({ message, memories = [] }) {
  const text = message.toLowerCase();

  const plan = {
    useMemory: false,
    categories: [],
    saveMemory: false,
    reasoning: "",
  };

  // -------------------------
  // Memory Retrieval
  // -------------------------

  if (
    text.includes("favorite") ||
    text.includes("like") ||
    text.includes("eat") ||
    text.includes("food") ||
    text.includes("restaurant")
  ) {
    plan.useMemory = true;
    plan.categories.push("preferences");
    plan.reasoning = "User is asking about preferences.";
  }

  if (
    text.includes("goal") ||
    text.includes("practice") ||
    text.includes("improve") ||
    text.includes("trying")
  ) {
    plan.useMemory = true;
    plan.categories.push("goals");
    plan.reasoning = "User is asking about goals.";
  }

  if (
    text.includes("project") ||
    text.includes("build") ||
    text.includes("code") ||
    text.includes("app")
  ) {
    plan.useMemory = true;
    plan.categories.push("projects");
    plan.reasoning = "User is asking about projects.";
  }

  if (
    text.includes("today") ||
    text.includes("tomorrow") ||
    text.includes("this week") ||
    text.includes("soon")
  ) {
    plan.useMemory = true;
    plan.categories.push("recentEvents");
    plan.reasoning = "User is asking about recent events.";
  }

  if (
    text.includes("where") ||
    text.includes("live") ||
    text.includes("location")
  ) {
    plan.useMemory = true;
    plan.categories.push("profile");
    plan.reasoning = "User is asking about profile information.";
  }

  // -------------------------
  // Should we save memory?
  // -------------------------

  if (
    text.includes("remember") ||
    text.includes("my name is") ||
    text.includes("i like") ||
    text.includes("i love") ||
    text.includes("i prefer") ||
    text.includes("my goal") ||
    text.includes("i'm trying") ||
    text.includes("i am trying") ||
    text.includes("i'm building") ||
    text.includes("i am building")
  ) {
    plan.saveMemory = true;
  }

  // Remove duplicate categories
  plan.categories = [...new Set(plan.categories)];

  return plan;
}