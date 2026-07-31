import React from 'react';
import { ArrowUpRight, ShieldCheck, CheckCircle2, Star, Globe, Award, FileCheck } from 'lucide-react';

export default function HeroSection({ onOpenModal }) {
  const [windowWidth, setWindowWidth] = React.useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth <= 1024 && windowWidth > 768;

  // Generate high-density 3D Dotted Sphere / World Map grid exact to reference background
  const globeDots = React.useMemo(() => {
    const dots = [];
    const cx = 450;
    const cy = 450;
    const R = 380;
    const step = 16; // dense spacing for authentic high-resolution globe appearance

    for (let y = -R; y <= R; y += step) {
      const rWidth = Math.sqrt(R * R - y * y);
      for (let x = -rWidth; x <= rWidth; x += step) {
        const z = Math.sqrt(Math.max(0, R * R - x * x - y * y));
        
        // 3D Tilt transformation (-18 degrees around X and Y axis)
        const angle = -18 * (Math.PI / 180);
        const rotY = y * Math.cos(angle) - z * Math.sin(angle);
        const rotZ = y * Math.sin(angle) + z * Math.cos(angle);
        const rotX = x * Math.cos(angle) + rotZ * Math.sin(angle);

        // Continental density pattern simulation so landmasses appear vivid and structured
        const isContinent = Math.sin(x / 25) * Math.cos(y / 25) + Math.sin((x + y) / 40) > -0.15;
        const radius = isContinent ? 2.5 : 1.3;
        const opacity = isContinent ? (0.45 + (z / R) * 0.45) : (0.12 + (z / R) * 0.15);
        const color = isContinent ? '#0066ff' : '#3b82f6';

        dots.push({
          id: `${x}-${y}`,
          cx: cx + rotX,
          cy: cy + rotY,
          r: radius,
          opacity: opacity,
          fill: color
        });
      }
    }
    return dots;
  }, []);

  return (
    <section style={{ 
      background: 'linear-gradient(180deg, #f0f7ff 0%, #e8f3ff 50%, #f0f7ff 100%)', 
      paddingTop: isMobile ? '80px' : (isTablet ? '100px' : '110px'), 
      paddingBottom: isMobile ? '30px' : '50px', 
      position: 'relative', 
      overflow: 'hidden',
      color: '#0f172a' 
    }}>
      
      {/* Exact Ditto Copy: High-Fidelity Dotted Wireframe Globe & Orbital Background stretching across top-right and hero area */}
      <div style={{ position: 'absolute', top: isMobile ? '-5%' : '-10%', right: isMobile ? '-30%' : '-12%', width: isMobile ? '800px' : '1250px', height: isMobile ? '800px' : '1250px', pointerEvents: 'none', zIndex: 1, opacity: isMobile ? 0.3 : 1 }}>
        <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          
          {/* Soft ambient aura behind globe */}
          <circle cx="450" cy="450" r="400" fill="url(#heroGlobeAura)" opacity="0.85" />
          <defs>
            <radialGradient id="heroGlobeAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#dbeafe" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#f0f7ff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Dotted Sphere Grid Points */}
          <g>
            {globeDots.map(dot => (
              <circle key={dot.id} cx={dot.cx} cy={dot.cy} r={dot.r} fill={dot.fill} opacity={dot.opacity} />
            ))}
          </g>

          {/* Spherical Wireframe Latitude & Longitude Rings */}
          <circle cx="450" cy="450" r="380" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5 9" opacity="0.28" />
          <circle cx="450" cy="450" r="290" stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="4 8" opacity="0.22" />
          <ellipse cx="450" cy="450" rx="380" ry="150" stroke="#2563eb" strokeWidth="1.8" strokeDasharray="6 8" opacity="0.35" transform="rotate(-18 450 450)" />
          <ellipse cx="450" cy="450" rx="380" ry="260" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="5 8" opacity="0.28" transform="rotate(-18 450 450)" />
          <ellipse cx="450" cy="450" rx="170" ry="380" stroke="#2563eb" strokeWidth="1.6" strokeDasharray="5 8" opacity="0.3" transform="rotate(-18 450 450)" />
          <ellipse cx="450" cy="450" rx="280" ry="380" stroke="#2563eb" strokeWidth="1.3" strokeDasharray="4 7" opacity="0.24" transform="rotate(-18 450 450)" />

          {/* Sweeping Orbital Flight Trajectories exact to reference */}
          <path d="M 200 320 Q 450 100 750 280" stroke="#0066ff" strokeWidth="2.5" fill="none" opacity="0.6" strokeDasharray="8 8" />
          <path d="M 300 620 Q 550 350 840 510" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.5" strokeDasharray="6 8" />
          <path d="M 120 480 Q 350 220 640 380" stroke="#2563eb" strokeWidth="2.2" fill="none" opacity="0.52" />

          {/* Iconic Hollow Blue Rings & Checkpoint Markers */}
          <circle cx="550" cy="540" r="11" stroke="#0066ff" strokeWidth="4" fill="#ffffff" />
          <circle cx="750" cy="280" r="6.5" fill="#0066ff" opacity="0.75" />
          <circle cx="450" cy="180" r="5.5" fill="#3b82f6" opacity="0.65" />
          <circle cx="280" cy="370" r="7.5" stroke="#0066ff" strokeWidth="3" fill="#eff6ff" />
          <circle cx="640" cy="380" r="5" fill="#2563eb" opacity="0.7" />
        </svg>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px', position: 'relative', zIndex: 2 }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '30px' : (isTablet ? '40px' : '50px'), alignItems: 'center', marginBottom: isMobile ? '24px' : '40px', textAlign: isMobile ? 'center' : 'left' }}>
          
          {/* Left Hero Content exact ditto copy */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#e0f2fe', color: '#0369a1', padding: '8px 18px', borderRadius: '999px', fontWeight: '700', fontSize: isMobile ? '0.8rem' : '0.88rem', marginBottom: '16px', border: '1px solid #bae6fd' }}>
              <ShieldCheck size={18} color="#0284c7" />
              <span>Apex Visa House - Overseas Education & Immigration Services</span>
            </div>

            <h1 style={{ fontSize: isMobile ? '2.2rem' : (isTablet ? '2.6rem' : '3.0rem'), fontWeight: '800', lineHeight: '1.18', color: '#0f172a', marginBottom: '16px', fontFamily: 'Outfit, sans-serif' }}>
              Empowering dreams through world-class education consulting for over a decade
            </h1>

            <p style={{ fontSize: isMobile ? '1.05rem' : '1.15rem', color: '#475569', lineHeight: '1.6', marginBottom: isMobile ? '20px' : '24px', maxWidth: isMobile ? '100%' : '560px', marginInline: isMobile ? 'auto' : '0' }}>
              Helping individuals, families, students, and professionals navigate complex immigration processes with absolute confidence.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '12px' : '18px', flexWrap: 'wrap', justifyContent: isMobile ? 'center' : 'flex-start' }}>
              <button 
                onClick={() => onOpenModal('Free Eligibility Assessment')}
                style={{ 
                  background: '#0066ff', 
                  color: '#fff', 
                  border: 'none', 
                  padding: isMobile ? '14px 24px' : '16px 32px', 
                  borderRadius: '999px', 
                  fontWeight: '700', 
                  fontSize: isMobile ? '0.95rem' : '1.05rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  cursor: 'pointer',
                  boxShadow: '0 10px 25px rgba(0, 102, 255, 0.3)',
                  transition: 'transform 0.2s',
                  width: isMobile ? '100%' : 'auto',
                  justifyContent: 'center'
                }}
                onMouseOver={e => !isMobile && (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseOut={e => !isMobile && (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <span>Free Eligibility Assessment</span>
                <ArrowUpRight size={20} />
              </button>

              <button 
                onClick={() => onOpenModal('Book Consultation')}
                style={{ 
                  background: '#ffffff', 
                  color: '#0f172a', 
                  border: '2px solid #cbd5e1', 
                  padding: isMobile ? '14px 24px' : '16px 32px', 
                  borderRadius: '999px', 
                  fontWeight: '700', 
                  fontSize: isMobile ? '0.95rem' : '1.05rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  width: isMobile ? '100%' : 'auto',
                  justifyContent: 'center'
                }}
                onMouseOver={e => { e.currentTarget.style.borderColor = '#0066ff'; e.currentTarget.style.color = '#0066ff'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.color = '#0f172a'; }}
              >
                <span>Book Consultation</span>
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>

          {/* Right Hero Image: International Student / Study Abroad exact as requested */}
          <div style={{ position: 'relative', marginTop: isMobile ? '10px' : '0' }}>
            <div style={{ position: 'relative', borderRadius: isMobile ? '20px' : '32px', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)', border: isMobile ? '4px solid #ffffff' : '8px solid #ffffff' }}>
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80" 
                alt="International student celebrating global university admission and study visa success" 
                style={{ width: '100%', height: isMobile ? '260px' : (isTablet ? '320px' : '400px'), objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>

        </div>

        {/* FLOATING STAT CARDS & METRICS (Exact Ditto Copy of Reference Image) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginTop: '20px' }}>
          
          {/* Card 1: Global Destinations Flags */}
          <div style={{ background: '#ffffff', padding: '20px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.06)', border: '1px solid #f1f5f9' }}>
            <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#0f172a', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Globe size={18} color="#0066ff" />
              <span>Global Destinations</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem' }}>🇨🇦</div>
                <div style={{ fontSize: '0.72rem', fontWeight: '700', color: '#64748b', marginTop: '4px' }}>Canada</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem' }}>🇦🇺</div>
                <div style={{ fontSize: '0.72rem', fontWeight: '700', color: '#64748b', marginTop: '4px' }}>Australia</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem' }}>🇩🇪</div>
                <div style={{ fontSize: '0.72rem', fontWeight: '700', color: '#64748b', marginTop: '4px' }}>Germany</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem' }}>🇬🇧</div>
                <div style={{ fontSize: '0.72rem', fontWeight: '700', color: '#64748b', marginTop: '4px' }}>UK</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem' }}>🇺🇸</div>
                <div style={{ fontSize: '0.72rem', fontWeight: '700', color: '#64748b', marginTop: '4px' }}>US</div>
              </div>
            </div>
          </div>

          {/* Card 2: 24K+ Applications Processed */}
          <div style={{ background: '#ffffff', padding: '20px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.06)', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0066ff', flexShrink: 0 }}>
              <FileCheck size={32} />
            </div>
            <div>
              <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f172a', lineHeight: '1', fontFamily: 'Outfit, sans-serif' }}>10,000+</div>
              <div style={{ fontSize: '0.88rem', fontWeight: '600', color: '#64748b', marginTop: '6px' }}>Students Placed</div>
            </div>
          </div>

          {/* Card 3: Visa Approved */}
          <div style={{ background: '#ffffff', padding: '20px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.06)', border: '1px solid #f1f5f9', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#0066ff', color: '#fff', padding: '4px 12px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: '800', marginBottom: '10px' }}>
              <Globe size={12} />
              <span>Global Reach</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '1.8rem' }}>🌍</span>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a' }}>50+</div>
                <div style={{ fontSize: '0.78rem', fontWeight: '600', color: '#64748b' }}>Countries Served</div>
              </div>
            </div>
          </div>

          {/* Card 4: 98% Client Satisfaction Rate */}
          <div style={{ background: '#ffffff', padding: '20px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.06)', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d97706', flexShrink: 0 }}>
              <Star size={32} fill="#d97706" />
            </div>
            <div>
              <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#0f172a', lineHeight: '1', fontFamily: 'Outfit, sans-serif' }}>98%</div>
              <div style={{ fontSize: '0.88rem', fontWeight: '600', color: '#64748b', marginTop: '6px' }}>Success Rate</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

