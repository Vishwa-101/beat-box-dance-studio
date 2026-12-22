import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import "./css/Footer.css";

const Footer = () => {
  return (
    <footer id="contact" className="contact-footer">
      <div className="footer-main">
        <div className="footer-grid">
          {/* Column 1: Address & Social */}
          <div className="footer-col">
            <h3 className="footer-heading">Visit Us</h3>
            <p className="footer-address">
            Opp: New Collectrate,<br />
            Pothreddipalle, Sangareddy,<br />
            Telangana 502295, India
            </p>
            <div className="footer-social">
              <h4 className="footer-subheading">Follow Us</h4>
              <div className="footer-social-icons">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link facebook"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link instagram"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link youtube"
                  aria-label="YouTube"
                >
                  <FaYoutube />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation & Contact */}
          <div className="footer-col">
            <h3 className="footer-heading">Quick Links</h3>
            <nav className="footer-links">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/classes" className="footer-link">Classes</Link>
              <Link to="/instructors" className="footer-link">Instructors</Link>
              <Link to="/gallery" className="footer-link">Gallery</Link>
            </nav>
            <div className="footer-contact">
              <h4 className="footer-subheading">Contact Us</h4>
              <div className="footer-contact-row">
                <FaPhoneAlt className="footer-contact-icon" />
                <a href="tel:+11234567890" className="footer-contact-link">
                  (123) 456-7890
                </a>
              </div>
              <div className="footer-contact-row">
                <FaEnvelope className="footer-contact-icon" />
                <a href="mailto:info@beatboxstudio.com" className="footer-contact-link">
                  info@beatboxstudio.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Map */}
          <div className="footer-col footer-map-col">
            <h3 className="footer-heading">Find Us</h3>
            <div className="footer-map">
              <iframe
                src="https://www.google.com/maps?q=Beatbox+dance+%26+fitness+studio,+opp:new+collectrate,+Pothreddipalle,+Telangana&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Studio Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <p>&copy; {new Date().getFullYear()} Beatbox Dance & Fitness Studio. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
