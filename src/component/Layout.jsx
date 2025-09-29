import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faTimes,
  faEnvelope,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import {
  faLinkedin,
  faFacebook,
  faXTwitter,
  faInstagram,
  faYoutube,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import Footer from "./Footer"; // ✅ Import Footer component
import "./layout.css";

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="app-container">
      {/* Header with Top Bar */}
      <header className="header">
       

        {/* Main Navbar */}
        <nav className="navbar">
          <div className="logo-container">
            <div className="logo-placeholder">LetNext Tech</div>
          </div>
          <div className="nav-links-container">
            <div className="nav-links">
              <Link to="/" className="nav-item">
                Home
              </Link>
              <Link to="/about" className="nav-item">
                About Us
              </Link>
              <Link to="/courses" className="nav-item">
                Courses
              </Link>
              <Link to="/placements" className="nav-item">
                Placements
              </Link>
              <Link to="/contact" className="nav-item">
                Contact Us
              </Link>
            </div>
            <div className="nav-actions">
              <Link to="/admission"className="nav-button">Admission</Link>
              <Link to="/student-login"className="nav-button">Student Login</Link>
            </div>
          </div>
          <button className="hamburger-icon" onClick={toggleSidebar}>
            <FontAwesomeIcon icon={faBars} />
          </button>
        </nav>
      </header>

      {/* Responsive Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo-placeholder">VECTOR INDIA</div>
          <button className="close-btn" onClick={toggleSidebar}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>
        <ul className="sidebar-nav-list">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/courses">Courses</Link>
          </li>
          <li>
            <Link to="/placements">Placements</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
           <li><Link to="/applications">Applications</Link></li> {/* ✅ new link */}
        </ul>
        <div className="sidebar-contact">
          <p>
            <FontAwesomeIcon icon={faEnvelope} /> info@vectorindia.org
          </p>
          <p>
            <FontAwesomeIcon icon={faPhone} /> 98666 66699
          </p>
        </div>
        <div className="sidebar-socials">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faFacebook} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faYoutube} />
          </a>
          <a
            href="https://whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
          </a>
        </div>
      </div>

      {/* Main content will be rendered here */}
      <main className="main-content">{children}</main>

      {/* ✅ Use Footer component here */}
      <Footer />
    </div>
  );
};

export default Layout;
