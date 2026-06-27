import { useEffect, useState } from "react";
import { auth } from "../firebase";
import {
  getUserMemory,
  saveUserMemory,
  addMemoryFact,
  getRelevantMemories,
} from "../services/memoryService";

export default function AI() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hey, I’m Flow. What’s on your mind?",
    },
  ]);

  const [input, setInput] = useState("");
  const [memory, setMemory] = useState({ memories: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadMemory() {
      const user = auth.currentUser;
      const savedMemory = await getUserMemory(user?.uid);
      setMemory(savedMemory);
    }

    loadMemory();
  }, []);

  function shouldRemember(text) {
    const lower = text.toLowerCase();

    return (
      lower.includes("remember that") ||
      lower.includes("my name is") ||
      lower.includes("i like") ||
      lower.includes("i prefer") ||
      lower.includes("i want you to remember") ||
      lower.includes("from now on")
    );
  }

  function cleanMemoryFact(text) {
    return text
      .replace(/remember that/gi, "")
      .replace(/i want you to remember/gi, "")
      .trim();
  }

  async function sendMessage() {
    const userText = input.trim();
    if (!userText || loading) return;

    setInput("");
    setLoading(true);

    const userMessage = {
      role: "user",
      text: userText,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    let updatedMemory = memory;

    if (shouldRemember(userText)) {
      const fact = cleanMemoryFact(userText);
      updatedMemory = addMemoryFact(memory, fact);
      setMemory(updatedMemory);

      const user = auth.currentUser;
      await saveUserMemory(user?.uid, updatedMemory);
    }

    const relevantMemories = getRelevantMemories(updatedMemory, userText);

    const history = updatedMessages
      .slice(-8)
      .map((msg) => ({
        role: msg.role,
        text: msg.text,
      }));

    try {
      const response = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userText,
          memories: relevantMemories,
          history,
        }),
      });

      const data = await response.json();

      const aiMessage = {
        role: "ai",
        text:
          data.reply ||
          "Sorry, my brain glitched for a second. Try saying that again?",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "I could not connect to Flow AI. Make sure the server and Ollama are running.",
        },
      ]);
    }

    setLoading(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.chatBox}>
        <h1 style={styles.title}>Flow AI</h1>

        <div style={styles.messages}>
          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                ...styles.message,
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                background: msg.role === "user" ? "#4f46e5" : "#eeeeee",
                color: msg.role === "user" ? "white" : "black",
              }}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div style={{ ...styles.message, ...styles.typing }}>
              Flow is thinking...
            </div>
          )}
        </div>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Talk to Flow..."
          />

          <button style={styles.button} onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  chatBox: {
    width: "100%",
    maxWidth: "700px",
    height: "80vh",
    background: "white",
    borderRadius: "18px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "15px",
  },
  messages: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    overflowY: "auto",
    padding: "10px",
  },
  message: {
    maxWidth: "75%",
    padding: "12px 14px",
    borderRadius: "15px",
    lineHeight: "1.4",
  },
  typing: {
    background: "#eeeeee",
    color: "#555",
    fontStyle: "italic",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    padding: "12px 18px",
    borderRadius: "12px",
    border: "none",
    background: "#4f46e5",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
};