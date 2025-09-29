// src/component/About.jsx
import React from "react";
import "./about.css";
import { Link } from "react-router-dom";


const About = () => {
  return (
    <div className="about-us-container">
      {/* Hero Section */}
      <section className="about-banner">
        <h2 className="about-title">About Our Mission</h2>
        <div className="hero-content">
          <p>
            At LetNext Technologies, we're dedicated to empowering the next
            generation of tech professionals. Our mission is to provide
            world-class, industry-aligned training that bridges the gap between
            academic knowledge and real-world skills.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="story-section">
        <div className="story-content">
          <h2>Our Story</h2>
          <p>
            Founded in 2025, LetNext Technologies was established with a clear
            vision: to create a leading institution for embedded systems and
            full-stack development training. From our beginning as a startup,
            we've grown into a leader in technical education, known for our
            rigorous curriculum and exceptional placement record.
          </p>
          <p>
            We believe that hands-on experience is the key to mastering complex
            technologies. That's why our courses are designed with practical,
            project-based learning at their core. We continuously update our
            curriculum to stay ahead of industry trends, ensuring our students
            are always equipped with the most relevant and in-demand skills.
          </p>
        </div>
       <div className="story-image-placeholder">
  <img
    src="/our-story.jpg"
    alt="Our Story"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "12px",
    }}
  />
</div>

      </section>

      {/* Our Vision Section */}
      <section className="vision-section">
        <h2>Our Vision</h2>
        <div className="vision-grid">
          <div className="vision-item">
            <h3>Expert Instructors</h3>
            <p>
              Learn from a team of seasoned professionals with decades of
              industry experience. Our instructors are more than just teachers;
              they are mentors committed to your success.
            </p>
          </div>
          <div className="vision-item">
            <h3>Cutting-Edge Curriculum</h3>
            <p>
              Our courses are meticulously designed to meet the demands of top
              tech companies. From embedded systems to advanced full-stack
              development, our curriculum is always relevant.
            </p>
          </div>
          <div className="vision-item">
            <h3>Dedicated Placement Support</h3>
            <p>
              We don't just teach; we help you succeed. Our dedicated placement
              cell works tirelessly to connect our students with top-tier
              companies and kick-start their careers.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Your Career?</h2>
          <p>
            Join thousands of successful graduates who have transformed their
            careers with LetNext Technologies.
          </p>
          <Link to="/contact" className="cta-button">
                 Contact Us Today
                    </Link> 
           
        </div>
      </section>
    </div>
  );
};

export default About;