import React from "react";
import Footer from "../../components/footer/Footer";
import DiscoverMore from "../../components/home/DiscoverMore";
import Features from "../../components/home/Features";
import BackgroundCarousel from "../../components/home/BackgroundCarousel";
import NavbarHome from "../../components/navbar/NavbarHome";
import AboutSection from "../../components/home/AboutSection";
import SocialBar from "../../components/home/Socialbar";
import BackToTopButton from "../../components/home/BackToTopButton";

import '../../index.css'; // or the correct path to your CSS file

const HomePage = () => (
  <div>
    <NavbarHome />
    <SocialBar />
    <BackgroundCarousel />
    <AboutSection />
    <Features />
    <DiscoverMore />
    <BackToTopButton />
    <Footer />
  </div>
);

export default HomePage;

