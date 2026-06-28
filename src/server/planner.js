export async function createPlan({ message }) {
  const text = message.toLowerCase();

  const cleanText = text
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const plan = {
    intent: "general",
    tone: "casual",
    answerLength: "medium",
    useMemory: false,
    categories: [],
    saveMemory: false,
    shouldAskFollowUp: false,
    reasoning: "",
  };

  const isMemoryQuestion =
    cleanText.includes("what position do i play") ||
    cleanText.includes("what do i play") ||
    cleanText.includes("what sport do i play") ||
    cleanText.includes("what is my") ||
    cleanText.includes("what s my") ||
    cleanText.includes("whats my") ||
    cleanText.includes("where do i") ||
    cleanText.includes("who am i") ||
    cleanText.includes("do you remember") ||
    cleanText.includes("what did i say") ||
    (cleanText.includes("what") &&
      (cleanText.includes("do i") ||
        cleanText.includes("am i") ||
        cleanText.includes("my") ||
        cleanText.includes("did i")));

  if (isMemoryQuestion) {
    plan.intent = "memory_question";
    plan.useMemory = true;
    plan.categories.push(
      "profile",
      "preferences",
      "goals",
      "projects",
      "recentEvents",
      "facts"
    );
    plan.answerLength = "short";
    plan.shouldAskFollowUp = false;
    plan.reasoning = "User is asking Flow to recall something about them.";
  }

  if (
    cleanText.includes("what should") ||
    cleanText.includes("recommend") ||
    cleanText.includes("suggest") ||
    cleanText.includes("where should")
  ) {
    plan.intent = "recommendation";
    plan.useMemory = true;
    plan.shouldAskFollowUp = false;
    plan.reasoning = "User wants a personalized recommendation.";
  }

  if (
    cleanText.includes("why") ||
    cleanText.includes("how") ||
    cleanText.includes("explain")
  ) {
    plan.intent = "explanation";
    plan.answerLength = "medium";
    plan.reasoning = "User wants an explanation.";
  }

  if (
    cleanText.includes("code") ||
    cleanText.includes("bug") ||
    cleanText.includes("error") ||
    cleanText.includes("fix") ||
    cleanText.includes("rewrite")
  ) {
    plan.intent = "coding_help";
    plan.answerLength = "detailed";
    plan.useMemory = true;
    plan.categories.push("projects", "facts");
    plan.reasoning = "User is asking for coding help.";
  }

  if (
    cleanText.includes("eat") ||
    cleanText.includes("food") ||
    cleanText.includes("restaurant") ||
    cleanText.includes("favorite") ||
    cleanText.includes("like") ||
    cleanText.includes("love")
  ) {
    plan.useMemory = true;
    plan.categories.push("preferences", "facts");
  }

  if (
    cleanText.includes("goal") ||
    cleanText.includes("practice") ||
    cleanText.includes("improve") ||
    cleanText.includes("trying")
  ) {
    plan.useMemory = true;
    plan.categories.push("goals", "facts");
  }

  if (
    cleanText.includes("project") ||
    cleanText.includes("build") ||
    cleanText.includes("app") ||
    cleanText.includes("lifeflow")
  ) {
    plan.useMemory = true;
    plan.categories.push("projects", "facts");
  }

  if (
    cleanText.includes("today") ||
    cleanText.includes("tomorrow") ||
    cleanText.includes("this week") ||
    cleanText.includes("soon")
  ) {
    plan.useMemory = true;
    plan.categories.push("recentEvents", "facts");
  }

  if (
    cleanText.includes("where") ||
    cleanText.includes("live") ||
    cleanText.includes("location") ||
    cleanText.includes("near me")
  ) {
    plan.useMemory = true;
    plan.categories.push("profile", "facts");
  }

  if (
    cleanText.includes("remember") ||
    cleanText.includes("my name is") ||
    cleanText.includes("i like") ||
    cleanText.includes("i love") ||
    cleanText.includes("i prefer") ||
    cleanText.includes("my goal") ||
    cleanText.includes("i m trying") ||
    cleanText.includes("i am trying") ||
    cleanText.includes("i m building") ||
    cleanText.includes("i am building") ||
    cleanText.includes("i play")
  ) {
    plan.saveMemory = true;
  }

  if (
    cleanText.length < 60 ||
    cleanText.includes("lol") ||
    cleanText.includes("lmao") ||
    cleanText.includes("haha")
  ) {
    plan.tone = "casual";
    plan.answerLength = "short";
  }

  plan.categories = [...new Set(plan.categories)];

  return plan;
}