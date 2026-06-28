export function buildConversationBrain({ message, plan }) {
  const text = message.toLowerCase();

  const brain = {
    replyStyle: "natural",
    maxSentences: 4,
    directAnswer: false,
    avoidIntro: false,
    useEmoji: false,
  };

  if (text.length < 60 || text.includes("lol") || text.includes("lmao")) {
    brain.replyStyle = "casual";
    brain.maxSentences = 1;
    brain.directAnswer = true;
    brain.avoidIntro = true;
    brain.useEmoji = true;
  }

  if (plan?.intent === "coding_help") {
    brain.replyStyle = "clear and practical";
    brain.maxSentences = 8;
    brain.directAnswer = true;
    brain.avoidIntro = false;
    brain.useEmoji = false;
  }

  if (plan?.intent === "recommendation") {
    brain.replyStyle = "helpful and personalized";
    brain.maxSentences = 3;
    brain.directAnswer = true;
    brain.avoidIntro = true;
    brain.useEmoji = true;
  }

  return brain;
}