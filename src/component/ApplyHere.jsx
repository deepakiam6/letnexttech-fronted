import React, { useState } from "react";
import "./applyhere.css";
import { FaMicrochip, FaJava, FaPython } from "react-icons/fa";
//import applyImage from "../assets/ApplyHere.jpeg"; // ✅ import image correctly

const COURSE_OPTIONS = [
  { label: "Embedded System", icon: <FaMicrochip /> },
  { label: "Fullstack Java", icon: <FaJava /> },
  { label: "Fullstack Python", icon: <FaPython /> },
];

export default function ApplyHere() {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    yop: "",
    stream: "",
    course: "",
    agree: false,
  });

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  // ✅ Handle course selection
  const handleCourse = (course) => {
    setForm((f) => ({ ...f, course }));
  };

  // ✅ Submit form to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        alert("✅ Application submitted and saved to DB!");
        setShowModal(false);
        // reset form
        setForm({
          fullName: "",
          email: "",
          phone: "",
          yop: "",
          stream: "",
          course: "",
          agree: false,
        });
      } else {
        alert("❌ Failed: " + data.error);
      }
    } catch (err) {
      alert("❌ Error: " + err.message);
    }
  };

  return (
    <>
      <button className="apply-btn" onClick={() => setShowModal(true)}>
        Apply Here
      </button>

      {showModal && (
        <div className="ah-overlay">
          <div className="ah-modal">
            {/* LEFT IMAGE */}
            <div className="ah-left">
              <img src={applyImage} alt="Career Counsellor" />
            </div>

            {/* RIGHT FORM */}
            <div className="ah-right">
              <button className="ah-close" onClick={() => setShowModal(false)}>
                ×
              </button>

              <h2 className="ah-title">
                Talk to Our <span>Career Counsellor</span>
              </h2>
              <p className="ah-sub">
                Book a free demo, clear doubts, and get placement guidance.
              </p>

              <form className="ah-form" onSubmit={handleSubmit}>
                <div className="ah-row">
                  <label>Full Name *</label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="ah-row">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="ah-flex">
                  <div className="ah-half">
                    <label>Phone *</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="ah-half">
                    <label>Year of Pass Out *</label>
                    <select
                      name="yop"
                      value={form.yop}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select year *</option>
                      {[
                        "2015","2016","2017","2018","2019","2020",
                        "2021","2022","2023","2024","2025"
                      ].map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="ah-row">
                  <label>Stream *</label>
                  <input
                    name="stream"
                    value={form.stream}
                    onChange={handleChange}
                    placeholder="e.g. CSE, ECE"
                    required
                  />
                </div>

                {/* COURSE SELECTION */}
                <div className="ah-row">
                  <label>Choose Your Course *</label>
                  <div className="ah-courses">
                    {COURSE_OPTIONS.map((c) => (
                      <div
                        key={c.label}
                        className={`ah-course-card ${
                          form.course === c.label ? "selected" : ""
                        }`}
                        onClick={() => handleCourse(c.label)}
                      >
                        <div className="ah-course-icon">{c.icon}</div>
                        <div className="ah-course-label">{c.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Checkbox */}
                <label className="ah-checkbox">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={form.agree}
                    onChange={handleChange}
                    required
                  />
                  <span className="checkmark"></span>
                  I agree to the <a href="#">Terms</a> &{" "}
                  <a href="#">Privacy Policy</a>
                </label>

                <button type="submit" className="ah-submit">
                  Attend Free Demo Class
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
