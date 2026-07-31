import React, { useState, useEffect } from 'react';
import { Globe, Phone, Mail, Clock, ArrowRight, Menu, X, Sparkles, ShieldCheck, ChevronDown, MapPin } from 'lucide-react';

export default function Navbar({ onOpenModal, currentView, setCurrentView }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [countriesDropdownOpen, setCountriesDropdownOpen] = useState(false);

  const handleNavigate = (e, targetId) => {
    e.preventDefault();
    if (setCurrentView) {
      setCurrentView({ type: 'home' });
    }
    setTimeout(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 100);
  };

  const COUNTRIES = [
    { id: 'USA', name: 'USA', desc: 'Top tech & business' },
    { id: 'Canada', name: 'Canada', desc: 'PR & PGWP friendly' },
    { id: 'Australia', name: 'Australia', desc: 'High living standards' },
    { id: 'UK', name: 'UK', desc: 'Intensive 1-yr Masters' },
    { id: 'Germany', name: 'Germany', desc: 'Zero tuition options' },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header 
      style={{ 
        position: 'fixed', 
        top: 0, 
        zIndex: 1000, 
        width: '100%', 
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        paddingTop: (!isMobile && scrolled) ? '10px' : '0px'
      }}
    >
      {/* 1. TOP AUTHORITATIVE CONTACT & STATUS BAR (Hidden on mobile) */}
      {(!isMobile && !scrolled) && (
        <div 
          style={{ 
            background: '#0b1120', 
            color: '#cbd5e1', 
            padding: '8px 0', 
            fontSize: '0.78rem', 
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            transition: 'all 0.3s ease'
          }}
        >
          <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            
            {/* Left: Live Status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '3px 9px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '700', color: '#34d399', whiteSpace: 'nowrap' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981', display: 'inline-block' }}></span>
                <span>Live Consultation Open</span>
              </div>
            </div>

            {/* Right: Trust Badge & Social Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', whiteSpace: 'nowrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '0.74rem', fontWeight: '600', marginRight: '2px' }}>
                <ShieldCheck size={14} color="#38bdf8" />
                <span>ICCRC Partner</span>
              </div>
              <div style={{ height: '13px', width: '1px', background: 'rgba(255,255,255,0.15)' }}></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {['FB', 'IG', 'X', 'LI', 'YT'].map((platform) => (
                  <a 
                    key={platform}
                    href="#" 
                    style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.74rem', fontWeight: '700', transition: 'all 0.2s', padding: '2px 4px' }} 
                    onMouseOver={e => { e.target.style.color = '#38bdf8'; e.target.style.transform = 'translateY(-1px)'; }} 
                    onMouseOut={e => { e.target.style.color = '#cbd5e1'; e.target.style.transform = 'translateY(0)'; }}
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. MAIN NAVIGATION BAR (Ultra-compact & tailored typography so CTA button NEVER cuts off) */}
      <div 
        style={{
          width: (!isMobile && scrolled) ? 'calc(100% - 24px)' : '100%',
          maxWidth: (!isMobile && scrolled) ? '1360px' : '100%',
          margin: (!isMobile && scrolled) ? '0 auto' : '0',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <nav 
          style={{
            background: scrolled ? 'rgba(255, 255, 255, 0.96)' : '#ffffff',
            backdropFilter: scrolled ? 'blur(20px)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
            borderRadius: (!isMobile && scrolled) ? '20px' : '0px',
            border: (!isMobile && scrolled) ? '1px solid rgba(255, 255, 255, 0.8)' : 'none',
            borderBottom: scrolled ? '1px solid #e2e8f0' : '1px solid #f1f5f9',
            boxShadow: scrolled ? '0 10px 30px rgba(15, 23, 42, 0.08)' : '0 2px 12px rgba(15, 23, 42, 0.02)',
            padding: isMobile ? '12px 16px' : (scrolled ? '10px 20px' : '14px 24px'),
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            boxSizing: 'border-box'
          }}
        >
          <div style={{ maxWidth: (!isMobile && scrolled) ? '100%' : '1360px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: isMobile ? '10px' : '12px', width: '100%', boxSizing: 'border-box' }}>
            
            {/* Brand Logo (Sleek and compact so it leaves ample space) */}
            <div 
              style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '10px', cursor: 'pointer', flexShrink: 0 }} 
              onClick={() => {
                setCurrentView({ type: 'home' });
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
            >
              <div 
                style={{ 
                  width: isMobile ? '36px' : (scrolled ? '38px' : '40px'), 
                  height: isMobile ? '36px' : (scrolled ? '38px' : '40px'), 
                  borderRadius: '10px', 
                  background: 'linear-gradient(135deg, #0052ff 0%, #007aff 50%, #00c6ff 100%)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: '0 6px 14px rgba(0, 102, 255, 0.28)',
                  border: '1.5px solid rgba(255, 255, 255, 0.4)',
                  flexShrink: 0
                }}
              >
                <Globe size={isMobile ? 19 : (scrolled ? 20 : 22)} color="#ffffff" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', lineHeight: '1' }}>
                  <span style={{ fontSize: isMobile ? '1.24rem' : (scrolled ? '1.32rem' : '1.42rem'), fontWeight: '800', letterSpacing: '-0.04em', color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>
                    Apex
                  </span>
                  <span style={{ fontSize: isMobile ? '1.24rem' : (scrolled ? '1.32rem' : '1.42rem'), fontWeight: '800', letterSpacing: '-0.04em', color: '#0066ff', fontFamily: 'Outfit, sans-serif' }}>
                    Visa
                  </span>
                </div>
                <span style={{ fontSize: isMobile ? '0.56rem' : '0.58rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#64748b', fontWeight: '800', display: 'block', marginTop: '1px' }}>
                  Immigration Solutions
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="desktop-links">
              {[
                { label: 'Home', targetId: 'home' },
                { label: 'About Us', targetId: 'about' },
                { label: 'Visa Services', targetId: 'services' }
              ].map((item, idx) => {
                return (
                  <a 
                    key={idx}
                    href={`#${item.targetId}`} 
                    onClick={(e) => handleNavigate(e, item.targetId)}
                    onMouseEnter={() => setHoveredLink(idx)}
                    onMouseLeave={() => setHoveredLink(null)}
                    style={{ 
                      color: hoveredLink === idx ? '#0066ff' : '#1e293b', 
                      background: hoveredLink === idx ? 'rgba(0, 102, 255, 0.07)' : 'transparent',
                      textDecoration: 'none', 
                      fontWeight: '600', 
                      fontSize: '0.85rem', 
                      whiteSpace: 'nowrap', 
                      transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)', 
                      padding: '6px 11px',
                      borderRadius: '999px',
                      position: 'relative'
                    }}
                  >
                    {item.label}
                  </a>
                );
              })}

              {/* Countries Dropdown */}
              <div 
                style={{ position: 'relative' }}
                onMouseEnter={() => { setHoveredLink('countries'); setCountriesDropdownOpen(true); }}
                onMouseLeave={() => { setHoveredLink(null); setCountriesDropdownOpen(false); }}
              >
                <div 
                  style={{
                    color: hoveredLink === 'countries' || currentView?.type === 'country' ? '#0066ff' : '#1e293b', 
                    background: hoveredLink === 'countries' || currentView?.type === 'country' ? 'rgba(0, 102, 255, 0.07)' : 'transparent',
                    fontWeight: '600', 
                    fontSize: '0.85rem', 
                    whiteSpace: 'nowrap', 
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)', 
                    padding: '6px 11px',
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Countries
                  <ChevronDown size={14} style={{ transform: countriesDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
                </div>

                {/* Dropdown Menu Wrapper (Bridge) */}
                {countriesDropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    paddingTop: '8px',
                    zIndex: 50
                  }}>
                    <div style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '16px',
                      boxShadow: '0 20px 40px rgba(15, 23, 42, 0.1)',
                      width: '240px',
                      padding: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      animation: 'fadeInUp 0.2s ease forwards'
                    }}>
                      {COUNTRIES.map(c => (
                        <div 
                          key={c.id}
                          onClick={() => {
                            setCurrentView({ type: 'country', id: c.id });
                            setCountriesDropdownOpen(false);
                          }}
                          style={{
                            padding: '10px 12px',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            background: currentView?.id === c.id ? '#f0f7ff' : 'transparent',
                            transition: 'background 0.2s ease'
                          }}
                          onMouseOver={e => e.currentTarget.style.background = '#f8fafc'}
                          onMouseOut={e => e.currentTarget.style.background = currentView?.id === c.id ? '#f0f7ff' : 'transparent'}
                        >
                          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0066ff' }}>
                            <MapPin size={16} />
                          </div>
                          <div>
                            <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#0f172a' }}>{c.name}</div>
                            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{c.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Student Journey (Compact Feature Chip) */}
              <a 
                href="#roadmap" 
                onClick={(e) => handleNavigate(e, 'roadmap')}
                style={{ 
                  color: '#0066ff', 
                  textDecoration: 'none', 
                  fontWeight: '700', 
                  fontSize: '0.82rem', 
                  whiteSpace: 'nowrap', 
                  background: 'linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%)', 
                  border: '1px solid #bfdbfe', 
                  padding: '5px 12px', 
                  borderRadius: '999px', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '5px', 
                  margin: '0 2px',
                  boxShadow: '0 2px 8px rgba(0, 102, 255, 0.08)',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseOver={e => { 
                  e.currentTarget.style.background = 'linear-gradient(135deg, #0066ff 0%, #2563eb 100%)'; 
                  e.currentTarget.style.color = '#ffffff'; 
                  e.currentTarget.style.borderColor = '#0066ff';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 102, 255, 0.28)';
                }}
                onMouseOut={e => { 
                  e.currentTarget.style.background = 'linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%)'; 
                  e.currentTarget.style.color = '#0066ff'; 
                  e.currentTarget.style.borderColor = '#bfdbfe';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 102, 255, 0.08)';
                }}
              >
                <Sparkles size={13} className="animate-pulse" />
                <span>Student Journey</span>
              </a>

              {[
                { label: 'Success Stories', targetId: 'faq-testimonials' },
                { label: 'Contact Us', targetId: 'contact' }
              ].map((item, idx) => {
                const realIdx = idx + 10;
                return (
                  <a 
                    key={realIdx}
                    href={`#${item.targetId}`} 
                    onClick={(e) => handleNavigate(e, item.targetId)}
                    onMouseEnter={() => setHoveredLink(realIdx)}
                    onMouseLeave={() => setHoveredLink(null)}
                      style={{ 
                        color: hoveredLink === realIdx ? '#0066ff' : '#1e293b', 
                        background: hoveredLink === realIdx ? 'rgba(0, 102, 255, 0.07)' : 'transparent',
                        textDecoration: 'none', 
                        fontWeight: '600', 
                        fontSize: '0.85rem', 
                        whiteSpace: 'nowrap', 
                        transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)', 
                        padding: '6px 11px',
                        borderRadius: '999px'
                      }}
                    >
                      {item.label}
                    </a>
                  );
                })
              }
            </div>

            {/* CTA Button & Mobile Hamburger (Sleek, compact padding so it fits completely within bounds) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '12px', flexShrink: 0 }}>
              <button 
                onClick={() => onOpenModal('Free Eligibility Check')} 
                className="desktop-cta"
                style={{ 
                  background: 'linear-gradient(135deg, #0066ff 0%, #1d4ed8 100%)', 
                  color: '#ffffff', 
                  border: 'none', 
                  padding: isMobile ? '8px 14px' : (scrolled ? '9px 18px' : '10px 20px'), 
                  borderRadius: '999px', 
                  fontWeight: '700', 
                  fontSize: isMobile ? '0.80rem' : '0.85rem', 
                  whiteSpace: 'nowrap',
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  cursor: 'pointer',
                  boxShadow: '0 6px 18px -4px rgba(0, 102, 255, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  flexShrink: 0
                }}
                onMouseOver={e => { 
                  e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'; 
                  e.currentTarget.style.boxShadow = '0 12px 24px -4px rgba(0, 102, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.35)'; 
                }}
                onMouseOut={e => { 
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'; 
                  e.currentTarget.style.boxShadow = '0 6px 18px -4px rgba(0, 102, 255, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25)'; 
                }}
              >
                <span>Free Eligibility Check</span>
                <ArrowRight size={15} />
              </button>

              {/* Mobile Hamburger Button */}
              <button
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  display: 'none',
                  background: '#f8fafc',
                  border: '1.5px solid #cbd5e1',
                  borderRadius: '10px',
                  padding: '7px',
                  color: '#0f172a',
                  cursor: 'pointer',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                  flexShrink: 0
                }}
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

          </div>

          {/* Mobile Dropdown Drawer */}
          {mobileMenuOpen && (
            <div 
              className="mobile-menu" 
              style={{ 
                marginTop: '12px', 
                paddingTop: '14px', 
                paddingBottom: '8px',
                borderTop: '1px solid #f1f5f9', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '6px'
              }}
            >
              <a 
                href="#" 
                onClick={(e) => { handleNavigate(e, 'home'); setMobileMenuOpen(false); }} 
                style={{ color: '#0f172a', textDecoration: 'none', fontWeight: '700', fontSize: '0.95rem', padding: '9px 14px', borderRadius: '10px', transition: 'background 0.2s' }}
                onMouseOver={e => e.currentTarget.style.background = '#f8fafc'}
                onMouseOut={e => e.currentTarget.style.background = 'transparent'}
              >
                Home
              </a>
              
              <a href="#about" onClick={(e) => { handleNavigate(e, 'about'); setMobileMenuOpen(false); }} style={{ color: '#0f172a', textDecoration: 'none', fontWeight: '700', fontSize: '0.95rem', padding: '9px 14px', borderRadius: '10px' }}>About Us</a>
              <a href="#services" onClick={(e) => { handleNavigate(e, 'services'); setMobileMenuOpen(false); }} style={{ color: '#0f172a', textDecoration: 'none', fontWeight: '700', fontSize: '0.95rem', padding: '9px 14px', borderRadius: '10px' }}>Visa Services</a>

              {/* Mobile Countries List */}
              <div style={{ padding: '9px 14px' }}>
                <div style={{ color: '#0066ff', fontWeight: '800', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '8px' }}>Destinations</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {COUNTRIES.map(c => (
                    <div
                      key={c.id}
                      onClick={() => { setCurrentView({ type: 'country', id: c.id }); setMobileMenuOpen(false); }}
                      style={{
                        background: currentView?.id === c.id ? '#0066ff' : '#f8fafc',
                        color: currentView?.id === c.id ? '#ffffff' : '#0f172a',
                        padding: '10px',
                        borderRadius: '10px',
                        fontSize: '0.9rem',
                        fontWeight: '700',
                        cursor: 'pointer',
                        textAlign: 'center'
                      }}
                    >
                      {c.name}
                    </div>
                  ))}
                </div>
              </div>

              <a 
                href="#roadmap" 
                onClick={(e) => { handleNavigate(e, 'roadmap'); setMobileMenuOpen(false); }} 
                style={{ color: '#0066ff', textDecoration: 'none', fontWeight: '700', fontSize: '0.95rem', padding: '9px 14px', borderRadius: '10px', background: '#eff6ff', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Sparkles size={16} />
                <span>Student Journey</span>
              </a>

              {[
                { label: 'Success Stories', targetId: 'faq-testimonials' },
                { label: 'Contact Us', targetId: 'contact' }
              ].map((item, idx) => (
                <a 
                  key={idx}
                  href={`#${item.targetId}`} 
                  onClick={(e) => { handleNavigate(e, item.targetId); setMobileMenuOpen(false); }} 
                  style={{ color: '#475569', textDecoration: 'none', fontWeight: '600', fontSize: '0.95rem', padding: '9px 14px', borderRadius: '10px', transition: 'background 0.2s' }}
                    onMouseOver={e => e.currentTarget.style.background = '#f8fafc'}
                    onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                  >
                    {item.label}
                </a>
              ))}

              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenModal('Free Eligibility Check'); }} 
                style={{ 
                  background: 'linear-gradient(135deg, #0066ff 0%, #1d4ed8 100%)', 
                  color: '#fff', 
                  border: 'none', 
                  padding: '12px 20px', 
                  borderRadius: '999px', 
                  fontWeight: '700', 
                  fontSize: '0.92rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  gap: '8px', 
                  cursor: 'pointer',
                  boxShadow: '0 8px 24px -4px rgba(0, 102, 255, 0.45)',
                  marginTop: '8px'
                }}
              >
                <span>Free Eligibility Check</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
