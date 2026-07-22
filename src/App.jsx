import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyChooseUs from './components/WhyChooseUs';
import ServicesSection from './components/ServicesSection';
import ProcessRoadmap from './components/ProcessRoadmap';
import CountryCarousel from './components/CountryCarousel';
import CoachingSection from './components/CoachingSection';
import InteractiveCalculator from './components/InteractiveCalculator';
import TestimonialsFAQ from './components/TestimonialsFAQ';
import Footer from './components/Footer';
import LeadCaptureModal from './components/LeadCaptureModal';
import './index.css';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInterest, setModalInterest] = useState('');

  const handleOpenModal = (interest = '') => {
    setModalInterest(interest);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalInterest('');
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden', background: 'linear-gradient(180deg, #f0f7ff 0%, #e8f3ff 50%, #f0f7ff 100%)', color: '#0f172a' }}>
      
      {/* Main Navigation (Top Contact Info Bar + White Header exact to ApexVisa) */}
      <Navbar onOpenModal={handleOpenModal} />

      {/* Main Content Sections ordered to match ApexVisa design plus interactive features */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        
        {/* 1. ApexVisa Hero Section with floating stats */}
        <HeroSection onOpenModal={handleOpenModal} />

        {/* 2. About ApexVisa (Sydney Stamp) + Why Choose ApexVisa (Animated Counters + Country Badges) */}
        <WhyChooseUs onOpenModal={handleOpenModal} />

        {/* 3. Our Services (Navy 3-card grid) & What We Offer (Light big cards) */}
        <ServicesSection onOpenModal={handleOpenModal} />

        {/* 4. Animated Curved Arch Bridge Student Journey (Steps 1 to 7) */}
        <ProcessRoadmap onOpenModal={handleOpenModal} />

        {/* 5. Country Carousel with Dynamic Background Image Cross-Fade */}
        <CountryCarousel onOpenModal={handleOpenModal} />

        {/* 6. Interactive Calculator & Coaching */}
        <InteractiveCalculator onOpenModal={handleOpenModal} />
        <CoachingSection onOpenModal={handleOpenModal} />

        {/* 7. Success Stories, Client Voices, Experts, FAQ Accordion & Floating Contact Box */}
        <TestimonialsFAQ onOpenModal={handleOpenModal} />

      </main>

      {/* 8. Final CTA Banner & Multi-Column Footer */}
      <Footer onOpenModal={handleOpenModal} />

      {/* Interactive Lead Capture Modal */}
      <LeadCaptureModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        initialInterest={modalInterest} 
      />
    </div>
  );
}
