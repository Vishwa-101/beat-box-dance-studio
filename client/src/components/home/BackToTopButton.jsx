import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react"; // Or use any up arrow SVG/icon
import "./css/BackToTopButton.css"; // Adjust path as needed

const BackToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return visible ? (
    <button
      className="back-to-top-btn"
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <ArrowUp className="back-to-top-icon" />
    </button>
  ) : null;
};

export default BackToTopButton;
