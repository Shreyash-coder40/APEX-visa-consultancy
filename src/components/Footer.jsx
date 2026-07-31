import React from 'react';
import { Globe, Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenModal, setCurrentView }) {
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

  return (
    <div style={{ background: '#0b1120', color: '#ffffff' }}>
      
      {/* 1. FINAL CTA BANNER (Exact to ApexVisa design) */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0066ff 0%, #1d4ed8 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.3 }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '30px' }}>
          
          <div style={{ maxWidth: '700px' }}>
            <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.2)', color: '#fff', padding: '6px 16px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: '800', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              • START YOUR JOURNEY
            </div>
            <h2 style={{ fontSize: '2.8rem', fontWeight: '800', color: '#fff', marginBottom: '14px', fontFamily: 'Outfit, sans-serif', lineHeight: '1.18' }}>
              Your Global Future Starts With <br />
              The Right Immigration Partner
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem', margin: 0, lineHeight: '1.6' }}>
              Whether you’re planning to study abroad, advance your career internationally, or reunite with family, our experienced consultants are ready to help you take the next step with confidence.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => onOpenModal ? onOpenModal('Free Eligibility Assessment') : null}
              style={{ background: '#ffffff', color: '#0066ff', border: 'none', padding: '16px 32px', borderRadius: '999px', fontWeight: '800', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}
            >
              <span>Free Eligibility Assessment</span>
              <ArrowUpRight size={20} />
            </button>
            
            <button 
              onClick={() => onOpenModal ? onOpenModal('Book Consultation') : null}
              style={{ background: 'transparent', color: '#ffffff', border: '2px solid #ffffff', padding: '16px 32px', borderRadius: '999px', fontWeight: '800', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            >
              <span>Book Consultation</span>
              <ArrowUpRight size={20} />
            </button>
          </div>

        </div>
      </section>

      {/* 2. MAIN FOOTER (Exact to ApexVisa footer columns & info) */}
      <footer id="contact" style={{ padding: '80px 0 40px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', marginBottom: '60px' }}>
            
            {/* Column 1: Brand & Bio exact to ApexVisa */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#0066ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Globe size={24} color="#fff" />
                </div>
                <span style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff', fontFamily: 'Outfit, sans-serif' }}>ApexVisa</span>
              </div>

              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.65', marginBottom: '24px' }}>
                Helping students, professionals, families, and entrepreneurs navigate immigration pathways with confidence.
              </p>

              {/* Newsletter exact to video */}
              <div style={{ background: '#1e293b', padding: '6px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center' }}>
                <input 
                  type="email" 
                  placeholder="Enter email address" 
                  style={{ background: 'transparent', border: 'none', color: '#fff', padding: '8px 16px', fontSize: '0.88rem', outline: 'none', width: '100%' }}
                />
                <button style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#0066ff', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>

            {/* Column 2: Quick Links exact to ApexVisa */}
            <div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#fff', marginBottom: '22px', fontFamily: 'Outfit, sans-serif' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', color: '#94a3b8', fontSize: '0.95rem' }}>
                <li>• <a href="#" onClick={(e) => handleNavigate(e, 'home')} style={{ color: 'inherit', textDecoration: 'none' }}>Home</a></li>
                <li>• <a href="#about" onClick={(e) => handleNavigate(e, 'about')} style={{ color: 'inherit', textDecoration: 'none' }}>About Us</a></li>
                <li>• <a href="#services" onClick={(e) => handleNavigate(e, 'services')} style={{ color: 'inherit', textDecoration: 'none' }}>Our Services</a></li>
                <li>• <a href="#roadmap" onClick={(e) => handleNavigate(e, 'roadmap')} style={{ color: 'inherit', textDecoration: 'none' }}>Student Journey</a></li>
                <li>• <a href="#faq-testimonials" onClick={(e) => handleNavigate(e, 'faq-testimonials')} style={{ color: 'inherit', textDecoration: 'none' }}>Success Stories</a></li>
                <li>• <a href="#contact" onClick={(e) => handleNavigate(e, 'contact')} style={{ color: 'inherit', textDecoration: 'none' }}>Contact Us</a></li>
              </ul>
            </div>

            {/* Column 3: Visa Services exact to ApexVisa */}
            <div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#fff', marginBottom: '22px', fontFamily: 'Outfit, sans-serif' }}>Visa Services</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', color: '#94a3b8', fontSize: '0.95rem' }}>
                <li>• <a href="#services" onClick={(e) => handleNavigate(e, 'services')} style={{ color: 'inherit', textDecoration: 'none' }}>Study Visa Assistance</a></li>
                <li>• <a href="#services" onClick={(e) => handleNavigate(e, 'services')} style={{ color: 'inherit', textDecoration: 'none' }}>Work Permit Visa</a></li>
                <li>• <a href="#services" onClick={(e) => handleNavigate(e, 'services')} style={{ color: 'inherit', textDecoration: 'none' }}>Permanent Residency</a></li>
                <li>• <a href="#services" onClick={(e) => handleNavigate(e, 'services')} style={{ color: 'inherit', textDecoration: 'none' }}>Family Sponsorship Services</a></li>
                <li>• <a href="#services" onClick={(e) => handleNavigate(e, 'services')} style={{ color: 'inherit', textDecoration: 'none' }}>Business & Investor Visas</a></li>
                <li>• <a href="#services" onClick={(e) => handleNavigate(e, 'services')} style={{ color: 'inherit', textDecoration: 'none' }}>Visitor & Tourist Visa</a></li>
              </ul>
            </div>

            {/* Column 4: Popular Destinations exact to ApexVisa */}
            <div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#fff', marginBottom: '22px', fontFamily: 'Outfit, sans-serif' }}>Popular Destinations</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', color: '#94a3b8', fontSize: '0.95rem' }}>
                <li>• <a href="#destinations" onClick={(e) => handleNavigate(e, 'destinations')} style={{ color: 'inherit', textDecoration: 'none' }}>Canada Immigration</a></li>
                <li>• <a href="#destinations" onClick={(e) => handleNavigate(e, 'destinations')} style={{ color: 'inherit', textDecoration: 'none' }}>Australia Migration</a></li>
                <li>• <a href="#destinations" onClick={(e) => handleNavigate(e, 'destinations')} style={{ color: 'inherit', textDecoration: 'none' }}>Germany Opportunity Card</a></li>
                <li>• <a href="#destinations" onClick={(e) => handleNavigate(e, 'destinations')} style={{ color: 'inherit', textDecoration: 'none' }}>United Kingdom Visa</a></li>
                <li>• <a href="#destinations" onClick={(e) => handleNavigate(e, 'destinations')} style={{ color: 'inherit', textDecoration: 'none' }}>United States Programs</a></li>
                <li>• <a href="#destinations" onClick={(e) => handleNavigate(e, 'destinations')} style={{ color: 'inherit', textDecoration: 'none' }}>New Zealand Residency</a></li>
              </ul>
            </div>

            {/* Column 5: Contact Informations exact to ApexVisa */}
            <div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#fff', marginBottom: '22px', fontFamily: 'Outfit, sans-serif' }}>Contact Informations</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.92rem' }}>
                
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Phone size={18} color="#3b82f6" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Call Us On</div>
                    <div style={{ fontWeight: '700', color: '#fff' }}>090525 27952</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Mail size={18} color="#3b82f6" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Reach Out</div>
                    <div style={{ fontWeight: '700', color: '#fff' }}>hello@apexvisa.com</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <MapPin size={18} color="#3b82f6" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Location</div>
                    <div style={{ fontWeight: '700', color: '#fff', maxWidth: '240px', lineHeight: '1.4' }}>Flat No. 202, 7-1-621, Sahara Apartment, Besides S.R. Nagar Metro Station, Sanjeeva Reddy Nagar, Hyderabad, Telangana - 500038</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Clock size={18} color="#3b82f6" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Working Hours</div>
                    <div style={{ fontWeight: '700', color: '#fff' }}>Mon - Fri: 9:00 AM - 6:00 PM</div>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Bottom Copyright Bar exact to ApexVisa design */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', fontSize: '0.88rem', color: '#64748b' }}>
            <div>
              © 2026 ApexVisa. All Rights Reserved.
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1e293b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontWeight: '800', fontSize: '0.78rem' }}>FB</a>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1e293b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontWeight: '800', fontSize: '0.78rem' }}>IG</a>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1e293b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontWeight: '800', fontSize: '0.78rem' }}>X</a>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1e293b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontWeight: '800', fontSize: '0.78rem' }}>YT</a>
            </div>

            <div style={{ display: 'flex', gap: '24px', color: '#94a3b8' }}>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms Conditions</a>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Cookie Policy</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
