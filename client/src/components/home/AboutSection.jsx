import React from "react";
import "./css/AboutSection.css";

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-title-row">
          <h2 className="about-title">About Our Studio</h2>
        </div>
        <div className="about-text">
          <p>
            At Beatbox Dance & Fitness Studio, we believe in the transformative power of movement.
            Founded in 2015, our studio has grown into a vibrant community of dancers,
            fitness enthusiasts, and artists of all levels.
          </p>
          <p>
            Our mission is to provide world-class dance and fitness instruction in a
            supportive, inclusive environment where everyone can discover their rhythm,
            express themselves, and achieve their physical goals.
          </p>
          <p>
            Whether you're a beginner taking your first dance steps or an experienced dancer
            looking to refine your technique, our diverse class offerings and passionate
            instructors are here to guide your journey.
          </p>
        </div>
        <div className="about-features-row">
          <div className="about-feature-card">
            <div className="about-feature-icon blue">
              {/* Lightning Bolt SVG */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3>Professional Training</h3>
            <p>Expert instruction from industry professionals with years of experience.</p>
          </div>
          <div className="about-feature-card">
            <div className="about-feature-icon blue">
              {/* Community SVG */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3>Inclusive Community</h3>
            <p>A welcoming space for dancers of all ages, backgrounds, and experience levels.</p>
          </div>
          <div className="about-feature-card">
            <div className="about-feature-icon blue">
              {/* Growth SVG */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
            </div>
            <h3>Continuous Growth</h3>
            <p>Progressive training programs to help you evolve from basics to advanced skills.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
