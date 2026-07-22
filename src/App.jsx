import React, { useState, useEffect } from 'react';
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
import AdminPortal from './components/admin/AdminPortal';
import { Shield, ArrowRight } from 'lucide-react';
import './index.css';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInterest, setModalInterest] = useState('');
  
  // View mode: 'public' or 'admin'
  const [viewMode, setViewMode] = useState('public');

  useEffect(() => {
    // Check if URL hash starts with #admin or ?admin
    if (window.location.hash === '#admin' || window.location.search.includes('admin=true')) {
      setViewMode('admin');
    }
  }, []);

  const handleOpenModal = (interest = '') => {
    setModalInterest(interest);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalInterest('');
  };

  const switchToAdmin = () => {
    setViewMode('admin');
    window.history.pushState(null, '', '#admin');
    window.scrollTo(0, 0);
  };

  const switchToPublic = () => {
    setViewMode('public');
    window.history.pushState(null, '', window.location.pathname);
    window.scrollTo(0, 0);
  };

  // If in Admin Portal view mode, render Admin Portal
  if (viewMode === 'admin') {
    return <AdminPortal onExitToPublic={switchToPublic} />;
  }

  // Otherwise render Public Marketing Website exact to ApexVisa design
  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden', background: 'linear-gradient(180deg, #f0f7ff 0%, #e8f3ff 50%, #f0f7ff 100%)', color: '#0f172a' }}>
      
      {/* Floating Staff Portal Access Pill (Bottom Right) */}
      <button
        onClick={switchToAdmin}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 999,
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '12px 20px',
          borderRadius: '999px',
          fontWeight: '700',
          fontSize: '0.85rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 10px 25px rgba(15, 23, 42, 0.4)',
          transition: 'all 0.2s'
        }}
        onMouseOver={e => {
          e.currentTarget.style.transform = 'translateY(-3px)';
          e.currentTarget.style.boxShadow = '0 14px 30px rgba(0, 102, 255, 0.45)';
        }}
        onMouseOut={e => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 10px 25px rgba(15, 23, 42, 0.4)';
        }}
      >
        <Shield size={16} color="#60a5fa" />
        <span>⚡ Internal Staff CRM / Admin Portal</span>
        <ArrowRight size={14} />
      </button>

      {/* Main Navigation */}
      <Navbar onOpenModal={handleOpenModal} onOpenAdmin={switchToAdmin} />

      {/* Main Content Sections */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection onOpenModal={handleOpenModal} />
        <WhyChooseUs onOpenModal={handleOpenModal} />
        <ServicesSection onOpenModal={handleOpenModal} />
        <ProcessRoadmap onOpenModal={handleOpenModal} />
        <CountryCarousel onOpenModal={handleOpenModal} />
        <InteractiveCalculator onOpenModal={handleOpenModal} />
        <CoachingSection onOpenModal={handleOpenModal} />
        <TestimonialsFAQ onOpenModal={handleOpenModal} />
      </main>

      {/* Final CTA Banner & Multi-Column Footer */}
      <Footer onOpenModal={handleOpenModal} onOpenAdmin={switchToAdmin} />

      {/* Interactive Lead Capture Modal */}
      <LeadCaptureModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        initialInterest={modalInterest} 
      />
    </div>
  );
}
