// FloatingButtons.jsx
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./FloatingButtons.css";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa";

const FloatingButtons = ({ hide }) => {
  const [rotatingBtn, setRotatingBtn] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Prevent duplicates: if another instance already mounted, skip rendering.
    if (window.__floatingButtonsMounted) {
      setVisible(false);
      return;
    }
    window.__floatingButtonsMounted = true;
    setVisible(true);

    return () => {
      window.__floatingButtonsMounted = false;
    };
  }, []);

  const handleClick = (btn) => {
    setRotatingBtn(btn);
    setTimeout(() => setRotatingBtn(null), 800);
  };

  if (!visible) return null;
  if (typeof document === "undefined") return null;

  const content = (
    <div id="floating-buttons-root" className={`floating-buttons ${hide ? "hidden" : ""}`}>
      <a
        href="https://api.whatsapp.com/send/?phone=919043327940&text&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className={`float-btn whatsapp bounce ${rotatingBtn === "whatsapp" ? "rotate" : ""}`}
        onClick={() => handleClick("whatsapp")}
        aria-label="WhatsApp"
      >
        <FaWhatsapp size={22} />
      </a>

      <a
        href="https://www.linkedin.com/authwall?trk=bf&trkInfo=AQGD9tujpes_yQAAAZlhMa6wkOfdpRWd1RTQ57heeVHmPcQh8jrVuoixO1BngLCP4TmO9psa3huvj6wsLm0Z8fz46FEMoBNs45L30-uCU38akyopMxmEPT4SK1RpFWxtB-xK9i8=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fletnexttechnologies1%3Futm_source%3Dshare%26utm_campaign%3Dshare_via%26utm_content%3Dprofile%26utm_medium%3Dandroid_app"
        target="_blank"
        rel="noopener noreferrer"
        className={`float-btn linkedin bounce ${rotatingBtn === "linkedin" ? "rotate" : ""}`}
        onClick={() => handleClick("linkedin")}
        aria-label="LinkedIn"
      >
        <FaLinkedin size={22} />
      </a>
    </div>
  );

  return createPortal(content, document.body);
};

export default FloatingButtons;
