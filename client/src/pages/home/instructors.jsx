import React from "react";
import Navbar from "../../components/navbar/NavbarHome";
import SocialBar from "../../components/home/Socialbar";
import Footer from "../../components/footer/Footer";
import "./css/Instructors.css";

const instructors = [
  {
    id: 1,
    name: "Michael Johnson",
    specialty: "Hip-Hop, Breaking",
    bio: "With over 15 years of experience in hip-hop and breaking, Michael has performed with numerous professional dance companies and toured internationally. His classes focus on building strong foundations while encouraging individual style and creativity.",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    name: "Sarah Williams",
    specialty: "Ballet, Contemporary",
    bio: "Sarah is a classically trained ballerina with a Bachelor's degree in Dance from Juilliard. She has performed with the American Ballet Theatre and teaches a contemporary approach to ballet that emphasizes proper technique and artistic expression.",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Diana Rodriguez",
    specialty: "Jazz, Commercial",
    bio: "Diana's background includes performing in music videos, commercials, and tours with major recording artists. Her classes combine technical jazz training with commercial choreography that prepares dancers for professional opportunities.",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    name: "Alex Chen",
    specialty: "Breaking, Street Styles",
    bio: "Alex is an internationally recognized b-boy who has won numerous battles and competitions. His teaching approach emphasizes the cultural foundations of street dance while developing technical skills and musicality.",
    image: "/placeholder.svg"
  },
  {
    id: 5,
    name: "Jasmine Taylor",
    specialty: "Dance Fitness, Choreography",
    bio: "Jasmine combines her backgrounds in dance and personal training to create dynamic, effective workouts that build strength and endurance while having fun. Her classes welcome participants of all fitness levels.",
    image: "/placeholder.svg"
  },
  {
    id: 6,
    name: "Emma Wilson",
    specialty: "Children's Dance, Creative Movement",
    bio: "Emma specializes in early childhood dance education with a focus on developing coordination, creativity and a love for movement. Her engaging teaching style makes dance accessible and fun for the youngest dancers.",
    image: "/placeholder.svg"
  }
];

const Instructors = () => (
  <div className="instructors-root">
    <Navbar />
    <SocialBar />

    {/* Header */}
    <div className="instructors-header">
      <div className="instructors-header-content">
        <h1>Our Instructors</h1>
        <p>
          Meet our talented team of professional instructors who are passionate about sharing their knowledge and love for dance.
        </p>
      </div>
    </div>

    {/* Instructors Grid */}
    <section className="instructors-section">
      <div className="instructors-grid">
        {instructors.map((instructor) => (
          <div className="instructor-card" key={instructor.id}>
            <div
              className="instructor-image"
              style={{ backgroundImage: `url(${instructor.image})` }}
              aria-label={instructor.name}
            />
            <div className="instructor-info">
              <h3>{instructor.name}</h3>
              <p className="instructor-specialty">{instructor.specialty}</p>
              <p className="instructor-bio">{instructor.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Join Our Team Section */}
    <section className="instructors-cta">
      <div className="instructors-cta-content">
        <h2>Join Our Teaching Team</h2>
        <p>
          Are you a passionate dance instructor looking to share your expertise? We're always interested in meeting talented teachers who can bring new energy to our studio.
        </p>
        <a
          href="/#contact"
          className="instructors-cta-btn"
        >
          Contact Us
        </a>
      </div>
    </section>


    <Footer />
  </div>
);

export default Instructors;
