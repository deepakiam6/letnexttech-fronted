import React, { useState } from "react";
import "./ScholarshipForm.css";

const ScholarshipForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    degree: "",
    specialization: "",
    yop: "",
    marks: "",
    collegeName: "",
    collegeState: "",
    course: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/scholarship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setMessage("✅ Scholarship Application Submitted Successfully!");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          degree: "",
          specialization: "",
          yop: "",
          marks: "",
          collegeName: "",
          collegeState: "",
          course: "",
        });
      } else {
        setMessage("❌ Failed to submit: " + data.error);
      }
    } catch (error) {
      setMessage("❌ Error connecting to server.");
    }

    setLoading(false);
  };

  return (
    <div className="scholarship-wrapper">
      <div className="scholarship-container">
        {/* Left Column */}
        <div className="course-details">
          <img
            src="/our-story.jpg"
            alt="Scholarship Banner"
            className="course-image"
          />
          <h2 className="section-title">Scholarship Program</h2>

          <h3 className="sub-title">You'll Get</h3>
          <ul>
            <li>100% to 25% Scholarship based on exam performance</li>
            <li>Merit-based opportunities for deserving students</li>
            <li>Recognition for academic excellence</li>
            <li>Reduced financial burden on tuition fees</li>
          </ul>

          <h3 className="sub-title">Exam Details</h3>
          <ul>
            <li>Mode: Online (from home or at center)</li>
            <li>Duration: 60 minutes (Objective type and programming)</li>
            <li>Subjects Covered: Aptitude, Logical Reasoning, Programming Basics</li>
            <li>Results: Declared within 7 working days via email / call</li>
          </ul>

          <h3 className="sub-title">Eligibility</h3>
          <ul>
            <li>Open for students of all streams (Engineering, Science, Commerce, Arts)</li>
            <li>Final year students & fresh graduates can apply</li>
            <li>Minimum 50% in previous academics required</li>
          </ul>

          <h3 className="sub-title">Benefits</h3>
          <ul>
            <li>Scholarship applicable on selected professional courses</li>
            <li>Opportunity to learn with expert mentors</li>
            <li>Certificate of Merit for top performers</li>
            <li>Access to real-world projects & career guidance</li>
          </ul>
        </div>

        {/* Right Column */}
        <div className="form-section">
          <h2 className="form-title">Register Form</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name*</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email*</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone*</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Degree*</label>
              <input
                type="text"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Specialization</label>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Year of Passing</label>
              <input
                type="number"
                name="yop"
                value={formData.yop}
                onChange={handleChange}
                min="2000"
                max="2025"
              />
            </div>

            <div className="form-group">
              <label>% of Marks*</label>
              <input
                type="number"
                name="marks"
                value={formData.marks}
                onChange={handleChange}
                min="0"
                max="100"
              />
            </div>

            <div className="form-group">
              <label>College Name</label>
              <input
                type="text"
                name="collegeName"
                value={formData.collegeName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>College State</label>
              <input
                type="text"
                name="collegeState"
                value={formData.collegeState}
                onChange={handleChange}
              />
            </div>

            {/* ✅ New Field: Course Applied */}
            <div className="form-group">
              <label>Course Applied*</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Course --</option>
                <option value="javafullstack">Java Full Stack</option>
                <option value="embedded">Embedded System</option>
                <option value="pythonfullstack">Python Full Stack</option>
              </select>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>

          {/* ✅ Feedback Message */}
          {message && <p className="form-message">{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default ScholarshipForm;
