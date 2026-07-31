import React from 'react';
import { BookOpen, CheckCircle, Award, Sparkles, ArrowRight, Laptop, Users } from 'lucide-react';

export default function CoachingSection({ onOpenModal }) {
  const [windowWidth, setWindowWidth] = React.useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth <= 1024 && windowWidth > 768;

  const COURSES = [
    {
      title: 'IELTS / PTE Masterclass',
      target: 'Target Band 8.0 / PTE 79+',
      badge: 'Most Popular',
      description: 'Comprehensive coverage of Listening, Reading, Writing, and Speaking with certified examiners. Includes simulated computer-based test portal.',
      highlights: ['1-on-1 Speaking Mock Audits', 'Adaptive AI Writing Corrections', 'Unlimited Sectional Quizzes'],
      featured: false
    },
    {
      title: 'GRE Intensive Bootcamp',
      target: 'Target Score 328+ (V: 162, Q: 166)',
      badge: 'STEM Excellence',
      description: 'Accelerated program for quantitative and verbal reasoning. Designed specifically for competitive US and Canadian Master’s & PhD programs.',
      highlights: ['700+ Quantitative Bank', 'Vocabulary Memory Engine', '10 Full-Length Adaptive Tests'],
      featured: true
    },
    {
      title: 'GMAT Focus Complete Prep',
      target: 'Target Score 720 - 740+',
      badge: 'MBA Track',
      description: 'Proprietary study materials aligned with the latest GMAT Focus Edition. Expert faculty with top-tier business school admissions records.',
      highlights: ['Data Sufficiency Strategies', 'Executive Assessment Practice', 'Personalized Weakness Analytics'],
      featured: false
    }
  ];

  return (
    <section id="coaching" style={{ padding: isMobile ? '40px 0' : '60px 0', position: 'relative', background: 'linear-gradient(180deg, #e0f2fe 0%, #bae6fd 50%, #e0f2fe 100%)', color: '#0f172a', overflow: 'hidden', borderTop: '1px solid #7dd3fc', borderBottom: '1px solid #7dd3fc' }}>
      
      {/* Ambient Pure Sky Glow Orbs & Cloud-like Radial Highlights */}
      <div style={{ position: 'absolute', top: '10%', left: '12%', width: '550px', height: '550px', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0) 70%)', filter: 'blur(50px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '12%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(186, 230, 253, 0.5) 0%, transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        
        {/* Section Header with Pure Sky Blue Badge and High-Contrast Typography */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '24px' : '40px' }}>
          <div style={{ 
            display: 'inline-block', 
            background: '#ffffff', 
            color: '#0066ff', 
            border: '1px solid #7dd3fc', 
            padding: '6px 18px', 
            borderRadius: '999px', 
            fontSize: '0.82rem', 
            fontWeight: '800', 
            letterSpacing: '0.08em', 
            marginBottom: '12px', 
            textTransform: 'uppercase',
            boxShadow: '0 4px 16px rgba(0, 102, 255, 0.15)'
          }}>
            • EXPERT TEST PREPARATION
          </div>
          <h2 style={{ fontSize: isMobile ? '2rem' : '2.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', lineHeight: '1.2' }}>
            IELTS, PTE, GRE & GMAT Coaching
          </h2>
          <p style={{ maxWidth: '660px', margin: '14px auto 0', color: '#334155', fontSize: isMobile ? '1rem' : '1.1rem', lineHeight: '1.65', fontWeight: '500' }}>
            Achieve high scores on your first attempt. Our adaptive learning technology and experienced trainers ensure you meet the strict cutoff criteria of global universities.
          </p>
        </div>

        {/* Radiant Cloud/Glassmorphism Course Cards Grid in Pure Sky Blue */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: isMobile ? '20px' : '32px', alignItems: 'stretch' }}>
          {COURSES.map((course, idx) => (
            <div 
              key={idx} 
              style={{
                background: course.featured 
                  ? 'rgba(255, 255, 255, 0.96)' 
                  : 'rgba(255, 255, 255, 0.88)',
                color: '#0f172a',
                padding: isMobile ? '24px' : '32px',
                borderRadius: '24px',
                border: course.featured 
                  ? '2.5px solid #0066ff' 
                  : '1.5px solid #ffffff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: course.featured 
                  ? '0 25px 50px rgba(0, 102, 255, 0.18), 0 10px 25px rgba(15, 23, 42, 0.08)' 
                  : '0 15px 35px rgba(15, 23, 42, 0.08), 0 5px 15px rgba(0, 102, 255, 0.06)',
                transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                backdropFilter: 'blur(16px)',
                cursor: 'pointer'
              }}
              onMouseOver={e => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = course.featured 
                  ? '0 30px 60px rgba(0, 102, 255, 0.28), 0 15px 30px rgba(15, 23, 42, 0.12)' 
                  : '0 25px 45px rgba(0, 102, 255, 0.18), 0 10px 25px rgba(15, 23, 42, 0.08)';
                e.currentTarget.style.background = '#ffffff';
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = course.featured 
                  ? '0 25px 50px rgba(0, 102, 255, 0.18), 0 10px 25px rgba(15, 23, 42, 0.08)' 
                  : '0 15px 35px rgba(15, 23, 42, 0.08), 0 5px 15px rgba(0, 102, 255, 0.06)';
                e.currentTarget.style.background = course.featured ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.88)';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '22px', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <span style={{ 
                      display: 'inline-block',
                      background: course.featured ? '#0066ff' : '#f0f9ff', 
                      color: course.featured ? '#ffffff' : '#0066ff', 
                      padding: '6px 14px', 
                      borderRadius: '999px', 
                      fontSize: '0.75rem', 
                      fontWeight: '800', 
                      textTransform: 'uppercase',
                      marginBottom: '10px',
                      border: course.featured ? 'none' : '1px solid #bae6fd',
                      boxShadow: course.featured ? '0 4px 14px rgba(0, 102, 255, 0.35)' : 'none'
                    }}>
                      • {course.badge}
                    </span>
                    <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.6rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>
                      {course.title}
                    </h3>
                  </div>
                  <div style={{ 
                    background: '#eff6ff', 
                    padding: '8px 12px', 
                    borderRadius: '12px', 
                    border: '1px solid #bfdbfe',
                    boxShadow: '0 4px 12px rgba(0, 102, 255, 0.06)'
                  }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#0066ff' }}>
                      {course.target}
                    </span>
                  </div>
                </div>

                <p style={{ color: '#475569', fontSize: isMobile ? '0.95rem' : '1rem', marginBottom: '24px', lineHeight: '1.5' }}>
                  {course.description}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
                  {course.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle size={20} color="#0066ff" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.96rem', fontWeight: '700', color: '#1e293b' }}>
                        {h}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={e => {
                  e.stopPropagation();
                  onOpenModal(`Enroll: ${course.title}`);
                }}
                style={{
                  width: '100%',
                  padding: isMobile ? '14px' : '16px',
                  borderRadius: '14px',
                  background: course.featured ? '#0066ff' : '#0f172a',
                  color: '#ffffff',
                  fontSize: '0.95rem',
                  fontWeight: '800',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  boxShadow: course.featured 
                    ? '0 10px 28px rgba(0, 102, 255, 0.4)' 
                    : '0 6px 20px rgba(15, 23, 42, 0.2)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.background = '#0052cc';
                  e.currentTarget.style.boxShadow = '0 14px 32px rgba(0, 102, 255, 0.5)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.background = course.featured ? '#0066ff' : '#0f172a';
                  e.currentTarget.style.boxShadow = course.featured 
                    ? '0 10px 28px rgba(0, 102, 255, 0.4)' 
                    : '0 6px 20px rgba(15, 23, 42, 0.2)';
                }}
              >
                <Laptop size={18} />
                <span>Book Free Diagnostic Test</span>
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
