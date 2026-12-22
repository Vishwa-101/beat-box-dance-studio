import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png"; // Adjust path as needed
import "./css/NavbarHome.css";

const NavbarHome = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Add scroll event for background/shadow change
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(open => !open);

  return (
    <header className={`navbar-home${isScrolled ? " scrolled" : ""}`}>
      <div className="navbar-home-container">
        {/* Left: Logo and Studio Name */}
        <div className="navbar-home-left">
          <Link to="/" className="navbar-home-logo">
            <img
              src={logo}
              alt="Beatbox Studio Logo"
              className="navbar-home-logo-img"
            />
            <span className="navbar-home-studio-name">
              BEATBOX DANCE & <br className="navbar-title-break" />
            FITNESS STUDIO
            </span>
          </Link>
        </div>
        {/* Right: Navigation Links */}
        <nav className="navbar-home-links">
          <Link to="/" className="navbar-home-link">Home</Link>
          <Link to="/classes" className="navbar-home-link">Classes</Link>
          <Link to="/instructors" className="navbar-home-link">Instructors</Link>
          <Link to="/gallery" className="navbar-home-link">Gallery</Link>
          <Link to="/signin" className="navbar-home-login-btn">
            {/* Login Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="navbar-home-login-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 17.232A6 6 0 1112 6a6 6 0 013.232 11.232M19 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2" />
            </svg>
            <span>Login</span>
          </Link>
        </nav>
        {/* Hamburger Menu for Mobile */}
        <button className="navbar-home-menu-btn" onClick={toggleMenu} aria-label="Menu">
          <svg xmlns="http://www.w3.org/2000/svg" className="navbar-home-menu-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="navbar-home-mobile-menu">
          <nav className="navbar-home-mobile-nav">
            <Link to="/" className="navbar-home-mobile-link" onClick={toggleMenu}>Home</Link>
            <Link to="/classes" className="navbar-home-mobile-link" onClick={toggleMenu}>Classes</Link>
            <Link to="/instructors" className="navbar-home-mobile-link" onClick={toggleMenu}>Instructors</Link>
            <Link to="/gallery" className="navbar-home-mobile-link" onClick={toggleMenu}>Gallery</Link>
            <Link to="/signin" className="navbar-home-mobile-login-btn" onClick={toggleMenu}>
              <svg xmlns="http://www.w3.org/2000/svg" className="navbar-home-login-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 17.232A6 6 0 1112 6a6 6 0 013.232 11.232M19 21v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2" />
              </svg>
              <span>Login</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default NavbarHome;
