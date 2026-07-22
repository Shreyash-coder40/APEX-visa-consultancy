import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, Sparkles, ArrowUpRight, Clock, DollarSign, GraduationCap, Play, Pause } from 'lucide-react';

const COUNTRIES = [
  {
    id: 'canada',
    name: 'Canada',
    subtitle: 'Post-Graduate Work Permit & PR Pathway',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF0HZ2rttLvnuweKegP0XdaNXcCqdlu9EdHLzbedoIYNblsVONGm05Gro&s=10',
    badge: 'Top Choice 2026',
    stats: {
      timeline: '3 - 4 Weeks',
      funds: '$20,635 CAD GIC',
      pgwp: 'Up to 3 Years'
    },
    highlights: [
      'Parallel Admission & Visa Checklists',
      'Guaranteed GIC & Medical Panel Tracking',
      'Spousal Open Work Permit Guidance',
      'High first-attempt approval rate via SOP review'
    ],
    popularCourses: ['MSc Data Science', 'MBA Health Administration', 'Cybersecurity Diploma']
  },
  {
    id: 'australia',
    name: 'Australia',
    subtitle: 'Subclass 500 Fast-Track & Regional Points',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/University_of_Sydney_Main_Quadrangle.jpg/330px-University_of_Sydney_Main_Quadrangle.jpg',
    badge: 'High Earning Potential',
    stats: {
      timeline: '2 - 5 Weeks',
      funds: '$29,710 AUD Living',
      pgwp: '2 to 4 Years Post-Study'
    },
    highlights: [
      'GS (Genuine Student) Requirement Audit',
      'Direct CoE (Confirmation of Enrolment) Expedited',
      'OSHC Health Cover & Biometrics Scheduling',
      'Regional scholarship and PR pathways tracking'
    ],
    popularCourses: ['Master of IT', 'Nursing & Healthcare', 'Mining Engineering']
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    subtitle: 'Russell Group Admissions & Graduate Route',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLvM2azY1sk5lPGiFCx9-buiM1xdDtSIc3Yb48Du0gZAPrS4eg3Y9U1TE&s=10',
    badge: '1-Year Master’s',
    stats: {
      timeline: '15 Working Days',
      funds: '£1,334 / Month (London)',
      pgwp: '2-Year Graduate Route'
    },
    highlights: [
      'CAS (Confirmation of Acceptance) Verification',
      'IHS (Immigration Health Surcharge) Computation',
      'Credibility Interview Prep & Mock Sessions',
      'Fast 1-year postgraduate degree structure'
    ],
    popularCourses: ['MSc Artificial Intelligence', 'LLM International Law', 'Finance & Banking']
  },
  {
    id: 'usa',
    name: 'United States',
    subtitle: 'F-1 Visa STEM OPT (36 Months Work Authorization)',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6eKj-PE9w1V35Hep7qE4GV1jTVbIhZnRHVXIa2g5XsuQNP1-uEecAdT4&s=10',
    badge: 'STEM Excellence',
    stats: {
      timeline: '3 - 6 Weeks',
      funds: 'I-20 Verified Amount',
      pgwp: '3 Years STEM OPT'
    },
    highlights: [
      'SEVIS I-901 Fee & DS-160 Filing Assistant',
      '1-on-1 US Embassy Consular Interview Coaching',
      'CPT & OPT Work Authorization Roadmap',
      'Ivy League & Top-50 Public University matching'
    ],
    popularCourses: ['Computer Science', 'Quantitative Finance', 'Biotech Engineering']
  },
  {
    id: 'germany',
    name: 'Germany',
    subtitle: 'Tuition-Free Universities & 18-Month Job Seeker Visa',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1000&q=80',
    badge: 'Zero Tuition Option',
    stats: {
      timeline: '4 - 8 Weeks',
      funds: '€11,208 Blocked Account',
      pgwp: '18 Months Job Seeker'
    },
    highlights: [
      'APS Certificate & Blocked Account Setup',
      'Public & Private University Direct Admissions',
      'English-Taught Master’s Program Filtering',
      'EU Blue Card post-study transition support'
    ],
    popularCourses: ['Automotive Engineering', 'Mechatronics', 'Renewable Energy']
  }
];

export default function CountryCarousel({ onOpenModal }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COUNTRIES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + COUNTRIES.length) % COUNTRIES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % COUNTRIES.length);
  };

  const currentCountry = COUNTRIES[activeIndex];

  return (
    <section id="destinations" style={{ padding: '120px 0', background: '#0f172a', color: '#ffffff', position: 'relative', overflow: 'hidden' }}>
      {/* Dynamic Cinematic Background Layer clearly visible with crisp definition */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      >
        {COUNTRIES.map((country, idx) => (
          <div
            key={country.id}
            style={{
              position: 'absolute',
              top: '-5%',
              left: '-5%',
              width: '110%',
              height: '110%',
              backgroundImage: `url(${country.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(1.5px) brightness(0.85) saturate(1.15)',
              opacity: idx === activeIndex ? 1 : 0,
              transform: idx === activeIndex ? 'scale(1.05)' : 'scale(1.12)',
              transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 10s ease-out'
            }}
          />
        ))}
        {/* Top, Bottom, and Gentle Vignette Overlays for seamless blending while keeping background clearly visible */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '160px', background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.85) 0%, transparent 100%)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '160px', background: 'linear-gradient(to top, rgba(15, 23, 42, 0.85) 0%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(15, 23, 42, 0.15) 0%, rgba(15, 23, 42, 0.58) 100%)' }} />
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '36px' : '50px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(0, 102, 255, 0.2)', color: '#60a5fa', border: '1px solid rgba(0, 102, 255, 0.4)', padding: '6px 18px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: '800', letterSpacing: '0.08em', marginBottom: '16px', textTransform: 'uppercase' }}>
            • GLOBAL DESTINATION ENGINE
          </div>
          <h2 style={{ fontSize: isMobile ? '2.1rem' : '2.8rem', fontWeight: '800', color: '#ffffff', fontFamily: 'Outfit, sans-serif', lineHeight: '1.2' }}>
            Where Do You Want To Study?
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: isMobile ? '0.98rem' : '1.1rem', maxWidth: '640px', margin: '14px auto 0', lineHeight: '1.6' }}>
            Our Dual-Track Application System automatically loads specific immigration requirements for every target country. Explore our top 2026 study abroad tracks below.
          </p>
        </div>

        {/* Carousel Controls Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginBottom: isMobile ? '20px' : '30px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              onClick={handlePrev}
              style={{
                width: isMobile ? '42px' : '48px',
                height: isMobile ? '42px' : '48px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.background = '#0066ff'}
              onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            >
              <ChevronLeft size={isMobile ? 20 : 24} />
            </button>
            <button 
              onClick={handleNext}
              style={{
                width: isMobile ? '42px' : '48px',
                height: isMobile ? '42px' : '48px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              onMouseOver={e => e.currentTarget.style.background = '#0066ff'}
              onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            >
              <ChevronRight size={isMobile ? 20 : 24} />
            </button>
          </div>
        </div>

        {/* 3D Perspective Carousel Track */}
        <div className="carousel-container">
          <div 
            className="carousel-track" 
            style={{ 
              transform: `translateX(-${activeIndex * (isMobile ? 300 : 430)}px)` 
            }}
          >
            {COUNTRIES.map((country, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={country.id}
                  className={`country-card ${isActive ? 'active' : 'inactive'}`}
                  onClick={() => {
                    setActiveIndex(idx);
                  }}
                  style={{ width: isMobile ? '280px' : '400px', border: isActive ? '2px solid #0066ff' : '1px solid rgba(255,255,255,0.1)' }}
                >
                  <img src={country.image} alt={country.name} className="country-bg" />
                  
                  <div className="country-overlay">
                    <div style={{ alignSelf: 'flex-start' }}>
                      <span style={{ background: isActive ? '#0066ff' : 'rgba(255,255,255,0.2)', color: '#ffffff', padding: '5px 14px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', textTransform: 'uppercase' }}>
                        {country.badge}
                      </span>
                    </div>

                    <h3 style={{ fontSize: isMobile ? '1.8rem' : '2.2rem', fontWeight: '800', color: '#fff', marginBottom: '6px', fontFamily: 'Outfit, sans-serif' }}>
                      {country.name}
                    </h3>
                    <p style={{ fontSize: isMobile ? '0.82rem' : '0.9rem', color: '#cbd5e1', marginBottom: isMobile ? '16px' : '20px', lineHeight: '1.4' }}>
                      {country.subtitle}
                    </p>

                    {/* Quick Stats Grid */}
                    <div className="carousel-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', background: 'rgba(15, 23, 42, 0.88)', padding: isMobile ? '10px 8px' : '12px', borderRadius: '14px', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)' }}>
                      <div>
                        <div style={{ fontSize: isMobile ? '0.65rem' : '0.7rem', color: '#94a3b8' }}>Timeline</div>
                        <div style={{ fontSize: isMobile ? '0.78rem' : '0.85rem', fontWeight: '700', color: '#60a5fa', wordBreak: 'break-word' }}>{country.stats.timeline}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: isMobile ? '0.65rem' : '0.7rem', color: '#94a3b8' }}>Min Funds</div>
                        <div style={{ fontSize: isMobile ? '0.78rem' : '0.85rem', fontWeight: '700', color: '#fff', wordBreak: 'break-word' }}>{country.stats.funds}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: isMobile ? '0.65rem' : '0.7rem', color: '#94a3b8' }}>Work Visa</div>
                        <div style={{ fontSize: isMobile ? '0.78rem' : '0.85rem', fontWeight: '700', color: '#10b981', wordBreak: 'break-word' }}>{country.stats.pgwp}</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Country Deep-Dive Detail Panel with High Transparency & Crystal-Clear Text */}
        <div style={{ 
          marginTop: isMobile ? '36px' : '50px', 
          padding: isMobile ? '24px 16px' : '44px', 
          borderRadius: isMobile ? '20px' : '28px', 
          background: 'rgba(11, 17, 32, 0.38)', 
          backdropFilter: 'blur(16px)', 
          border: '1px solid rgba(255, 255, 255, 0.25)', 
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.15)' 
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))', gap: isMobile ? '28px' : '40px', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <span style={{ background: 'rgba(0, 102, 255, 0.35)', color: '#ffffff', padding: '5px 14px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800', border: '1px solid rgba(255,255,255,0.3)', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>FEATURED TRACK</span>
                <span style={{ color: '#60a5fa', fontWeight: '800', fontSize: isMobile ? '1.05rem' : '1.2rem', textShadow: '0 2px 6px rgba(0,0,0,0.85)' }}>{currentCountry.name} Requirements</span>
              </div>
              <h3 style={{ fontSize: isMobile ? '1.85rem' : '2.5rem', fontWeight: '800', marginBottom: '16px', color: '#ffffff', fontFamily: 'Outfit, sans-serif', textShadow: '0 2px 12px rgba(0, 0, 0, 0.9)' }}>
                How We Manage Your {currentCountry.name} Journey
              </h3>
              <p style={{ color: '#ffffff', marginBottom: '24px', fontSize: isMobile ? '0.96rem' : '1.08rem', lineHeight: '1.65', fontWeight: '500', textShadow: '0 1px 6px rgba(0, 0, 0, 0.85)' }}>
                When you choose {currentCountry.name}, our system organizes every step—from your initial university application to final visa processing—into a clear, actionable path.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: isMobile ? '24px' : '32px' }}>
                {currentCountry.highlights.map((point, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: 'rgba(0, 0, 0, 0.35)', padding: '10px 14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.12)' }}>
                    <CheckCircle2 size={18} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: isMobile ? '0.9rem' : '0.96rem', color: '#ffffff', fontWeight: '600', textShadow: '0 1px 4px rgba(0, 0, 0, 0.9)' }}>{point}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <button 
                  onClick={() => onOpenModal(`${currentCountry.name} Application`)}
                  style={{ width: isMobile ? '100%' : 'auto', justifyContent: 'center', padding: isMobile ? '14px 24px' : '16px 36px', fontSize: isMobile ? '0.95rem' : '1.05rem', background: '#0066ff', color: '#ffffff', fontWeight: '800', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.3)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 10px 28px rgba(0, 102, 255, 0.45)', transition: 'transform 0.2s', textShadow: '0 1px 2px rgba(0,0,0,0.4)' }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <span>Start {currentCountry.name} Application</span>
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </div>

            {/* Right Column: Popular Courses & Simulated Checklist Card in Transparent Glassmorphism */}
            <div style={{ background: 'rgba(15, 23, 42, 0.42)', backdropFilter: 'blur(12px)', padding: isMobile ? '20px 16px' : '28px', borderRadius: isMobile ? '16px' : '20px', border: '1px solid rgba(255, 255, 255, 0.22)', boxShadow: '0 15px 35px rgba(0,0,0,0.35)' }}>
              <h4 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: '800', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px', color: '#ffffff', fontFamily: 'Outfit, sans-serif', textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)' }}>
                <GraduationCap size={22} color="#34d399" style={{ flexShrink: 0 }} />
                <span>Top Demand Programs in {currentCountry.name}</span>
              </h4>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {currentCountry.popularCourses.map((course, idx) => (
                  <span key={idx} style={{ background: 'rgba(0, 0, 0, 0.45)', color: '#ffffff', padding: isMobile ? '6px 12px' : '8px 16px', borderRadius: '10px', fontSize: isMobile ? '0.84rem' : '0.92rem', fontWeight: '600', border: '1px solid rgba(255, 255, 255, 0.2)', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                    {course}
                  </span>
                ))}
              </div>

              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.18)', paddingTop: '20px' }}>
                <div style={{ fontSize: '0.82rem', textTransform: 'uppercase', color: '#60a5fa', fontWeight: '800', letterSpacing: '0.08em', marginBottom: '10px', textShadow: '0 1px 4px rgba(0,0,0,0.85)' }}>
                  ⚡ LIVE APPLICATION MILESTONES
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(16, 185, 129, 0.25)', padding: isMobile ? '10px 12px' : '12px 16px', borderRadius: '12px', borderLeft: '4px solid #10b981', border: '1px solid rgba(16, 185, 129, 0.4)', gap: '8px' }}>
                    <span style={{ fontSize: isMobile ? '0.85rem' : '0.92rem', fontWeight: '700', color: '#ffffff', textShadow: '0 1px 4px rgba(0,0,0,0.85)' }}>1. University Admission Offer</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: '800', background: '#10b981', color: '#000000', padding: '3px 8px', borderRadius: '6px', flexShrink: 0 }}>VERIFIED</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(0, 102, 255, 0.28)', padding: isMobile ? '10px 12px' : '12px 16px', borderRadius: '12px', borderLeft: '4px solid #0066ff', border: '1px solid rgba(0, 102, 255, 0.45)', gap: '8px' }}>
                    <span style={{ fontSize: isMobile ? '0.85rem' : '0.92rem', fontWeight: '700', color: '#ffffff', textShadow: '0 1px 4px rgba(0,0,0,0.85)' }}>2. Visa & Financial Guidance</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: '800', background: 'rgba(0, 102, 255, 0.45)', color: '#ffffff', padding: '3px 8px', borderRadius: '6px', border: '1px solid #60a5fa', flexShrink: 0 }}>FAST-TRACK</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
