import React, { useState } from "react";
import Navbar from "./landing/Navbar";
import HeroSection from "./landing/HeroSection";
import FeatureGrid from "./landing/FeatureGrid";
import SocialProofSection from "./landing/SocialProofSection";
import PricingSection from "./landing/PricingSection";
import LeadCaptureForm from "./landing/LeadCaptureForm";
import Footer from "./landing/Footer";

const Home = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (values: any) => {
    console.log("Form submitted with values:", values);
    setFormSubmitted(true);

    // In a real implementation, you would send this data to your backend
    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <div id="hero" className="pt-20">
        <HeroSection />
      </div>

      {/* Features Section */}
      <div id="features">
        <FeatureGrid />
      </div>

      {/* Social Proof Section */}
      <div id="testimonials">
        <SocialProofSection />
      </div>

      {/* Pricing Section */}
      <div id="pricing">
        <PricingSection />
      </div>

      {/* Lead Capture Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Boost Your SEO?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get a free SEO analysis of your website and discover how our
              platform can help you rank higher on Google.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <LeadCaptureForm
              onSubmit={handleFormSubmit}
              isSubmitted={formSubmitted}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
