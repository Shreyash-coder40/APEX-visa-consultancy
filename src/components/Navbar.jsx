import React, { useState, useEffect } from 'react';
import { Globe, Phone, Mail, Clock, ArrowRight, Menu, X, Sparkles, ShieldCheck } from 'lucide-react';

export default function Navbar({ onOpenModal, onOpenAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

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
        position: 'sticky', 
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
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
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

            {/* Desktop Navigation Links (Tighter 6px 11px padding & 0.85rem font to ensure zero cutoff) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="desktop-links">
              {[
                { label: 'Home', href: '#', isScrollTop: true },
                { label: 'About Us', href: '#about' },
                { label: 'Visa Services', href: '#services' },
                { label: 'Countries', href: '#destinations' },
              ].map((item, idx) => (
                <a 
                  key={idx}
                  href={item.href} 
                  onClick={item.isScrollTop ? () => window.scrollTo({top: 0, behavior: 'smooth'}) : undefined} 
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
              ))}

              {/* Student Journey (Compact Feature Chip) */}
              <a 
                href="#roadmap" 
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
                { label: 'Success Stories', href: '#faq-testimonials' },
                { label: 'Contact Us', href: '#contact' }
              ].map((item, idx) => {
                const realIdx = idx + 10;
                return (
                  <a 
                    key={realIdx}
                    href={item.href} 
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
              })}
            </div>

            {/* CTA Button & Mobile Hamburger (Sleek, compact padding so it fits completely within bounds) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '10px', flexShrink: 0 }}>
              {onOpenAdmin && (
                <button
                  onClick={onOpenAdmin}
                  className="desktop-links"
                  style={{
                    background: '#f8fafc',
                    color: '#0f172a',
                    border: '1px solid #cbd5e1',
                    padding: '8px 14px',
                    borderRadius: '999px',
                    fontWeight: '700',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    transition: 'all 0.2s'
                  }}
                  title="Staff & Admin CRM Access"
                >
                  <ShieldCheck size={14} color="#0066ff" />
                  <span>CRM Admin</span>
                </button>
              )}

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
              {[
                { label: 'Home', href: '#', isScrollTop: true },
                { label: 'About Us', href: '#about' },
                { label: 'Visa Services', href: '#services' },
                { label: 'Countries', href: '#destinations' },
              ].map((item, idx) => (
                <a 
                  key={idx}
                  href={item.href} 
                  onClick={() => { if(item.isScrollTop) window.scrollTo({top: 0, behavior: 'smooth'}); setMobileMenuOpen(false); }} 
                  style={{ color: '#0f172a', textDecoration: 'none', fontWeight: '700', fontSize: '0.95rem', padding: '9px 14px', borderRadius: '10px', transition: 'background 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.background = '#f8fafc'}
                  onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                >
                  {item.label}
                </a>
              ))}

              <a 
                href="#roadmap" 
                onClick={() => setMobileMenuOpen(false)} 
                style={{ color: '#0066ff', textDecoration: 'none', fontWeight: '700', fontSize: '0.95rem', padding: '9px 14px', borderRadius: '10px', background: '#eff6ff', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Sparkles size={16} />
                <span>Student Journey</span>
              </a>

              {[
                { label: 'Success Stories', href: '#faq-testimonials' },
                { label: 'Contact Us', href: '#contact' }
              ].map((item, idx) => (
                <a 
                  key={idx}
                  href={item.href} 
                  onClick={() => setMobileMenuOpen(false)} 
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
