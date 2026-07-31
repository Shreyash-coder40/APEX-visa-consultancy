import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyChooseUs from './components/WhyChooseUs';
import ServicesSection from './components/ServicesSection';
import ProcessRoadmap from './components/ProcessRoadmap';
import CountryCarousel from './components/CountryCarousel';
import CoachingSection from './components/CoachingSection';
import InteractiveCalculator from './components/InteractiveCalculator';
import BlogSection from './components/BlogSection';
import TestimonialsFAQ from './components/TestimonialsFAQ';
import Footer from './components/Footer';
import LeadCaptureModal from './components/LeadCaptureModal';
import CountryDetails from './components/CountryDetails';
import './index.css';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInterest, setModalInterest] = useState('');
  const [currentView, setCurrentView] = useState({ type: 'home' }); // { type: 'home' | 'country', id?: string }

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
      <Navbar onOpenModal={handleOpenModal} currentView={currentView} setCurrentView={setCurrentView} />

      {currentView.type === 'home' ? (
        <>
          {/* Main Content Sections ordered to match ApexVisa design plus interactive features */}
          <main style={{ position: 'relative', zIndex: 10 }}>
        
        {/* 1. ApexVisa Hero Section with floating stats */}
        <div id="home"><HeroSection onOpenModal={handleOpenModal} /></div>

        {/* 2. About ApexVisa (Sydney Stamp) + Why Choose ApexVisa (Animated Counters + Country Badges) */}
        <div id="about"><WhyChooseUs onOpenModal={handleOpenModal} /></div>

        {/* 3. Our Services (Navy 3-card grid) & What We Offer (Light big cards) */}
        <div id="services"><ServicesSection onOpenModal={handleOpenModal} /></div>

        {/* 4. Animated Curved Arch Bridge Student Journey (Steps 1 to 7) */}
        <div id="roadmap"><ProcessRoadmap onOpenModal={handleOpenModal} /></div>

        {/* 5. Country Carousel with Dynamic Background Image Cross-Fade */}
        <div id="destinations"><CountryCarousel onOpenModal={handleOpenModal} /></div>

        {/* 6. Interactive Calculator & Coaching */}
        <InteractiveCalculator onOpenModal={handleOpenModal} />
        <CoachingSection onOpenModal={handleOpenModal} />

        {/* 7. Blog Section / Latest Insights */}
        <BlogSection onOpenModal={handleOpenModal} />

        {/* 8. Success Stories, Client Voices, Experts, FAQ Accordion & Floating Contact Box */}
        <div id="faq-testimonials"><TestimonialsFAQ onOpenModal={handleOpenModal} /></div>

          </main>
        </>
      ) : (
        <CountryDetails 
          countryId={currentView.id} 
          onBack={() => setCurrentView({ type: 'home' })} 
          onOpenModal={handleOpenModal} 
        />
      )}

      {/* 8. Final CTA Banner & Multi-Column Footer */}
      <Footer onOpenModal={handleOpenModal} setCurrentView={setCurrentView} />

      {/* Interactive Lead Capture Modal */}
      <LeadCaptureModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        initialInterest={modalInterest} 
      />
    </div>
  );
}
