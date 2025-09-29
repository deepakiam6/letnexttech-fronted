import React, { useState } from 'react';
import './contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("✅ Thank you for your message! We will get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("❌ Failed to send message. Try again later.");
      }
    } catch (err) {
      console.error("❌ Contact Submit Error:", err);
      alert("⚠️ Server error. Please try again later.");
    }

    setLoading(false);
  };

  // Function to scroll to map
  const scrollToMap = () => {
    const mapSection = document.getElementById("contact-map-section");
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="contact-container">
      {/* Header */}
      <header className="contact-header">
        <h1>Get in Touch with Us</h1>
        <p>We're here to answer your questions and help you start your journey. Feel free to reach out to us through any of the following channels.</p>
      </header>

      {/* Info Cards */}
      <section className="contact-info">
        {/* Email */}
        <div className="info-item">
          <a href="mailto:lnt@letnexttechnologies.in" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="icon-wrapper">
              <i className="fas fa-envelope"></i>
            </div>
            <h3>Email Us</h3>
            <p>lnt@letnexttechnologies.in</p>
          </a>
        </div>

        {/* Phone */}
        <div className="info-item">
          <a href="tel:+919043327940" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="icon-wrapper">
              <i className="fas fa-phone-alt"></i>
            </div>
            <h3>Call Us</h3>
            <p>+91 9043327940</p>
          </a>
        </div>

        {/* Location */}
        <div className="info-item" onClick={scrollToMap} style={{ cursor: 'pointer' }}>
          <div className="icon-wrapper">
            <i className="fas fa-map-marker-alt"></i>
          </div>
          <h3>Our Location</h3>
          <p>217, Kulavikaradu, P.VellalaPalayam, Gobi, Erode, Tamil Nadu 638476</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <h2>Send Us a Message</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea 
              id="message" 
              name="message" 
              rows="5" 
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <center>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </center>
        </form>
      </section>

      {/* Map Section */}
      <section className="contact-map" id="contact-map-section">
        <h2>Find Us on the Map</h2>
        <div className="map-placeholder">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.8631072463585!2d77.46914!3d11.46814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDI4JzA1LjMiTiA3N8KwMjgnMDguOSJF!5e0!3m2!1sen!2sin!4v1726826400000!5m2!1sen!2sin"
            width="100%" 
            height="450" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy"
            title="Our Location on Map"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
