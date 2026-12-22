import React, { useState, useEffect } from "react";
import "./css/BackgroundCarousel.css"; 

// Replace these with your real images
import hero1 from "../../assets/imgcar1.jpg";
import hero2 from "../../assets/imgcar2.jpg";
import hero3 from "../../assets/imgcar3.jpg";

export default function HeroSection() {
  const carouselImages = [hero1, hero2, hero3];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === carouselImages.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  return (
    <section className="hero-section">
      {/* Carousel Images */}
      <div className="hero-carousel-bg">
        {carouselImages.map((img, idx) => (
          <div
            key={idx}
            className={`hero-carousel-slide ${
              idx === currentSlide ? "active" : ""
            }`}
            style={{ backgroundImage: `url(${img})` }}
          >
            <div className="hero-carousel-overlay" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-white">BEATBOX</span>
          <span className="hero-blue"> DANCE</span>
          <span className="hero-white"> &</span>
          <span className="hero-red"> FITNESS STUDIO</span>
        </h1>
        <p className="hero-desc">
          Where passion meets movement. Discover your rhythm with us.
        </p>
        <div className="hero-btn-row">
          <a href="/classes" className="hero-btn hero-btn-blue">
            Join a Class
          </a>
          <a href="/#contact" className="hero-btn hero-btn-outline">
            Contact Us
          </a>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="hero-carousel-indicators">
        {carouselImages.map((_, idx) => (
          <button
            key={idx}
            className={`hero-carousel-dot ${
              idx === currentSlide ? "active" : ""
            }`}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
