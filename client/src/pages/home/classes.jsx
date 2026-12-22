import React from "react";
import Navbar from "../../components/navbar/NavbarHome";
import SocialBar from "../../components/home/Socialbar";
import Footer from "../../components/footer/Footer";
import "./css/Classes.css";

const danceClasses = [
  {
    id: 1,
    name: "Hip-Hop Fundamentals",
    description: "Learn the foundations of hip-hop dance with an emphasis on rhythm, groove, and self-expression.",
    level: "Beginner",
    duration: "60 min",
    days: "Monday, Wednesday",
    time: "6:00 PM",
    instructor: "Michael Johnson"
  },
  {
    id: 2,
    name: "Contemporary Ballet",
    description: "A fusion of classical ballet technique with contemporary movement styles for a dynamic dance experience.",
    level: "Intermediate",
    duration: "75 min",
    days: "Tuesday, Thursday",
    time: "5:30 PM",
    instructor: "Sarah Williams"
  },
  {
    id: 3,
    name: "Jazz Funk",
    description: "High-energy class combining jazz technique with funk-style movements and commercial choreography.",
    level: "All Levels",
    duration: "60 min",
    days: "Friday",
    time: "7:00 PM",
    instructor: "Diana Rodriguez"
  },
  {
    id: 4,
    name: "Breaking & Street Styles",
    description: "Learn breaking, popping, locking and various street dance styles in this dynamic class.",
    level: "Beginner/Intermediate",
    duration: "90 min",
    days: "Saturday",
    time: "1:00 PM",
    instructor: "Alex Chen"
  },
  {
    id: 5,
    name: "Dance Fitness",
    description: "A high-energy workout combining dance moves with fitness exercises for a full-body experience.",
    level: "All Levels",
    duration: "45 min",
    days: "Monday, Wednesday, Friday",
    time: "12:00 PM",
    instructor: "Jasmine Taylor"
  },
  {
    id: 6,
    name: "Kids Dance (Ages 5-8)",
    description: "A fun introduction to dance for children focusing on coordination, rhythm, and creativity.",
    level: "Children",
    duration: "45 min",
    days: "Saturday",
    time: "10:00 AM",
    instructor: "Emma Wilson"
  }
];

const Classes = () => (
  <div className="classes-root">
    <Navbar />
    <SocialBar />

    {/* Header */}
    <div className="classes-header">
      <div className="classes-header-content">
        <h1>Our Classes</h1>
        <p>
          Discover our wide range of dance and fitness classes for all ages and skill levels
        </p>
      </div>
    </div>

    {/* Classes List */}
    <section className="classes-section">
      <div className="classes-list">
        {danceClasses.map((danceClass) => (
          <div className="class-card" key={danceClass.id}>
            <div className="class-card-bar" />
            <div className="class-card-content">
              <h3>{danceClass.name}</h3>
              <p className="class-description">{danceClass.description}</p>
              <div className="class-details">
                <div>
                  <span className="detail-label">Level:</span>
                  <span>{danceClass.level}</span>
                </div>
                <div>
                  <span className="detail-label">Duration:</span>
                  <span>{danceClass.duration}</span>
                </div>
                <div>
                  <span className="detail-label">Days:</span>
                  <span>{danceClass.days}</span>
                </div>
                <div>
                  <span className="detail-label">Time:</span>
                  <span>{danceClass.time}</span>
                </div>
                <div>
                  <span className="detail-label">Instructor:</span>
                  <span>{danceClass.instructor}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Call to Action */}
    <section className="classes-cta">
      <div className="cta-content">
        <h2>Ready to Start Dancing?</h2>
        <p>
          Join our community of dancers and discover the joy of movement. Contact us to schedule your first class today!
        </p>
        <a href="/#contact" className="cta-btn">
          Contact Us
        </a>
      </div>
    </section>
    <Footer />
  </div>
);

export default Classes;
