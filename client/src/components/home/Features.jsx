import React from "react";
import "./css/features.css";

const features = [
  {
    title: "Professional Classes",
    description: "Expert-led instruction for all skill levels.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="feature-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Zumba",
    description: "Fun, high-energy dance workouts set to upbeat music.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="feature-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    title: "Summer Dance School",
    description: "Intensive programs to accelerate your growth.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="feature-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: "Special Events",
    description: "Performances, workshops, and community gatherings.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="feature-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const Features = () => (
  <section className="features-section">
    <div className="features-container">
      <h2 className="features-title">What are you looking for?</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-column">
            <div className="feature-icon-wrap">{feature.icon}</div>
            <h3 className="feature-heading">{feature.title}</h3>
            <p className="feature-desc" style={{color:"white"}}>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
