// Chatbot.jsx
import React, { useState, useEffect, useRef } from "react";
import "./Chatbot.css";
import { FaComments, FaTimes } from "react-icons/fa";
import FloatingButtons from "./FloatingButtons";

const Chatbot = () => {
  const initialMessage = [{ from: "bot", text: "Hi 👋, how can I help you today?" }];

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem("chatbot-messages");
      return saved ? JSON.parse(saved) : initialMessage;
    } catch {
      return initialMessage;
    }
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [rotating, setRotating] = useState(false);
  const messagesRef = useRef(null);

  // persist messages & auto-scroll
  useEffect(() => {
    try {
      localStorage.setItem("chatbot-messages", JSON.stringify(messages));
    } catch {}
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const responses = {
    "What courses do you offer?":
      "We offer Computer Science, Electronics, Mechanical, and Civil Engineering programs. 📚",
    "How can I apply?":
      "You can apply online via our admission portal. 📝 Need me to share the link?",
    "Where is your office?":
      "Our office is located in Erode, Tamil Nadu. 📍 You’re welcome to visit anytime!",
    default: "Great question 👍 We’ll get back to you with more details soon!",
  };

  const toggleChat = () => {
    setRotating(true);
    setTimeout(() => setRotating(false), 800);
    setOpen((s) => !s);
  };

  const handleSend = (msg) => {
    const text = msg ?? input;
    if (!text || !text.trim()) return;
    setMessages((prev) => [...prev, { from: "user", text }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = responses[text] || responses.default;
      setMessages((prev) => [...prev, { from: "bot", text: reply }]);
      setIsTyping(false);
    }, 900);
  };

  const handleRestart = () => {
    setMessages(initialMessage);
    try {
      localStorage.removeItem("chatbot-messages");
    } catch {}
  };

  return (
    <div className="chatbot-container">
      {/* Floating buttons are rendered to document.body via portal.
          hide={open} will hide them while chat is open. */}
      <FloatingButtons hide={open} />

      {/* Toggle */}
      <button
        aria-label="Toggle chat"
        className={`chatbot-toggle bounce ${rotating ? "rotate" : ""}`}
        onClick={toggleChat}
      >
        {open ? <FaTimes size={22} /> : <FaComments size={22} />}
      </button>

      {open && (
        <div className="chatbot-window" role="dialog" aria-label="Chat Support">
          <div className="chatbot-header">
            <span>Chat Support</span>
            <button className="restart-btn" onClick={handleRestart} title="Restart chat">
              Restart
            </button>
          </div>

          <div className="chatbot-messages" ref={messagesRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.from} fade-in`}>
                {msg.text}
              </div>
            ))}

            {isTyping && <div className="chat-msg bot typing fade-in">Typing...</div>}

            {/* Suggested Questions */}
            <div className="chatbot-suggestions">
              <button onClick={() => handleSend("What courses do you offer?")}>
                What courses do you offer?
              </button>
              <button onClick={() => handleSend("How can I apply?")}>How can I apply?</button>
              <button onClick={() => handleSend("Where is your office?")}>
                Where is your office?
              </button>
            </div>
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              placeholder="Type a message..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={() => handleSend()}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
