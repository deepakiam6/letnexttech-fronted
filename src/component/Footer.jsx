import React from "react";
import "./footer.css";
import {
  FaWhatsapp,
  FaLinkedin,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,   // ✅ Updated here
  FaEnvelope,
  FaClock,
  FaGlobe,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About */}
        <div className="footer-section">
          <h2 className="footer-title">LETNEXT TECHNOLOGIES</h2>
          <p className="footer-desc">
            Letnext Technologies is a premier educational institute specializing in
            cutting-edge technology courses. We empower students with practical
            skills in Full Stack Development, Embedded Systems, and emerging
            technologies to build successful careers in the tech industry.
          </p>

          <div className="social-icons">
            <a href="https://api.whatsapp.com/send/?phone=919043327940&text&type=phone_number&app_absent=0" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="https://www.linkedin.com/in/letnexttechnologies1" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://www.instagram.com/letnext_technologies/" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://letnexttechnologies.com/" aria-label="Portfolio"><FaGlobe /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Quick Links</h3>
          <ul className="footer-list">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/placements">Placements</a></li>
            <li><a href="/gallery">Gallery</a></li>
          </ul>
        </div>

        {/* Our Courses */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Our Courses</h3>
          <ul className="footer-list">
            <li><a href="courses/java">Full Stack Development (Java)</a></li>
            <li><a href="courses/python">Full Stack Development (Python)</a></li>
            <li><a href="/courses/embedded">Embedded Systems</a></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Contact Information</h3>

          <ul className="contact-list">
            <li className="contact-item">
              <span className="contact-icon"><FaMapMarkerAlt /></span>
              <span className="contact-text">
                217, Kulavikaradu, P.VellalaPalayam, Gobi<br />
                Erode, Tamil Nadu 638476.
              </span>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FaPhoneAlt /></span>  {/* ✅ Corrected icon */}
              <span className="contact-text">
                <a href="tel:+919940847940">+91 9940847940</a>
              </span>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FaEnvelope /></span>
              <span className="contact-text">
                <a href="mailto:lnt@letnexttechnologies.com">lnt@letnexttechnologies.com</a>
              </span>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FaClock /></span>
              <span className="contact-text">Mon - Sat: 9:00 AM - 6:00 PM</span>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FaGlobe /></span>
              <span className="contact-text">
                <a href="https://letnexttechnologies.com/" target="_blank" rel="noreferrer">www.letnexttechnologies.com</a>
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2025 Letnext Technologies. All rights reserved. | Empowering Future Technologists</p>
        <div className="footer-links">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-of-service">Terms of Service</a>
          <a href="/refund-policy">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
