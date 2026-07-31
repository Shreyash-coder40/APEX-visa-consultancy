import React from 'react';
import { ArrowUpRight, GraduationCap, Briefcase, FileCheck, Globe, Users, ShieldCheck } from 'lucide-react';

export default function ServicesSection({ onOpenModal }) {
  const [windowWidth, setWindowWidth] = React.useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth <= 1024 && windowWidth > 768;

  return (
    <div style={{ background: '#0b1120', color: '#ffffff', paddingBottom: isMobile ? '30px' : '50px' }}>
      
      {/* 1. OUR SERVICES (Dark Navy section exact to ApexVisa video) */}
      <section id="services" style={{ padding: isMobile ? '40px 0' : '60px 0', position: 'relative', overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        
        {/* Exclusive Blurred Background Image (`immigration-xperts...`) for #services */}
        <div style={{
          position: 'absolute',
          inset: '-20px',
          backgroundImage: 'url("https://content.jdmagicbox.com/comp/jamshedpur/m5/0657px657.x657.170905113558.g5m5/catalogue/immigration-xperts-bistupur-jamshedpur-immigration-consultants-sthjp.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(8px) brightness(0.7)',
          opacity: 0.85,
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(11, 17, 32, 0.82) 0%, rgba(15, 23, 42, 0.78) 100%)',
          pointerEvents: 'none',
          zIndex: 1
        }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
          
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
                • OUR SERVICES
              </div>
              <h2 style={{ fontSize: '2.8rem', fontWeight: '800', lineHeight: '1.2', color: '#ffffff', fontFamily: 'Outfit, sans-serif' }}>
                Immigration Solutions <br />
                <span style={{ color: '#60a5fa' }}>Designed Around Your Goals</span>
              </h2>
            </div>
            <p style={{ maxWidth: '440px', color: '#94a3b8', fontSize: '1.05rem', lineHeight: '1.6' }}>
              From study visas and work permits to family sponsorship and permanent residency, we provide trusted immigration services tailored to help individuals and families build a successful future abroad.
            </p>
          </div>

          {/* 3-Card Grid exact to ApexVisa video with Transparent Glassmorphic Cards & Smooth Hover Animations */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: isMobile ? '20px' : '30px', marginBottom: isMobile ? '20px' : '30px' }}>
            
            {/* Card 1: Interview Preparation */}
            <div 
              style={{ background: 'rgba(30, 41, 59, 0.65)', backdropFilter: 'blur(16px)', borderRadius: '28px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.15)', transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-8px) scale(1.03)'; e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 20px 45px rgba(59, 130, 246, 0.28)'; e.currentTarget.style.background = 'rgba(30, 41, 59, 0.88)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.background = 'rgba(30, 41, 59, 0.65)'; }}
            >
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" 
                alt="Interview Preparation" 
                style={{ width: '100%', height: '240px', objectFit: 'cover' }}
              />
              <div style={{ padding: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff', fontFamily: 'Outfit, sans-serif' }}>
                    University Admissions
                  </h3>
                  <button 
                    onClick={() => onOpenModal('University Admissions')}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s' }}
                  >
                    <ArrowUpRight size={22} />
                  </button>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: '1.6' }}>
                  A successful admission can be a crucial step. We help you pick the right university.
                </p>
              </div>
            </div>

            {/* Card 2: Study Abroad Guidance */}
            <div 
              style={{ background: 'rgba(30, 41, 59, 0.65)', backdropFilter: 'blur(16px)', borderRadius: '28px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.15)', transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-8px) scale(1.03)'; e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 20px 45px rgba(59, 130, 246, 0.28)'; e.currentTarget.style.background = 'rgba(30, 41, 59, 0.88)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.background = 'rgba(30, 41, 59, 0.65)'; }}
            >
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80" 
                alt="Study Abroad Guidance" 
                style={{ width: '100%', height: '240px', objectFit: 'cover' }}
              />
              <div style={{ padding: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff', fontFamily: 'Outfit, sans-serif' }}>
                    Visa Processing
                  </h3>
                  <button 
                    onClick={() => onOpenModal('Visa Processing')}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s' }}
                  >
                    <ArrowUpRight size={22} />
                  </button>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: '1.6' }}>
                  Achieve your international education goals with comprehensive study abroad visa advisory, and step-by-step guidance.
                </p>
              </div>
            </div>

            {/* Card 3: Immigration Consultation */}
            <div 
              style={{ background: 'rgba(30, 41, 59, 0.65)', backdropFilter: 'blur(16px)', borderRadius: '28px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.15)', transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-8px) scale(1.03)'; e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 20px 45px rgba(59, 130, 246, 0.28)'; e.currentTarget.style.background = 'rgba(30, 41, 59, 0.88)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.background = 'rgba(30, 41, 59, 0.65)'; }}
            >
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" 
                alt="Immigration Consultation" 
                style={{ width: '100%', height: '240px', objectFit: 'cover' }}
              />
              <div style={{ padding: '30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff', fontFamily: 'Outfit, sans-serif' }}>
                    Scholarship Guidance
                  </h3>
                  <button 
                    onClick={() => onOpenModal('Scholarship Guidance')}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s' }}
                  >
                    <ArrowUpRight size={22} />
                  </button>
                </div>
                <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: '1.6' }}>
                  Navigating scholarships can be complex. Our licensed specialists design step-by-step pathways tailored to your timeline.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Pill exact to ApexVisa video */}
          <div style={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '20px', padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" alt="Counselor avatar" style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid #3b82f6', objectFit: 'cover' }} />
              <span style={{ fontSize: '1.05rem', fontWeight: '600', color: '#e2e8f0' }}>
                From selecting the right country and university to securing your visa and settling abroad, we provide end-to-end support for your international journey.
              </span>
            </div>
            <a 
              href="#roadmap" 
              style={{ color: '#3b82f6', fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem' }}
            >
              <span>Start Your Immigration Journey</span>
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>
      </section>

      {/* 2. WHAT WE OFFER (Light section exact to ApexVisa video copy) */}
      <section style={{ padding: isMobile ? '40px 0' : '60px 0', position: 'relative', overflow: 'hidden', borderTop: '1px solid #e2e8f0', color: '#0f172a' }}>
        
        {/* Exclusive Background Image Layer ONLY for Immigration Solutions Designed For Your Global Future section (`#offer`) */}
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

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2 }}>
          
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: isMobile ? '0 auto 20px auto' : '0 auto 40px auto' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#0066ff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
              • WHAT WE OFFER
            </div>
            <h2 style={{ fontSize: isMobile ? '2rem' : '2.4rem', fontWeight: '800', lineHeight: '1.2', color: '#0f172a', marginBottom: '12px', fontFamily: 'Outfit, sans-serif' }}>
              Comprehensive Immigration Services
            </h2>
            <p style={{ color: '#475569', fontSize: isMobile ? '1rem' : '1.1rem', lineHeight: '1.5' }}>
              From selecting the right country and university to securing your visa and settling abroad, we provide end-to-end support for your international journey.
            </p>
          </div>

          {/* 2 Big Feature Cards with floating counters exact to video */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))', gap: isMobile ? '20px' : '30px' }}>
            
            {/* Card 1: Study Abroad & Student Visa */}
            <div style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', border: '1px solid #ffffff', borderRadius: '24px', padding: isMobile ? '24px' : '30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 20px 45px rgba(0, 0, 0, 0.08)' }}>
              <div>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#0066ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: '16px' }}>
                  <GraduationCap size={24} />
                </div>
                <h3 style={{ fontSize: isMobile ? '1.5rem' : '1.7rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px', fontFamily: 'Outfit, sans-serif' }}>
                  Study Abroad & Student Visa Assistance
                </h3>
                <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '20px' }}>
                  We provide step-by-step support throughout the application process, helping students confidently pursue educational opportunities across top international destinations.
                </p>
              </div>

              {/* Floating Live Stats Pill exact to ApexVisa video */}
              <div style={{ display: 'flex', gap: '16px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0066ff', fontFamily: 'Outfit, sans-serif' }}>36+</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>Global Destination Programs</div>
                </div>
                <div style={{ borderLeft: '1px solid #e2e8f0', paddingLeft: '16px' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>18K+</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>Successful Visa Applications</div>
                </div>
              </div>
            </div>

            {/* Card 2: Pre-Departure Briefing */}
            <div style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', border: '1px solid #ffffff', borderRadius: '24px', padding: isMobile ? '24px' : '30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 20px 45px rgba(0, 0, 0, 0.08)' }}>
              <div>
                <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: '16px' }}>
                  <Briefcase size={24} />
                </div>
                <h3 style={{ fontSize: isMobile ? '1.5rem' : '1.7rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px', fontFamily: 'Outfit, sans-serif' }}>
                  Pre-Departure Briefing
                </h3>
                <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '20px' }}>
                  From pre-departure guidance to accommodation support, our team ensures a smooth transition to your new destination.
                </p>
              </div>

              {/* Floating Live Stats Pill exact to ApexVisa video */}
              <div style={{ display: 'flex', gap: '16px', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0066ff', fontFamily: 'Outfit, sans-serif' }}>50+</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>Global Destination Programs</div>
                </div>
                <div style={{ borderLeft: '1px solid #e2e8f0', paddingLeft: '16px' }}>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>25K+</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748b' }}>Successful Visa Applications</div>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Expert Bar */}
          <div style={{ marginTop: isMobile ? '30px' : '40px', background: 'rgba(239, 246, 255, 0.96)', backdropFilter: 'blur(12px)', border: '1px solid #bfdbfe', borderRadius: '20px', padding: isMobile ? '20px' : '24px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80" alt="Consultant" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
              <span style={{ fontSize: '1rem', fontWeight: '700', color: '#1e3a8a' }}>
                Expert immigration guidance for students, professionals, families, and entrepreneurs worldwide.
              </span>
            </div>
            <button 
              onClick={() => onOpenModal('Book Free Consultation')}
              style={{ background: '#0066ff', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '999px', fontWeight: '700', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 6px 16px rgba(0, 102, 255, 0.25)', width: isMobile ? '100%' : 'auto' }}
            >
              Book Free Consultation
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
