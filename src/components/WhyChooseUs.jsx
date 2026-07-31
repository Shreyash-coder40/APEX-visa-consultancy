import React, { useState, useEffect } from 'react';
import { ShieldCheck, Award, ArrowUpRight, CheckCircle2, Globe, Users, TrendingUp, Sparkles } from 'lucide-react';

export default function WhyChooseUs({ onOpenModal }) {
  const [animatedStats, setAnimatedStats] = useState({ success: 0, strategy: 0, speed: 0 });
  const [activeBadgeIndex, setActiveBadgeIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const timer = setTimeout(() => {
      setAnimatedStats({ success: 98, strategy: 21, speed: 64 });
    }, 400);

    const interval = setInterval(() => {
      setActiveBadgeIndex((prev) => (prev + 1) % 6);
    }, 2000);

    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div style={{ background: 'linear-gradient(180deg, #f0f7ff 0%, #e8f3ff 50%, #f0f7ff 100%)', color: '#0f172a', overflowX: 'hidden' }}>
      
      {/* 1. ABOUT APEXVISA SECTION */}
      <section id="about" style={{ padding: isMobile ? '40px 0' : '60px 0', borderBottom: '1px solid #f1f5f9', position: 'relative', overflow: 'hidden' }}>
        
        {/* Exclusive Background Image Layer ONLY for About Us section (`#about`) */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("https://media.istockphoto.com/id/2157020116/photo/view-from-airplane-window-of-the-aircraft-wing-above-cancun-on-the-mexican-coastline.jpg?s=612x612&w=0&k=20&c=NotIXNDDpUrGFnAJQ7xCL5qGFOzT4K36v6bd3tyd5Hc=")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.75,
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(240, 247, 255, 0.6) 0%, rgba(232, 243, 255, 0.55) 50%, rgba(240, 247, 255, 0.65) 100%)',
          pointerEvents: 'none',
          zIndex: 1
        }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '0 18px' : '0 24px', position: 'relative', zIndex: 2 }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.1fr 0.9fr', gap: isMobile ? '32px' : '48px', alignItems: 'center' }}>
            
            {/* Left Collage with Floating Sydney Stamp */}
            <div style={{ position: 'relative', paddingBottom: isMobile ? '24px' : '0px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80" 
                  alt="Happy students discussing study abroad" 
                  style={{ width: '100%', height: isMobile ? '220px' : '280px', objectFit: 'cover', borderRadius: '24px', boxShadow: '0 15px 35px rgba(0,0,0,0.08)' }}
                />
                <img 
                  src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=500&q=80" 
                  alt="Professional consultation" 
                  style={{ width: '100%', height: isMobile ? '220px' : '280px', objectFit: 'cover', borderRadius: '24px', boxShadow: '0 15px 35px rgba(0,0,0,0.08)', marginTop: isMobile ? '0px' : '30px' }}
                />
              </div>

              {/* Floating ApexVisa Sydney Visa Stamp responsive */}
              <div style={{ 
                position: isMobile ? 'relative' : 'absolute', 
                bottom: isMobile ? '0' : '-15px', 
                right: isMobile ? '0' : '40px', 
                marginTop: isMobile ? '16px' : '0',
                background: '#ffffff', 
                padding: isMobile ? '12px 16px' : '14px 20px', 
                borderRadius: '16px', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)', 
                border: '2px dashed #ef4444',
                transform: isMobile ? 'rotate(-1deg)' : 'rotate(-4deg)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                zIndex: 10,
                width: isMobile ? '100%' : 'auto',
                justifyContent: isMobile ? 'center' : 'flex-start'
              }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', fontWeight: '800', fontSize: '1.1rem', flexShrink: 0 }}>
                  ✓
                </div>
                <div>
                  <div style={{ fontSize: '0.70rem', fontWeight: '800', color: '#ef4444', letterSpacing: '0.1em' }}>VISA AUSTRALIA</div>
                  <div style={{ fontSize: isMobile ? '0.95rem' : '1.05rem', fontWeight: '900', color: '#0f172a' }}>SYDNEY • APPROVED</div>
                </div>
              </div>
            </div>

            {/* Right Copy */}
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#0066ff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Award size={18} />
                <span>OUR STORY</span>
              </div>

              <h2 style={{ fontSize: isMobile ? '2.1rem' : '2.6rem', fontWeight: '800', lineHeight: '1.2', color: '#0f172a', marginBottom: '16px', fontFamily: 'Outfit, sans-serif' }}>
                Apex is a well established education consultant
              </h2>

              <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', color: '#475569', lineHeight: '1.7', marginBottom: '16px' }}>
                Working as an authorized representative of various universities in U.K, Ireland, Australia, Canada, New Zealand and USA.
              </p>
              
              <p style={{ fontSize: isMobile ? '0.95rem' : '1.05rem', color: '#475569', lineHeight: '1.7', marginBottom: '24px' }}>
                Established in 2002 with a mission to assist students in India access the best educational facilities abroad. Since inception, Apex has secured admission for more than 1000 students in top colleges abroad and helped many secure scholarships and financial aid.
              </p>

              <div style={{ background: '#f8fafc', borderLeft: '4px solid #0066ff', padding: isMobile ? '16px 18px' : '18px 24px', borderRadius: '12px', marginBottom: '32px' }}>
                <h4 style={{ fontSize: isMobile ? '1.12rem' : '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>
                  Our Core Objective
                </h4>
                <p style={{ fontSize: '0.95rem', color: '#64748b', margin: 0 }}>
                  Apex constantly strives to disseminate comprehensive information related to top universities abroad through our rich database of various colleges and courses, providing complete support facilities to students aspiring to study abroad.
                </p>
              </div>

              <button 
                onClick={() => onOpenModal ? onOpenModal('Start Immigration Journey') : null}
                style={{ 
                  background: '#0066ff', 
                  color: '#fff', 
                  border: 'none', 
                  padding: '16px 32px', 
                  borderRadius: '999px', 
                  fontWeight: '700', 
                  fontSize: '1rem', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  cursor: 'pointer',
                  boxShadow: '0 8px 22px rgba(0, 102, 255, 0.3)',
                  width: isMobile ? '100%' : 'auto',
                  justifyContent: 'center'
                }}
              >
                <span>Start Your Immigration Journey</span>
                <ArrowUpRight size={18} />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 2. WHY CHOOSE APEXVISA & METRIC COUNTERS SECTION */}
      <section id="why-us" style={{ padding: isMobile ? '40px 0' : '60px 0', position: 'relative', overflow: 'hidden', borderTop: '1px solid #bfdbfe' }}>
        
        {/* Exclusive Blurred Background Image */}
        <div style={{
          position: 'absolute',
          inset: '-20px',
          backgroundImage: 'url("https://content.jdmagicbox.com/comp/jamshedpur/m5/0657px657.x657.170905113558.g5m5/catalogue/immigration-xperts-bistupur-jamshedpur-immigration-consultants-sthjp.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(8px) brightness(0.92)',
          opacity: 0.82,
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(232, 243, 255, 0.62) 0%, rgba(240, 247, 255, 0.58) 100%)',
          pointerEvents: 'none',
          zIndex: 1
        }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '0 18px' : '0 24px', position: 'relative', zIndex: 2 }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.1fr', gap: isMobile ? '32px' : '48px', alignItems: 'center' }}>
            
            {/* Left Copy & Animated Counters */}
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#0066ff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={18} />
                <span>WHY CHOOSE APEXVISA</span>
              </div>

              <h2 style={{ fontSize: isMobile ? '2.1rem' : '2.6rem', fontWeight: '800', lineHeight: '1.2', color: '#0f172a', marginBottom: '16px', fontFamily: 'Outfit, sans-serif' }}>
                Start Your Global Journey With The Right Partner
              </h2>

              <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', color: '#475569', lineHeight: '1.7', marginBottom: '40px' }}>
                Integrity, excellence, and a student-first approach guide everything we do in helping you achieve your educational and career goals.
              </p>

              {/* Mission and Vision Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: '20px' }}>
                
                {/* Mission */}
                <div 
                  style={{ background: 'rgba(255, 255, 255, 0.72)', backdropFilter: 'blur(16px)', padding: '24px', borderRadius: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', border: '1px solid rgba(255,255,255,0.8)', transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer' }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-6px) scale(1.03)'; e.currentTarget.style.borderColor = '#0066ff'; e.currentTarget.style.boxShadow = '0 18px 36px rgba(0, 102, 255, 0.22)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.94)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.72)'; }}
                >
                  <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#0066ff', fontFamily: 'Outfit, sans-serif', lineHeight: '1', marginBottom: '12px' }}>
                    Our Mission
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.6' }}>
                    To make quality international education accessible to every aspiring student through expert guidance, personalized support, and transparent processes.
                  </div>
                </div>

                {/* Vision */}
                <div 
                  style={{ background: 'rgba(255, 255, 255, 0.72)', backdropFilter: 'blur(16px)', padding: '24px', borderRadius: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', border: '1px solid rgba(255,255,255,0.8)', transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer' }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-6px) scale(1.03)'; e.currentTarget.style.borderColor = '#0066ff'; e.currentTarget.style.boxShadow = '0 18px 36px rgba(0, 102, 255, 0.22)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.94)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.72)'; }}
                >
                  <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', lineHeight: '1', marginBottom: '12px' }}>
                    Our Vision
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.6' }}>
                    To be the leading global platform connecting students with world-class educational opportunities and creating inspiring success stories worldwide.
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Country Approval Badges Responsive Single-Column on Mobile */}
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '16px' }}>
              {[
                { flag: '🇨🇦', name: 'Canada', stat: '4,500+ Successful Applications' },
                { flag: '🇦🇺', name: 'Australia', stat: '3,800+ Approved Cases' },
                { flag: '🇩🇪', name: 'Germany', stat: '2,900+ Skilled Migration' },
                { flag: '🇬🇧', name: 'United Kingdom', stat: '3,200+ Visa Success Stories' },
                { flag: '🇺🇸', name: 'United States', stat: '2,100+ Immigration Consultations' },
                { flag: '🇳🇿', name: 'New Zealand', stat: '1,500+ Residency Pathways' }
              ].map((badge, idx) => {
                const isActive = idx === activeBadgeIndex;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveBadgeIndex(idx)}
                    style={{
                      background: isActive ? 'rgba(255, 255, 255, 0.94)' : 'rgba(255, 255, 255, 0.72)',
                      backdropFilter: 'blur(16px)',
                      padding: isMobile ? '16px' : '20px',
                      borderRadius: '20px',
                      boxShadow: isActive ? '0 15px 30px rgba(0, 102, 255, 0.2)' : '0 8px 20px rgba(0,0,0,0.05)',
                      border: isActive ? '2px solid #0066ff' : '1px solid rgba(255,255,255,0.8)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                      transform: isActive ? 'translateY(-5px) scale(1.02)' : 'translateY(0) scale(1)',
                      cursor: 'pointer'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)'; e.currentTarget.style.borderColor = '#0066ff'; e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 102, 255, 0.2)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.94)'; }}
                    onMouseOut={(e) => { if (idx !== activeBadgeIndex) { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.05)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.72)'; } }}
                  >
                    <span style={{ fontSize: '2.4rem' }}>{badge.flag}</span>
                    <div>
                      <div style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a' }}>{badge.name}</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: '600', color: '#0066ff' }}>{badge.stat}</div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
