import React, { useState } from "react";
import "./DemoClass.css";

export default function DemoClass() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [meetingLink, setMeetingLink] = useState("");

  // ✅ Change this URL depending on where your backend is running
  // For local testing:
  const API_URL = "http://localhost:5000/api/demo-bookings";

  // For deployed backend (example: Render or Railway):
  // const API_URL = "https://your-backend-name.onrender.com/api/demo-bookings";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        setMeetingLink(data.meetingLink || "#");
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("Failed to book demo class. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="demo-success">
        <h1>✅ Demo Class Scheduled!</h1>
        <p>
          Thank you, <strong>{form.name}</strong>. Your demo class is booked for{" "}
          <strong>{form.date}</strong> at <strong>{form.time}</strong>.
        </p>
        <p>
          We’ll send your meeting link to <strong>{form.email}</strong>.
        </p>
        <br/>
      </div>
    );
  }

  return (
    <div className="demo-container">
      <h1>Schedule Your Free Demo Class</h1>
      <p>Choose your preferred date and time for a live demo session.</p>

      <form className="demo-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label>Time</label>
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          required
        />
        <label>Course</label>
           <input
            type="text"
            name="course"
            value={form.course || ""}
            onChange={handleChange}
            placeholder=".eg embedded,java,python"
            required
        />


        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Booking..." : "Confirm Booking"}
        </button>

        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
