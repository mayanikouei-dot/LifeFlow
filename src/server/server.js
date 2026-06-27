import express from "express";
import cors from "cors";
import { generateChatReply } from "./chat.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const { message, memories, history } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required.",
      });
    }

    const reply = await generateChatReply({
      message,
      memories,
      history,
    });

    res.json({ reply });
  } catch (error) {
    console.error("AI server error:", error);

    res.status(500).json({
      error: "Flow AI had trouble responding.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Flow AI server running on http://localhost:${PORT}`);
});