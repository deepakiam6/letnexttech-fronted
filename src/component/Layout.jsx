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
  faInstagram,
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
            <div className="logo-placeholder">LetNext Tech
            </div>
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
              <Link
                  to="/scholarship-form"
                  className="nav-button"
                >
                 Apply Here
                </Link>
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
          <li>
            <Link to="/admission">Admission</Link>
          </li>
          <li>
            <Link to="/Student-login">Student Login</Link>
          </li>
        </ul>
        <div className="sidebar-contact">
          <p>
            <FontAwesomeIcon icon={faEnvelope} /> <a href="mailto:lnt@letnexttechnologies.com">  lnt@letnexttechnologies.com</a>
          </p>
         <p>  
          <p></p>
         </p>
          <p>
            <FontAwesomeIcon icon={faPhone} /> <a href="tel:+919940847940">+91 9940847940</a>
          </p>
        </div>
        <div className="sidebar-socials">
          <a
            href="https://www.linkedin.com/authwall?trk=bf&trkInfo=AQGD9tujpes_yQAAAZlhMa6wkOfdpRWd1RTQ57heeVHmPcQh8jrVuoixO1BngLCP4TmO9psa3huvj6wsLm0Z8fz46FEMoBNs45L30-uCU38akyopMxmEPT4SK1RpFWxtB-xK9i8=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fletnexttechnologies1%3Futm_source%3Dshare%26utm_campaign%3Dshare_via%26utm_content%3Dprofile%26utm_medium%3Dandroid_app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a
            href="https://www.instagram.com/letnext_technologies/?igsh=MWF5MnZvN3pvbjF2#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
         
          <a
            href="https://api.whatsapp.com/send/?phone=919043327940&text&type=phone_number&app_absent=0"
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
