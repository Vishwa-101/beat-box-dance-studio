import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import "./css/SocialBar.css";

export default function SocialBar() {
  return (
    <div className="social-bar-vertical">
      <a href="https://facebook.com/YOUR_FACEBOOK" target="_blank" rel="noopener noreferrer" className="social-icon-vertical" aria-label="Facebook">
        <FaFacebookF />
      </a>
      <a href="https://instagram.com/YOUR_INSTAGRAM" target="_blank" rel="noopener noreferrer" className="social-icon-vertical" aria-label="Instagram">
        <FaInstagram />
      </a>
      <a href="https://youtube.com/YOUR_YOUTUBE" target="_blank" rel="noopener noreferrer" className="social-icon-vertical" aria-label="YouTube">
        <FaYoutube />
      </a>
    </div>
  );
}
