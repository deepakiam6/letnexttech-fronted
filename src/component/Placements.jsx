import React, { useState } from 'react';
import './Placements.css';

const Placements = () => {
  // Testimonials data
  const testimonials = [
    {
      text: "I did my embedded systems course at Vector India and it was really good. They covered all the important topics like C, C++, Embedded C, microcontrollers (8051, ARM), Linux, RTOS, and communication protocols (UART, I2C, SPI, CAN). The teaching was clear and practical, with a lot of hands-on labs that helped me understand how things work in real time.",
      author: "Thanu V",
      details: "V24CEIT11 | 3.2 LPA | SRM TECHNOLOGIES"
    },
    {
      text: "The faculty were very supportive and explained concepts well, so even tough topics became easy to follow. Overall, it gave me strong knowledge in embedded systems, which helped me get placed in SRM Technologies with 3.2 LPA.",
      author: "Thanu V",
      details: "V24CEIT11 | 3.2 LPA | SRM TECHNOLOGIES"
    },
    {
      text: "Excellent training program with industry-relevant curriculum. The placement support was outstanding and helped me secure a job at a top MNC.",
      author: "Rahul Sharma",
      details: "V24CSIT25 | 4.5 LPA | INFOSYS"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="placements-container">
      {/* Recent Placement Records */}
      <section className="placement-records">
        <h2 className="section-title">Recent Placement Records</h2>
        <div className="records-grid">
          <div className="record-item">
            <h3>AUGUST 2026</h3>
            <p className="record-count">127 Students Recruited</p>
          </div>
          <div className="record-item">
            <h3>JULY 2025</h3>
            <p className="record-count">125 Students Recruited</p>
          </div>
          <div className="record-item">
            <h3>MAY 2024</h3>
            <p className="record-count">137 Students Recruited</p>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="companies-section">
        <h2 className="section-title">Companies that trusted us in Hiring & Training</h2>
        <div className="companies-grid">
          <div className="company-item">
            <span className="company-name">L&T Technology Services</span>
            <span className="hire-count">409</span>
          </div>
          <div className="company-item">
            <span className="company-name">Delphi Technologies</span>
            <span className="hire-count">274</span>
          </div>
          <div className="company-item">
            <span className="company-name">LG Soft India</span>
            <span className="hire-count">171</span>
          </div>
          <div className="company-item">
            <span className="company-name">DANLAW</span>
            <span className="hire-count">134</span>
          </div>
          <div className="company-item">
            <span className="company-name">Capgemini</span>
            <span className="hire-count">286</span>
          </div>
          <div className="company-item">
            <span className="company-name">BOSCH</span>
            <span className="hire-count">382</span>
          </div>
          <div className="company-item">
            <span className="company-name">UST Global</span>
            <span className="hire-count">300</span>
          </div>
          <div className="company-item">
            <span className="company-name">Wipro</span>
            <span className="hire-count">138</span>
          </div>
          <div className="company-item">
            <span className="company-name">APTIV</span>
            <span className="hire-count">164</span>
          </div>
          <div className="company-item">
            <span className="company-name">SAFRAN</span>
            <span className="hire-count">120</span>
          </div>
          <div className="company-item">
            <span className="company-name">HYUNDAI MOBIS</span>
            <span className="hire-count">106</span>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="eligibility-section">
        <h2 className="section-title">Eligibility for Placements</h2>
        <div className="table-container">
          <table className="eligibility-table">
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Minimum Attendance</th>
                <th>Minimum Internal Score</th>
                <th>Mock & Interview</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Theory</td><td>75%</td><td>40%</td><td>Recommendation</td></tr>
              <tr><td>Lab</td><td>75%</td><td>40%</td><td>Recommendation</td></tr>
              <tr><td>Communication</td><td>75%</td><td>40%</td><td>Recommendation</td></tr>
              <tr><td>Aptitude</td><td>75%</td><td>40%</td><td>Recommendation</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="testimonials-section">
        <h2 className="section-title">Student Testimonials</h2>
        <div className="testimonial-container">
          <button className="testimonial-nav-btn left-btn" onClick={prevTestimonial}>
            ‹
          </button>
          <div className="testimonial-card">
            <p className="testimonial-text">{testimonials[currentIndex].text}</p>
            <div className="testimonial-author">
              <strong>{testimonials[currentIndex].author}</strong>
              <span>{testimonials[currentIndex].details}</span>
            </div>
          </div>
          <button className="testimonial-nav-btn right-btn" onClick={nextTestimonial}>
            ›
          </button>
        </div>
        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </section>

      {/* Why Join Section */}
      <section className="why-join-section">
        <h2 className="section-title">Why Join Vector India?</h2>
        <div className="why-join-content">
          <p>
            Aspirants who are willing to shape their career as experts in Embedded Systems and Full Stack Development can come to our institute and get the benefits of our training courses.
          </p>
          <button className="learn-more-btn">Learn More</button>
        </div>
      </section>

      {/* Quick Enquiry Form */}
      <section className="enquiry-section">
        <h2 className="section-title">Quick Enquiry</h2>
        <p className="enquiry-subtitle">Know more about courses & placements</p>
        <form className="enquiry-form">
          <input type="text" placeholder="Your Name" className="form-input" />
          <input type="tel" placeholder="Mobile Number" className="form-input" />
          <input type="text" placeholder="Interested For" className="form-input" />
          <input type="email" placeholder="Email address" className="form-input" />
          <textarea placeholder="Enquiry" className="form-textarea"></textarea>
          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </section>
    </div>
  );
};

export default Placements;