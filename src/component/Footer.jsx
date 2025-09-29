import React from "react";
import "./footer.css";
import {
  FaWhatsapp,
  FaLinkedin,
  FaInstagram,
  FaFolder,
  FaFacebook,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaGlobe,
  FaDesktop,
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
            <a href="https://www.linkedin.com/authwall?trk=bf&trkInfo=AQGD9tujpes_yQAAAZlhMa6wkOfdpRWd1RTQ57heeVHmPcQh8jrVuoixO1BngLCP4TmO9psa3huvj6wsLm0Z8fz46FEMoBNs45L30-uCU38akyopMxmEPT4SK1RpFWxtB-xK9i8=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fletnexttechnologies1%3Futm_source%3Dshare%26utm_campaign%3Dshare_via%26utm_content%3Dprofile%26utm_medium%3Dandroid_app" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://www.instagram.com/letnext_technologies/?igsh=MWF5MnZvN3pvbjF2#" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://letnexttechnologies.com/" aria-label="Portfolio"><FaGlobe  /></a>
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

        {/* Contact information (fixed alignment) */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Contact Information</h3>

          <ul className="contact-list">
            <li className="contact-item">
              <span className="contact-icon"><FaMapMarkerAlt /></span>
              <span className="contact-text">
                217,Kulavikaradu,P.VellalaPalayam,Gobi<br />
                Erode, Tamil Nadu 638476.
              </span>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FaPhone /></span>
              <span className="contact-text">
                <a href="tel:+919866XXXXXX">+91  9940847940</a>
              </span>
            </li>

            <li className="contact-item">
              <span className="contact-icon"><FaEnvelope /></span>
              <span className="contact-text">
                <a href="mailto:info@vectorindia.com">lnt@letnexttechnologies.com</a>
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
        <p>© 2025 Vector India. All rights reserved. | Empowering Future Technologists</p>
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
