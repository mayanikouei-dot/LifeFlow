import { useEffect, useState } from "react";
import { auth } from "../firebase";
import {
  getUserMemory,
  saveUserMemory,
  addMemoryFact,
  shouldRemember,
} from "../services/memoryService";
import { addReflectionToMemory } from "../server/memoryTools";

export default function AI() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hey, I’m Flow. What’s on your mind?",
    },
  ]);

  const [input, setInput] = useState("");
  const [memory, setMemory] = useState({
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
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadMemory() {
      const user = auth.currentUser;
      const savedMemory = await getUserMemory(user?.uid);
      setMemory(savedMemory);
    }

    loadMemory();
  }, []);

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
      updatedMemory = addMemoryFact(memory, userText);
      setMemory(updatedMemory);

      const user = auth.currentUser;
      await saveUserMemory(user?.uid, updatedMemory);
    }

    const history = updatedMessages.slice(-8).map((msg) => ({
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
          memory: updatedMemory,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      const aiMessage = {
        role: "ai",
        text:
          data.reply ||
          "My brain glitched for a second. Can you try that again?",
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (data.reflection?.shouldRemember) {
        const reflectedMemory = addReflectionToMemory(
          updatedMemory,
          data.reflection
        );

        setMemory(reflectedMemory);

        const user = auth.currentUser;
        await saveUserMemory(user?.uid, reflectedMemory);
      }
    } catch (error) {
      console.error("Flow Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "I couldn't reach Flow right now.",
        },
      ]);
    } finally {
      setLoading(false);
    }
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