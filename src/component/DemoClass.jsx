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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ You can integrate an API here to send form data to backend or email
    console.log("Demo booked:", form);

    setSubmitted(true);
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
          We’ll send your meeting link (Zoom or Google Meet) to{" "}
          <strong>{form.email}</strong>.
        </p>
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

        <button type="submit" className="btn-primary">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}
