import React, { useState } from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import TrustpilotSection from "./TrustpilotSection";
import ServicesSection from "./ServicesSection";
import TestimonialsSection from "./TestimonialsSection";
import FooterBadges from "./FooterBadges";
import ChatWidget from "./ChatWidget";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <TrustpilotSection />
      <ServicesSection />
      <TestimonialsSection />
      <FooterBadges />
      <ChatWidget />
    </div>
  );
};

export default Homepage;