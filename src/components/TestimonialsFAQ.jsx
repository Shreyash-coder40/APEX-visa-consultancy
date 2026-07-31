import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Star, CheckCircle2, ArrowUpRight, Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function TestimonialsFAQ({ onOpenModal }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 1024 : false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const SUCCESS_STORIES = [
    { name: 'James Wilson', country: 'New Zealand', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
    { name: 'Benjamin Garcia', country: 'Ireland', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
    { name: 'Emma Brown', country: 'United Kingdom', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
    { name: 'Elijah Rodriguez', country: 'Japan', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
    { name: 'Amelia Lee', country: 'Singapore', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80' },
    { name: 'Oliver Smith', country: 'Canada', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80' },
  ];

  const CLIENT_VOICES = [
    {
      name: 'Priya Sharma',
      route: 'Student Visa • India ➔ Canada',
      quote: 'From university admission to visa approval, ApexVisa guided me through every step. Today, I’m pursuing my dream degree in Toronto with confidence.',
      checklist: ['Study Visa Approval', 'University Admission', 'SOP Guidance', 'Pre-Departure Assistance']
    },
    {
      name: 'Michael Weber',
      route: 'Work Permit • Germany ➔ Australia',
      quote: 'The team simplified the entire work visa process and provided excellent support throughout my relocation journey.',
      checklist: ['Skilled Migration', 'Work Permit Visa', 'Job Documentation', 'Settlement Support']
    },
    {
      name: 'Ahmed Hassan',
      route: 'Permanent Residency • UAE ➔ Canada',
      quote: 'Their immigration expertise helped me successfully obtain permanent residency for my family. The process was smooth and transparent.',
      checklist: ['Express Entry Program', 'PR Documentation', 'Family Application', 'Residency Approval']
    },
    {
      name: 'Aarav Mehta',
      route: 'Student Visa • India ➔ Australia',
      quote: 'From securing my university spot to getting my visa, ApexVisa helped me at every turn. Now, I’m confidently chasing my dream degree in Melbourne.',
      checklist: ['Study Visa Approval', 'University Admission', 'SOP Guidance', 'Pre-Departure Assistance']
    }
  ];

  const EXPERTS = [
    {
      name: 'Emily Thompson',
      role: 'Visa Documentation Specialist',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Michael Reynolds',
      role: 'Work Permit Consultant',
      img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Sophia Martinez',
      role: 'Family Immigration Specialist',
      img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const FAQS = [
    {
      q: 'How do I know which visa program is right for me?',
      a: 'Our consultants assess your education, work experience, goals, and eligibility to recommend the most suitable immigration pathway for your unique situation.'
    },
    {
      q: 'Which countries do you provide immigration services for?',
      a: 'We provide comprehensive visa and immigration advisory for Canada, Australia, Germany, the United Kingdom, the United States, New Zealand, and major European destinations.'
    },
    {
      q: 'What documents are typically required for a visa application?',
      a: 'Requirements vary by destination, but generally include valid passports, academic transcripts, language proficiency scores (IELTS/PTE), financial sponsorship proofs, and a tailored Statement of Purpose.'
    },
    {
      q: 'How long does the visa application process usually take?',
      a: 'Processing times range from 3-4 weeks for fast-track student visas (like Canada SDS or Australia 500) to 3-6 months for skilled migration and express entry pathways.'
    },
    {
      q: 'Do you provide interview preparation support?',
      a: 'Yes! Our former consular officers conduct simulated 1-on-1 mock interviews to ensure you can confidently answer officer questions regarding your study plans or career objectives.'
    }
  ];

  return (
    <div style={{ background: 'linear-gradient(180deg, #f0f7ff 0%, #e8f3ff 50%, #f0f7ff 100%)', color: '#0f172a' }}>
      
      {/* 1. REAL IMMIGRATION JOURNEYS & CLIENT VOICES */}
      <section id="faq-testimonials" style={{ padding: isMobile ? '40px 0' : '60px 0', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px' }}>
          
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '24px' : '36px' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#0066ff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
              • SUCCESS STORIES
            </div>
            <h2 style={{ fontSize: isMobile ? '2.1rem' : '2.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', lineHeight: '1.2' }}>
              Real Immigration Journeys, <span style={{ color: '#0066ff' }}>Real Success Stories</span>
            </h2>
          </div>

          {/* Avatar Circle Responsive Grid */}
          <div 
            className="success-stories-grid"
            style={{ 
              display: 'grid', 
              gap: isMobile ? '16px' : '20px', 
              marginBottom: isMobile ? '36px' : '50px'
            }}
          >
            {SUCCESS_STORIES.map((s, idx) => (
              <div 
                key={idx} 
                style={{ 
                  background: '#ffffff', 
                  padding: isMobile ? '16px 10px' : '18px', 
                  borderRadius: '24px', 
                  textAlign: 'center', 
                  boxShadow: '0 10px 25px rgba(0,0,0,0.04)', 
                  border: '1px solid #e2e8f0'
                }}
              >
                <img src={s.img} alt={s.name} style={{ width: isMobile ? '68px' : '84px', height: isMobile ? '68px' : '84px', borderRadius: '20px', objectFit: 'cover', margin: '0 auto 12px auto', border: '3px solid #0066ff' }} />
                <div style={{ fontSize: isMobile ? '0.9rem' : '0.96rem', fontWeight: '800', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</div>
                <div style={{ fontSize: '0.78rem', fontWeight: '600', color: '#64748b', marginTop: '2px' }}>{s.country}</div>
              </div>
            ))}
          </div>

          {/* Client Voices Grid */}
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '28px' : '40px' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#0066ff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
              • TESTIMONIALS
            </div>
            <h3 style={{ fontSize: isMobile ? '1.8rem' : '2.2rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>
              Client Voices
            </h3>
          </div>

          <div 
            className="testimonials-grid"
            style={{ 
              display: 'grid', 
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(380px, 1fr))', 
              gap: isMobile ? '20px' : '30px', 
              marginBottom: '40px' 
            }}
          >
            {CLIENT_VOICES.map((v, idx) => (
              <div key={idx} style={{ background: '#ffffff', borderRadius: '28px', padding: isMobile ? '24px 20px' : '36px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
                    <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: '#eff6ff', color: '#0066ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '1.2rem', flexShrink: 0 }}>
                      {v.name[0]}
                    </div>
                    <div>
                      <div style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a' }}>{v.name}</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: '600', color: '#0066ff' }}>{v.route}</div>
                    </div>
                  </div>

                  <p style={{ color: '#475569', fontSize: isMobile ? '0.96rem' : '1rem', lineHeight: '1.65', fontStyle: 'italic', marginBottom: '24px' }}>
                    "{v.quote}"
                  </p>
                </div>

                {/* Case Overview Pill Checklist */}
                <div style={{ background: '#f8fafc', padding: isMobile ? '14px' : '18px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: '800', color: '#0f172a', marginBottom: '10px' }}>Case Overview</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {v.checklist.map((item, i) => (
                      <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#ffffff', border: '1px solid #cbd5e1', color: '#334155', padding: '4px 12px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '600' }}>
                        <CheckCircle2 size={13} color="#0066ff" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. MEET THE PROFESSIONALS GUIDING GLOBAL TEAM */}
      <section style={{ padding: isMobile ? '40px 0' : '60px 0', background: '#0b1120', color: '#ffffff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px' }}>
          
          <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: isMobile ? '30px' : '40px' }}>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
                • OUR IMMIGRATION EXPERTS
              </div>
              <h2 style={{ fontSize: isMobile ? '2.1rem' : '2.8rem', fontWeight: '800', color: '#ffffff', fontFamily: 'Outfit, sans-serif', lineHeight: '1.2' }}>
                Meet The Professionals <br />
                <span style={{ color: '#60a5fa' }}>Guiding Global Team</span>
              </h2>
            </div>
            <button 
              onClick={() => onOpenModal ? onOpenModal('Meet Experts') : null}
              style={{ width: isMobile ? '100%' : 'auto', justifyContent: 'center', background: '#0066ff', color: '#fff', border: 'none', padding: '14px 28px', borderRadius: '999px', fontWeight: '700', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            >
              <span>Start Your Immigration Journey</span>
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div 
            className="experts-grid"
            style={{ 
              display: 'grid', 
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))', 
              gap: isMobile ? '20px' : '30px' 
            }}
          >
            {EXPERTS.map((ex, idx) => (
              <div key={idx} style={{ background: '#1e293b', borderRadius: '28px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
                <img src={ex.img} alt={ex.name} style={{ width: '100%', height: isMobile ? '260px' : '320px', objectFit: 'cover' }} />
                <div style={{ padding: isMobile ? '20px' : '26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontSize: isMobile ? '1.25rem' : '1.4rem', fontWeight: '800', color: '#fff', fontFamily: 'Outfit, sans-serif' }}>{ex.name}</h3>
                    <p style={{ color: '#94a3b8', fontSize: '0.92rem', margin: '4px 0 0 0' }}>{ex.role}</p>
                  </div>
                  <button 
                    onClick={() => onOpenModal ? onOpenModal(`Consult with ${ex.name}`) : null}
                    style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
                  >
                    <ArrowUpRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. FAQ ACCORDION & FLOATING QUICK CONTACT CARD */}
      <section style={{ padding: isMobile ? '40px 0' : '60px 0', background: '#ffffff', color: '#0f172a' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px' }}>
          
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '30px' : '40px' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#0066ff', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
              • FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 style={{ fontSize: isMobile ? '2.1rem' : '2.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', lineHeight: '1.2' }}>
              Answers To Your Most Common <br />
              <span style={{ color: '#0066ff' }}>Immigration Questions</span>
            </h2>
          </div>

          <div 
            className="faq-split-grid"
            style={{ 
              display: 'grid', 
              gridTemplateColumns: isMobile ? '1fr' : '1.2fr 0.8fr', 
              gap: isMobile ? '36px' : '50px', 
              alignItems: 'flex-start' 
            }}
          >
            
            {/* Left FAQ Accordion */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '12px' : '16px' }}>
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx} 
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{ 
                      background: isOpen ? '#eff6ff' : '#ffffff', 
                      border: isOpen ? '1px solid #bfdbfe' : '1px solid #e2e8f0', 
                      borderRadius: isMobile ? '16px' : '20px', 
                      padding: isMobile ? '16px 18px' : '22px 26px', 
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px' }}>
                      <span style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '700', color: isOpen ? '#0066ff' : '#0f172a' }}>
                        {idx + 1}. {faq.q}
                      </span>
                      {isOpen ? <ChevronUp size={20} color="#0066ff" style={{ flexShrink: 0 }} /> : <ChevronDown size={20} color="#64748b" style={{ flexShrink: 0 }} />}
                    </div>
                    {isOpen && (
                      <p style={{ color: '#475569', fontSize: isMobile ? '0.92rem' : '0.98rem', lineHeight: '1.6', marginTop: '12px', marginBottom: 0 }}>
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Floating Quick Contact Card */}
            <div style={{ background: '#0f172a', color: '#ffffff', padding: isMobile ? '26px 20px' : '36px', borderRadius: isMobile ? '24px' : '32px', boxShadow: '0 25px 50px rgba(0,0,0,0.2)' }}>
              <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.6rem', fontWeight: '800', color: '#fff', marginBottom: isMobile ? '22px' : '28px', fontFamily: 'Outfit, sans-serif' }}>
                Need Immediate Assistance?
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '20px' : '24px' }}>
                
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '14px', background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: isMobile ? '1.05rem' : '1.15rem', fontWeight: '800', color: '#fff' }}>090525 27952</div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Call Us On</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '14px', background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: isMobile ? '1.05rem' : '1.15rem', fontWeight: '800', color: '#fff', wordBreak: 'break-all' }}>hello@apexvisa.com</div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Send a mail</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '14px', background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: isMobile ? '0.9rem' : '1rem', fontWeight: '800', color: '#fff', lineHeight: '1.4' }}>Flat No. 202, 7-1-621, Sahara Apartment, Besides S.R. Nagar Metro Station, Sanjeeva Reddy Nagar, Hyderabad, Telangana - 500038</div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Reach out at</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '14px', background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Clock size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: isMobile ? '1.05rem' : '1.15rem', fontWeight: '800', color: '#fff' }}>Mon - Fri: 9:00 AM - 6:00 PM</div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Working Hours</div>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
