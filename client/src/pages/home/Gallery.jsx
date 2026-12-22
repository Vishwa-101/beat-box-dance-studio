import React, { useState } from "react";
import Navbar from "../../components/navbar/NavbarHome";
import SocialBar from "../../components/home/Socialbar";
import Footer from "../../components/footer/Footer";
import "./css/Gallery.css";

const categories = ["All", "Performances", "Classes", "Events", "Workshops"];

const galleryItems = [
  {
    id: 1,
    title: "Summer Dance Showcase 2023",
    category: "Performances",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    title: "Hip-Hop Class",
    category: "Classes",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    title: "International Dance Day",
    category: "Events",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    title: "Contemporary Workshop",
    category: "Workshops",
    image: "/placeholder.svg"
  },
  {
    id: 5,
    title: "Ballet Performance",
    category: "Performances",
    image: "/placeholder.svg"
  },
  {
    id: 6,
    title: "Children's Dance Class",
    category: "Classes",
    image: "/placeholder.svg"
  },
  {
    id: 7,
    title: "Dance Competition",
    category: "Events",
    image: "/placeholder.svg"
  },
  {
    id: 8,
    title: "Guest Teacher Workshop",
    category: "Workshops",
    image: "/placeholder.svg"
  },
  {
    id: 9,
    title: "Winter Showcase",
    category: "Performances",
    image: "/placeholder.svg"
  }
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="gallery-root">
      <Navbar />
      <SocialBar />

      {/* Header */}
      <div className="gallery-header">
        <div className="gallery-header-content">
          <h1>Gallery</h1>
          <p>
            Explore photos from our performances, classes, and events
          </p>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="gallery-container">
          {/* Filter Categories */}
          <div className="gallery-categories">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`gallery-category-btn${
                  activeCategory === category ? " active" : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="gallery-grid">
            {filteredItems.map((item) => (
              <div className="gallery-card" key={item.id}>
                <div className="gallery-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="gallery-image"
                  />
                  <div className="gallery-overlay">
                    <div className="gallery-overlay-content">
                      <h3>{item.title}</h3>
                      <p>{item.category}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="gallery-cta">
        <div className="gallery-cta-content">
          <h2>Be Part of Our Next Photo Shoot</h2>
          <p>
            Join our classes and performances to be featured in our gallery. Everyone has a chance to shine!
          </p>
          <a href="/classes" className="gallery-cta-btn">
            View Classes
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
