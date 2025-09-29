import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Popup.css";

const Popup = () => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Show only if not already shown in this tab session
    const alreadyShown = sessionStorage.getItem("popupShown");
    if (!alreadyShown) {
      setShow(true);
      sessionStorage.setItem("popupShown", "true");
    }
  }, []);

  if (!show) return null;

  const handleClick = (e) => {
    e.preventDefault();
    setShow(false);

    // Navigate to admission page
    navigate("/admission#admission-apply-btn");

    // Smooth scroll to target after navigation
    setTimeout(() => {
      const target = document.getElementById("admission-apply-btn");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        target.focus({ preventScroll: true });
      }
    }, 500);
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <button className="close-btn" onClick={() => setShow(false)}>
          ×
        </button>
        <p>
          <a
            href="/admission#admission-apply-btn"
            className="popup-link"
            onClick={handleClick}
          >
            Click here
          </a>{" "}
          to Apply for Online Scholarship Test
        </p>
      </div>
    </div>
  );
};

export default Popup;
