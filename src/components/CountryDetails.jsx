import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, Building2, Users, CheckCircle2, DollarSign, 
  Globe, ChevronLeft, BookOpen, GraduationCap, Briefcase, 
  MapPin, Check, FileText, CalendarClock, PlaneTakeoff, Shield
} from 'lucide-react';
import { COUNTRY_DATA } from '../data/countryData';

// Map icon string names from data to actual Lucide components
const IconMap = {
  building: Building2,
  users: Users,
  check: CheckCircle2,
  dollar: DollarSign
};

export default function CountryDetails({ countryId, onBack, onOpenModal }) {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [countryId]);

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth > 768 && windowWidth <= 1024;
  const data = COUNTRY_DATA[countryId] || COUNTRY_DATA['USA'];
  const theme = data.themeColor;

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', width: '100%' }}>
      
      {/* Dynamic Navbar spacing */}
      <div style={{ height: '70px', background: '#0b1120' }}></div>

      {/* 1. HERO BANNER & KEY METRICS */}
      <div style={{ 
        position: 'relative', 
        padding: isMobile ? '60px 16px' : '100px 24px 80px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${data.hero.image})`, backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.6) 100%)`, zIndex: 1 }} />

        <div style={{ maxWidth: '1280px', width: '100%', position: 'relative', zIndex: 2 }}>
          <button 
            onClick={onBack}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', 
              color: '#fff', padding: '8px 16px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', marginBottom: '40px', backdropFilter: 'blur(10px)', transition: 'all 0.2s ease'
            }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >
            <ChevronLeft size={16} /> Back to Home
          </button>

          <div style={{ maxWidth: '750px', marginBottom: '50px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: '700', color: theme, background: data.accentBg, padding: '4px 12px', borderRadius: '8px', border: `1px solid ${theme}40` }}>{data.name}</span>
            </div>
            <h1 style={{ fontSize: isMobile ? '2.8rem' : '4rem', fontWeight: '800', color: '#ffffff', fontFamily: 'Outfit, sans-serif', lineHeight: '1.1', marginBottom: '24px' }}>
              {data.hero.title}
            </h1>
            <p style={{ fontSize: isMobile ? '1rem' : '1.15rem', color: '#e2e8f0', lineHeight: '1.6', fontWeight: '400' }}>
              {data.hero.subtitle}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '40px' }}>
            {data.hero.stats.map((stat, idx) => {
              const IconComp = IconMap[stat.icon];
              return (
                <div key={idx} style={{ 
                  background: 'rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255, 255, 255, 0.15)', borderRadius: '20px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'
                }}>
                  <div style={{ marginBottom: '12px' }}><IconComp size={28} color={theme} /></div>
                  <div style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '4px', fontFamily: 'Outfit, sans-serif' }}>{stat.value}</div>
                  <div style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '500' }}>{stat.label}</div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => onOpenModal(`Start Journey: ${data.name}`)}
              style={{ background: theme, color: '#fff', border: 'none', padding: '14px 28px', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: `0 10px 25px ${theme}60`, transition: 'all 0.3s ease' }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Start Your Journey <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => onOpenModal(`View Universities: ${data.name}`)}
              style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.3)', padding: '14px 28px', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.3s ease' }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
              onMouseOut={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
            >
              View Universities <Building2 size={18} />
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '40px 16px' : '80px 24px' }}>
        
        {/* 2. ABOUT COUNTRY */}
        <section style={{ marginBottom: '80px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1fr', gap: '40px' }}>
            <div>
              <div style={{ color: theme, fontWeight: '800', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>Overview</div>
              <h2 style={{ fontSize: '2.4rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', marginBottom: '24px', lineHeight: '1.2' }}>About {data.name}</h2>
              {data.about.paragraphs.map((p, i) => (
                <p key={i} style={{ fontSize: '1.05rem', color: '#475569', lineHeight: '1.8', marginBottom: '16px' }}>{p}</p>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
              {data.about.features.map((feature, i) => (
                <div key={i} style={{ 
                  background: `linear-gradient(180deg, #ffffff 0%, ${data.accentBg} 100%)`, 
                  padding: '24px', 
                  borderRadius: '20px', 
                  border: '1px solid #e2e8f0', 
                  borderTop: `4px solid ${theme}`,
                  boxShadow: '0 10px 30px rgba(15,23,42,0.03)' 
                }}>
                  <div style={{ width: '40px', height: '40px', background: '#fff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme, marginBottom: '16px', border: `1px solid ${theme}20`, boxShadow: '0 4px 12px rgba(0,0,0,0.04)' }}>
                    {i === 0 ? <Globe size={20} /> : i === 1 ? <Users size={20} /> : i === 2 ? <BookOpen size={20} /> : <Briefcase size={20} />}
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>{feature.title}</h4>
                  <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: '1.6' }}>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WHY STUDY & 4. BENEFITS */}
        <section style={{ marginBottom: '80px', display: 'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '2fr 1fr', gap: '40px' }}>
          
          {/* Why Study List */}
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', marginBottom: '32px' }}>Why Study in {data.name}?</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.whyStudy.map((point, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', background: '#fff', padding: '16px 20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: theme, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: '700', flexShrink: 0 }}>
                    {i + 1}
                  </div>
                  <p style={{ margin: 0, fontSize: '1rem', color: '#334155', lineHeight: '1.5', fontWeight: '500' }}>{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits Tags */}
          <div>
            <div style={{ background: '#fff', padding: '32px', borderRadius: '24px', border: '1px solid #e2e8f0', position: isMobile || isTablet ? 'static' : 'sticky', top: '100px', boxShadow: '0 20px 40px rgba(15,23,42,0.04)' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a', marginBottom: '24px', fontFamily: 'Outfit, sans-serif', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Shield size={24} color={theme} /> Core Benefits
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {data.benefits.map((tag, i) => (
                  <span key={i} style={{ background: data.accentBg, color: theme, padding: '8px 14px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '700', border: `1px solid ${theme}30` }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. EDUCATION SYSTEM */}
        <section style={{ marginBottom: '80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ width: '56px', height: '56px', background: data.accentBg, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: theme }}>
              <Building2 size={28} />
            </div>
            <h2 style={{ fontSize: '2.4rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', marginBottom: '12px' }}>{data.name} Education System</h2>
            <p style={{ fontSize: '1.1rem', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>Understanding the academic framework and financial support.</p>
          </div>

          <div style={{ background: '#fff', borderRadius: '24px', padding: isMobile ? '24px' : '40px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(15,23,42,0.03)' }}>
            
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#0f172a', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Globe size={22} color={theme} /> System Overview
              </h3>
              {data.educationSystem.overview.map((p, i) => (
                <p key={i} style={{ fontSize: '1.05rem', color: '#475569', lineHeight: '1.7', marginBottom: '12px' }}>{p}</p>
              ))}
            </div>

            <div style={{ background: data.accentBg, padding: '24px', borderRadius: '16px', marginBottom: '32px', border: `1px solid ${theme}20` }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: theme, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <DollarSign size={20} /> Funding & Financial Support
              </h3>
              <p style={{ fontSize: '1rem', color: '#334155', lineHeight: '1.6', margin: 0 }}>{data.educationSystem.funding}</p>
            </div>

            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#0f172a', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <GraduationCap size={22} color={theme} /> Program Details
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : (isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)'), gap: '20px' }}>
                {data.educationSystem.programs.map((prog, i) => (
                  <div key={i} style={{ border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px' }}>
                    <div style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>{prog.type}</div>
                    <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: '1.5', margin: 0 }}>{prog.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div style={{ marginTop: '32px', borderTop: '1px solid #e2e8f0', paddingTop: '24px' }}>
              <strong style={{ color: '#0f172a' }}>Key Features:</strong> <span style={{ color: '#475569' }}>{data.educationSystem.keyFeatures}</span>
            </div>

          </div>
        </section>

        {/* 6 & 7. ADMISSIONS AND VISA PROCESS */}
        <section style={{ marginBottom: '80px', display: 'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1fr', gap: '40px' }}>
          
          {/* Admission */}
          <div style={{ background: '#fff', borderRadius: '24px', padding: isMobile ? '32px 24px' : '40px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(15,23,42,0.03)' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FileText size={28} color={theme} /> Admission Procedure
            </h2>
            <div style={{ background: data.accentBg, padding: '16px', borderRadius: '12px', marginBottom: '24px', border: `1px solid ${theme}20`, color: theme, fontWeight: '600', fontSize: '0.95rem' }}>
              {data.admissionProcedure.intakes}
            </div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>Required Documents:</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {data.admissionProcedure.documents.map((doc, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <Check size={18} color="#10b981" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.95rem', color: '#475569', lineHeight: '1.5' }}>{doc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visa */}
          <div style={{ background: '#fff', borderRadius: '24px', padding: isMobile ? '32px 24px' : '40px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(15,23,42,0.03)' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <PlaneTakeoff size={28} color={theme} /> Applying for a Visa
            </h2>
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: '1.6', marginBottom: '24px' }}>{data.visaProcess.overview}</p>
            
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
              {data.visaProcess.specs.map((spec, i) => (
                <div key={i} style={{ background: '#f1f5f9', padding: '12px 16px', borderRadius: '12px', flexGrow: 1 }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>{spec.label}</div>
                  <div style={{ fontSize: '0.95rem', color: '#0f172a', fontWeight: '700' }}>{spec.value}</div>
                </div>
              ))}
            </div>

            <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>Visa Documents Checklist:</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {data.visaProcess.documents.map((doc, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <Check size={18} color="#10b981" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.95rem', color: '#475569', lineHeight: '1.5' }}>{doc}</span>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* 8. OUR COMPREHENSIVE SERVICES */}
        <section style={{ marginBottom: '80px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', marginBottom: '12px' }}>Our Comprehensive Services</h2>
            <p style={{ fontSize: '1.1rem', color: '#64748b' }}>We provide end-to-end support for your journey to {data.name}.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : (isTablet ? 'repeat(3, 1fr)' : 'repeat(4, 1fr)'), gap: '16px' }}>
            {data.services.map((service, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', padding: '20px', borderRadius: '16px', textAlign: 'center', transition: 'all 0.2s', cursor: 'default' }} onMouseOver={e => e.currentTarget.style.borderColor = theme} onMouseOut={e => e.currentTarget.style.borderColor = '#e2e8f0'}>
                <div style={{ color: '#0f172a', fontWeight: '700', fontSize: '0.95rem' }}>{service}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. CALL TO ACTION */}
        <section>
          <div style={{ background: `linear-gradient(135deg, ${theme} 0%, #0f172a 100%)`, borderRadius: '32px', padding: isMobile ? '40px 24px' : '60px 40px', display: 'flex', flexDirection: isMobile || isTablet ? 'column' : 'row', alignItems: isMobile || isTablet ? 'flex-start' : 'center', justifyContent: 'space-between', gap: '30px', boxShadow: '0 20px 40px rgba(15,23,42,0.1)' }}>
            <div style={{ maxWidth: '600px' }}>
              <h2 style={{ fontSize: isMobile ? '2rem' : '2.8rem', fontWeight: '800', color: '#fff', fontFamily: 'Outfit, sans-serif', marginBottom: '16px', lineHeight: '1.1' }}>
                Ready to Study in {data.name}?
              </h2>
              <p style={{ fontSize: '1.1rem', color: '#cbd5e1', lineHeight: '1.6', margin: 0 }}>
                Speak with our expert counselors today. We'll evaluate your profile and map out the perfect strategy for your university admission and visa application.
              </p>
            </div>
            <button 
              onClick={() => onOpenModal(`Book Consultation: ${data.name}`)}
              style={{ background: '#fff', color: theme, border: 'none', padding: '16px 32px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'transform 0.2s ease', flexShrink: 0 }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Book Free Assessment <CalendarClock size={20} />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
