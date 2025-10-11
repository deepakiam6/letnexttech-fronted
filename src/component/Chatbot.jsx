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

  // --- Reply Logic (friend's code adapted) ---
  const getReply = (text) => {
    const lower = text.toLowerCase();
    let reply = "Great question 👍 We’ll get back to you with more details soon!";

    if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
      reply = "Hello! 👋 How can I assist you today?";
    } else if (lower.includes("help")) {
      reply =
        "You can ask about: Company, Services, Careers, Resume, Internship, Training, Pricing, Timeline, Technologies, Portfolio, Support, Contact, Location, Payment, Clients, Testimonials, Blogs, or Policies.";
    } else if (lower.includes("about") || lower.includes("company")) {
      reply =
        "We are a LetNext Technologies provider delivering web, mobile, cloud, and AI-powered applications.";
    } else if (lower.includes("service")) {
      reply =
        "✅ Web Development\n✅ Mobile Apps\n✅ Cloud Solutions\n✅ UI/UX Design\n✅ AI & ML\n✅ Digital Marketing";
    } else if (lower.includes("career") || lower.includes("job")) {
      reply = "We’re hiring! 🚀 Upload your resume and our HR team will review it.";
    } else if (lower.includes("resume") || lower.includes("cv")) {
      reply =
        "Upload your resume in PDF/DOCX format on our careers page, and we’ll get in touch.";
    } else if (lower.includes("internship") || lower.includes("intern")) {
      reply =
        "Yes! We provide internships in Web Development, AI/ML, Data Science, and Cloud.";
    } else if (lower.includes("training") || lower.includes("course")) {
      reply =
        "We offer corporate training in MERN, Python/Django, Cloud, AI, and DevOps.";
    } else if (
      lower.includes("price") ||
      lower.includes("pricing") ||
      lower.includes("cost")
    ) {
      reply =
        "Our pricing is flexible depending on project scope. Can you share your requirements?";
    } else if (
      lower.includes("timeline") ||
      lower.includes("time") ||
      lower.includes("duration")
    ) {
      reply = "Projects usually take 4–12 weeks depending on complexity.";
    } else if (lower.includes("technology") || lower.includes("stack")) {
      reply =
        "We us Fullstack Development, Java, Python, EmbeddedSystem, MobileApp Development, Webdevelopment.";
    } else if (lower.includes("portfolio") || lower.includes("project")) {
      reply = "You can view our past projects in our portfolio section 📂.";
    } else if (
      lower.includes("support") ||
      lower.includes("issue") ||
      lower.includes("problem")
    ) {
      reply = "For support, email support@company.com or raise a ticket in our portal.";
    } else if (
      lower.includes("contact") ||
      lower.includes("phone") ||
      lower.includes("email")
    ) {
      reply =
        "📞 ‪+91 90433 27940‬ | 📧 lnt@letnexttechnologies.com | 🌍 https://lntnexttechnologies.com/";
    } else if (
      lower.includes("location") ||
      lower.includes("office") ||
      lower.includes("address")
    ) {
      reply =
        "Our company is in Gobichellipalayam, India 🌍. We also work with clients globally.";
    } else if (
      lower.includes("payment") ||
      lower.includes("invoice") ||
      lower.includes("pay")
    ) {
      reply = "We accept Bank Transfer, UPI, Credit/Debit cards, and PayPal.";
    } else if (lower.includes("testimonial") || lower.includes("review")) {
      reply = "Our clients love us ❤. You can read testimonials on our website.";
    } else if (lower.includes("blog") || lower.includes("news")) {
      reply =
        "Check out our blogs for industry insights, case studies, and tech updates.";
    } else if (lower.includes("event") || lower.includes("webinar")) {
      reply =
        "We regularly conduct webinars and events 🎤. Follow us on LinkedIn for updates.";
    } else if (
      lower.includes("privacy") ||
      lower.includes("policy") ||
      lower.includes("terms")
    ) {
      reply =
        "You can read our Privacy Policy and Terms of Service on our website.";
    } else if (
      lower.includes("newsletter") ||
      lower.includes("update") ||
      lower.includes("subscribe")
    ) {
      reply =
        "Subscribe to our newsletter 📩 to stay updated with company news and offers.";
    } else if (
      lower.includes("bye") ||
      lower.includes("goodbye") ||
      lower.includes("see you")
    ) {
      reply = "Goodbye! 👋 Have a great day!";
    }

    return reply;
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
      const reply = getReply(text);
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
      {/* Floating buttons */}
      <FloatingButtons hide={open} />

      {/* Toggle button */}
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
