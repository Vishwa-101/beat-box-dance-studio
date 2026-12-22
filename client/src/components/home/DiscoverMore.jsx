import React from "react";
import { Link } from "react-router-dom";
import "./css/DiscoverMore.css"; 


import hero1 from "../../assets/imgcar1.jpg";
import hero2 from "../../assets/imgcar2.jpg";
import hero3 from "../../assets/imgcar3.jpg";

const links = [
  {
    title: "Classes",
    description: "Explore our wide range of dance and fitness classes",
    path: "/classes",
    image: hero3
  },
  {
    title: "Instructors",
    description: "Meet our talented team of professional instructors",
    path: "/instructors",
    image: hero2
  },
  {
    title: "Gallery",
    description: "View photos and videos from our performances and events",
    path: "/gallery",
    image: hero1
  },
];

const ImageLinks = () => (
  <section className="imagelinks-section">
    <div className="imagelinks-container">
      <div className="imagelinks-header">
        <h2 className="imagelinks-title">Discover More</h2>
      </div>
      <div className="imagelinks-grid">
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="imagelinks-card"
          >
            <div
              className="imagelinks-image"
              style={{ backgroundImage: `url(${link.image})` }}
              aria-label={link.title}
            />
            <div className="imagelinks-overlay" />
            <div className="imagelinks-content">
              <h3 className="imagelinks-card-title">{link.title}</h3>
              <p className="imagelinks-card-desc">{link.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default ImageLinks;
