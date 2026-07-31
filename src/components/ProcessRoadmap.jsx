import React, { useState, useEffect } from 'react';
import { ArrowRight, UserCheck, Search, FileText, Layers, ShieldCheck, Plane, Award, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ProcessRoadmap({ onOpenModal }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 1024 : false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const STEPS = [
    {
      num: 1,
      pillTitle: 'Free Assessment',
      title: 'Free Assessment & Counseling',
      subtitle: 'Profile & Eligibility Check',
      icon: <UserCheck size={34} color="#60a5fa" />,
      desc: 'Our senior counselors evaluate your academic transcripts, IELTS/PTE scores, and career goals to identify your highest-probability study abroad pathways.',
      tag: '100% Free Service',
      color: '#0066ff'
    },
    {
      num: 2,
      pillTitle: 'University & Courses',
      title: 'University & Course Selection',
      subtitle: '2,400+ Global Institutions',
      icon: <Search size={34} color="#60a5fa" />,
      desc: 'We filter through top-ranked universities across Canada, Australia, UK, USA, and Germany to shortlist programs tailored to your budget and work permit goals.',
      tag: 'Verified Programs',
      color: '#0066ff'
    },
    {
      num: 3,
      pillTitle: 'Scholarship Matching',
      title: 'Scholarship & Grant Matching',
      subtitle: 'Automatic Tuition Aid',
      icon: <Award size={34} color="#60a5fa" />,
      desc: 'Our scholarship matching engine automatically checks your profile against institutional grants, securing up to $8,000 in direct tuition fee reductions.',
      tag: 'Up to $8,000 Grant',
      color: '#0066ff'
    },
    {
      num: 4,
      pillTitle: 'Parallel Dual-Track',
      title: 'Parallel Dual-Track Filing',
      subtitle: 'Simultaneous Offer & Visa Prep',
      icon: <Layers size={34} color="#60a5fa" />,
      desc: 'While your university offer letter is processing, our advisory team simultaneously prepares your financial GIC proofs and visa dossier to save 6+ weeks.',
      tag: 'Saves 6+ Weeks',
      color: '#0066ff'
    },
    {
      num: 5,
      pillTitle: 'SOP & Documentation',
      title: 'SOP & Documentation Audit',
      subtitle: 'Bank-Grade Privacy Vault',
      icon: <FileText size={34} color="#60a5fa" />,
      desc: 'Senior editorial panels refine your Statement of Purpose while our bank-grade encrypted vault securely certifies your sponsor and financial documents.',
      tag: 'Bank-Grade Security',
      color: '#0066ff'
    },
    {
      num: 6,
      pillTitle: 'Consular Mock Prep',
      title: 'Consular Mock Interview Prep',
      subtitle: '1-on-1 Officer Simulation',
      icon: <ShieldCheck size={34} color="#60a5fa" />,
      desc: 'Former visa officers conduct realistic 1-on-1 mock consular interviews, coaching you on high-approval response structures and confidence building.',
      tag: '98.4% Approval Rate',
      color: '#0066ff'
    },
    {
      num: 7,
      pillTitle: 'Pre-Departure Support',
      title: 'Pre-Departure & Accommodation',
      subtitle: 'Seamless On-Campus Arrival',
      icon: <Plane size={34} color="#60a5fa" />,
      desc: 'We arrange your international student SIM card, verify your off-campus accommodation leasing, and connect you with our global alumni network.',
      tag: 'Smooth Arrival',
      color: '#0066ff'
    }
  ];

  // Auto cycle along the arch every 3.5 seconds, but stop if user interacts
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);
  
  const handleUserInteraction = (newStep) => {
    setIsAutoPlaying(false);
    setActiveStep(newStep);
  };

  const current = STEPS[activeStep];

  // Calculate positions along a clean, lowered quadratic Bezier curve (semi-circle / arc)
  const getNodePosition = (index) => {
    const total = STEPS.length;
    const t = index / (total - 1);
    
    // Quadratic Bezier formula matching SVG M 40 280 Q 500 40 960 280 exactly
    // Peak is at Y = 160px, ends at Y = 280px (well below section header text to prevent any overlap)
    // Compressed curve to save vertical space
    const x = Math.pow(1 - t, 2) * 40 + 2 * (1 - t) * t * 500 + Math.pow(t, 2) * 960;
    const y = Math.pow(1 - t, 2) * 180 + 2 * (1 - t) * t * 20 + Math.pow(t, 2) * 180;
    
    return { x, y };
  };

  // Generate a high-density 3D Dotted Sphere / World Map grid exact to the reference image
  const globeDots = React.useMemo(() => {
    const dots = [];
    const cx = 380;
    const cy = 480;
    const R = 360;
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
    <section id="roadmap" style={{ padding: isMobile ? '32px 0' : '40px 0', background: 'linear-gradient(180deg, #f0f7ff 0%, #e8f3ff 50%, #f0f7ff 100%)', color: '#0f172a', position: 'relative', overflow: 'hidden', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
      
      {/* High-Fidelity Dotted Wireframe Globe & Orbital Background */}
      <div style={{ position: 'absolute', top: isMobile ? '5%' : '-15%', left: isMobile ? '-10%' : '-18%', width: isMobile ? '120%' : '1150px', height: isMobile ? '100%' : '1150px', pointerEvents: 'none', zIndex: 0, opacity: isMobile ? 0.35 : 1 }}>
        <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          
          {/* Soft ambient aura behind globe */}
          <circle cx="380" cy="480" r="380" fill="url(#globeAura)" opacity="0.8" />
          <defs>
            <radialGradient id="globeAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#dbeafe" stopOpacity="0.5" />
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
          <circle cx="380" cy="480" r="360" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5 9" opacity="0.25" />
          <circle cx="380" cy="480" r="280" stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="4 8" opacity="0.2" />
          <ellipse cx="380" cy="480" rx="360" ry="140" stroke="#2563eb" strokeWidth="1.8" strokeDasharray="6 8" opacity="0.32" transform="rotate(-18 380 480)" />
          <ellipse cx="380" cy="480" rx="360" ry="250" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="5 8" opacity="0.26" transform="rotate(-18 380 480)" />
          <ellipse cx="380" cy="480" rx="160" ry="360" stroke="#2563eb" strokeWidth="1.6" strokeDasharray="5 8" opacity="0.28" transform="rotate(-18 380 480)" />
          <ellipse cx="380" cy="480" rx="270" ry="360" stroke="#2563eb" strokeWidth="1.3" strokeDasharray="4 7" opacity="0.22" transform="rotate(-18 380 480)" />

          {/* Sweeping Orbital Flight Trajectories */}
          <path d="M 220 340 Q 420 120 720 300" stroke="#0066ff" strokeWidth="2.5" fill="none" opacity="0.55" strokeDasharray="8 8" />
          <path d="M 310 600 Q 550 360 820 520" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.45" strokeDasharray="6 8" />
          <path d="M 140 500 Q 340 240 620 400" stroke="#2563eb" strokeWidth="2.2" fill="none" opacity="0.48" />

          {/* Iconic Hollow Blue Rings & Checkpoint Markers */}
          <circle cx="520" cy="520" r="10" stroke="#0066ff" strokeWidth="4" fill="#ffffff" />
          <circle cx="720" cy="300" r="6" fill="#0066ff" opacity="0.7" />
          <circle cx="420" cy="200" r="5" fill="#3b82f6" opacity="0.6" />
          <circle cx="280" cy="380" r="7" stroke="#0066ff" strokeWidth="3" fill="#eff6ff" />
          <circle cx="620" cy="400" r="4.5" fill="#2563eb" opacity="0.65" />
        </svg>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px', position: 'relative', zIndex: 10 }}>
        
        {/* Section Header with High-Contrast Crisp Typography */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '16px' : '24px' }}>
          <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0066ff', padding: '6px 18px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: '800', letterSpacing: '0.08em', marginBottom: '12px', textTransform: 'uppercase' }}>
            • STUDENT JOURNEY
          </div>
          <h2 style={{ fontSize: isMobile ? '1.8rem' : '2.4rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', lineHeight: '1.2' }}>
            Your 7-Step Path to Global Success
          </h2>
          <p style={{ maxWidth: '640px', margin: '8px auto 16px', color: '#475569', fontSize: isMobile ? '0.9rem' : '1rem', lineHeight: '1.5' }}>
            {isMobile 
              ? 'Tap any step along our interactive roadmap below or play the guide.'
              : 'Hover over any step along our curved student journey below or play the interactive guide to walk from initial counseling to on-campus arrival.'}
          </p>
          <button 
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            style={{
              background: isAutoPlaying ? '#f8fafc' : '#0066ff',
              color: isAutoPlaying ? '#0f172a' : '#ffffff',
              border: isAutoPlaying ? '1px solid #cbd5e1' : 'none',
              padding: '8px 16px',
              borderRadius: '999px',
              fontWeight: '700',
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: isAutoPlaying ? 'none' : '0 4px 12px rgba(0, 102, 255, 0.25)',
              transition: 'all 0.2s ease'
            }}
          >
            {isAutoPlaying ? '⏸ Pause Animation' : '▶ Play Animation'}
          </button>
        </div>

        {/* DESKTOP ONLY: 1000px CURVED ARCH / BRIDGE CONTAINER */}
        {!isMobile && (
          <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: '16px' }}>
            <div style={{ position: 'relative', height: '260px', width: '1000px', margin: '0 auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginBottom: '24px' }}>
              
              {/* SVG Curved Arch Line linking the nodes */}
              <svg style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1000px', height: '250px', overflow: 'visible', pointerEvents: 'none' }}>
                {/* Base slate curve */}
                <path
                  d="M 40 180 Q 500 20 960 180"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                {/* Animated glowing progress curve up to active step */}
                <path
                  d="M 40 180 Q 500 20 960 180"
                  fill="none"
                  stroke="#0066ff"
                  strokeWidth="6"
                  strokeDasharray="1100"
                  strokeDashoffset={1100 - (activeStep / (STEPS.length - 1)) * 1100}
                  style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.6s ease' }}
                />
              </svg>

              {/* Nodes positioned precisely along the curve with staggered cards for ZERO text overlap */}
              <div style={{ position: 'absolute', top: 0, left: '50%', width: '1000px', height: '250px', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
                {STEPS.map((step, idx) => {
                  const pos = getNodePosition(idx);
                  const isActive = idx === activeStep;
                  const isPassed = idx < activeStep;
                  const isTopRow = idx % 2 === 0;

                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => handleUserInteraction(idx)}
                      onClick={() => handleUserInteraction(idx)}
                      style={{
                        position: 'absolute',
                        left: `${pos.x}px`,
                        top: `${pos.y}px`,
                        transform: 'translate(-50%, -50%)',
                        cursor: 'pointer',
                        pointerEvents: 'auto',
                        zIndex: isActive ? 30 : 10,
                        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                      }}
                    >
                      {/* High-Contrast Card Container floating cleanly above/below */}
                      <div
                        style={{
                          position: 'absolute',
                          top: isTopRow ? '-44px' : '56px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          whiteSpace: 'nowrap',
                          fontSize: isActive ? '0.88rem' : '0.82rem',
                          fontWeight: isActive ? '800' : isPassed ? '700' : '600',
                          color: isActive 
                            ? '#0066ff' 
                            : isPassed 
                              ? '#ffffff' 
                              : '#64748b',
                          background: isActive 
                            ? '#eff6ff' 
                            : isPassed 
                              ? '#0f172a' 
                              : '#ffffff',
                          padding: '6px 16px',
                          borderRadius: '999px',
                          border: isActive 
                            ? '2px solid #0066ff' 
                            : isPassed 
                              ? '1.5px solid #0f172a' 
                              : '1px solid #cbd5e1',
                          boxShadow: isActive 
                            ? '0 8px 20px rgba(0, 102, 255, 0.22)' 
                            : isPassed 
                              ? '0 4px 12px rgba(15, 23, 42, 0.2)' 
                              : '0 2px 6px rgba(0,0,0,0.05)',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                          zIndex: isActive ? 40 : 20
                        }}
                      >
                        {step.pillTitle}
                      </div>

                      {/* Round Circle Node directly right at center of the curve point */}
                      <div
                        style={{
                          width: isActive ? '52px' : '44px',
                          height: isActive ? '52px' : '44px',
                          borderRadius: '50%',
                          background: isActive 
                            ? '#0066ff' 
                            : isPassed 
                              ? '#0f172a' 
                              : '#ffffff',
                          border: isActive 
                            ? '4px solid #ffffff' 
                            : isPassed 
                              ? '2px solid #0f172a' 
                              : '2px solid #cbd5e1',
                          boxShadow: isActive 
                            ? '0 10px 25px rgba(0, 102, 255, 0.45)' 
                            : isPassed 
                              ? '0 6px 16px rgba(15, 23, 42, 0.25)' 
                              : '0 4px 12px rgba(0,0,0,0.06)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isActive || isPassed ? '#ffffff' : '#475569',
                          fontSize: isActive ? '1.15rem' : '0.95rem',
                          fontWeight: '800',
                          fontFamily: 'Outfit, sans-serif',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      >
                        {step.num}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        )}

        {/* MOBILE & TABLET ONLY: SLEEK NATIVE INTERACTIVE STEPPER TRACKER */}
        {isMobile && (
          <div style={{ marginBottom: '28px' }}>
            
            {/* Top Segmented Progress Bar (1 to 7 dots connected by lines) */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px', marginBottom: '18px', position: 'relative' }}>
              
              {/* Background track line behind the dots */}
              <div style={{ position: 'absolute', top: '50%', left: '20px', right: '20px', height: '3px', background: '#cbd5e1', transform: 'translateY(-50%)', zIndex: 1 }} />
              
              {/* Active blue track line */}
              <div 
                style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: '20px', 
                  width: `calc(${(activeStep / (STEPS.length - 1)) * 100}% - ${activeStep === 0 ? '0px' : '30px'})`, 
                  height: '4px', 
                  background: '#0066ff', 
                  transform: 'translateY(-50%)', 
                  zIndex: 2,
                  transition: 'width 0.4s ease' 
                }} 
              />

              {STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                const isPassed = idx < activeStep;
                return (
                  <button
                    key={idx}
                    onClick={() => handleUserInteraction(idx)}
                    style={{
                      width: isActive ? '36px' : '30px',
                      height: isActive ? '36px' : '30px',
                      borderRadius: '50%',
                      background: isActive || isPassed ? '#0066ff' : '#ffffff',
                      border: isActive ? '3px solid #ffffff' : isPassed ? '2px solid #0066ff' : '2px solid #cbd5e1',
                      color: isActive || isPassed ? '#ffffff' : '#64748b',
                      fontWeight: '800',
                      fontSize: isActive ? '0.95rem' : '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      zIndex: 3,
                      boxShadow: isActive ? '0 0 0 4px rgba(0, 102, 255, 0.25), 0 4px 10px rgba(0,0,0,0.15)' : '0 2px 5px rgba(0,0,0,0.06)',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    {step.num}
                  </button>
                );
              })}
            </div>

            {/* Horizontal Scrollable Category Pills */}
            <div style={{ display: 'flex', overflowX: 'auto', gap: '8px', paddingBottom: '10px', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}>
              {STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={idx}
                    onClick={() => handleUserInteraction(idx)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '999px',
                      border: isActive ? '2px solid #0066ff' : '1px solid #cbd5e1',
                      background: isActive ? '#0066ff' : '#ffffff',
                      color: isActive ? '#ffffff' : '#0f172a',
                      fontWeight: '700',
                      fontSize: '0.82rem',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                      boxShadow: isActive ? '0 4px 12px rgba(0, 102, 255, 0.25)' : 'none',
                      transition: 'all 0.2s ease',
                      flexShrink: 0
                    }}
                  >
                    {step.pillTitle}
                  </button>
                );
              })}
            </div>

          </div>
        )}

        {/* CENTRAL ANIMATED STEP DETAIL PANEL (High-Trust Navy ApexVisa Card) */}
        <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 30 }}>
          
          <div style={{ padding: isMobile ? '20px 16px' : '28px 36px', borderRadius: isMobile ? '16px' : '24px', background: '#0f172a', color: '#ffffff', boxShadow: '0 25px 50px rgba(15, 23, 42, 0.15)', border: '1px solid #1e293b', transition: 'all 0.4s ease' }}>
            
            {/* Animated Icon & Badge */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: isMobile ? '52px' : '60px', height: isMobile ? '52px' : '60px', borderRadius: '16px', background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.3)' }}>
                {React.cloneElement(current.icon, { size: isMobile ? 24 : 28 })}
              </div>
 
              <span style={{ background: '#0066ff', color: '#ffffff', padding: '4px 14px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                STEP {current.num} OF 7 • {current.tag}
              </span>
            </div>
 
            {/* Title */}
            <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.8rem', fontWeight: '800', color: '#ffffff', marginBottom: '6px', fontFamily: 'Outfit, sans-serif', lineHeight: '1.25' }}>
              {current.title}
            </h3>
 
            <div style={{ fontSize: isMobile ? '0.85rem' : '0.95rem', fontWeight: '700', color: '#60a5fa', marginBottom: '12px' }}>
              {current.subtitle}
            </div>
 
            {/* Description */}
            <p style={{ color: '#cbd5e1', fontSize: isMobile ? '0.85rem' : '0.95rem', lineHeight: '1.5', maxWidth: '620px', margin: '0 auto 20px' }}>
              {current.desc}
            </p>
 
            {/* Action CTA Button */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                onClick={() => onOpenModal(`Start Step ${current.num}: ${current.title}`)}
                style={{ width: isMobile ? '100%' : 'auto', justifyContent: 'center', padding: isMobile ? '12px 20px' : '12px 28px', fontSize: isMobile ? '0.9rem' : '0.95rem', background: '#0066ff', color: '#ffffff', fontWeight: '800', borderRadius: '999px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 10px 25px rgba(0, 102, 255, 0.35)', transition: 'transform 0.2s' }}
                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <span>Begin Step {current.num} Consultation</span>
                <ArrowRight size={16} />
              </button>
            </div>
 
          </div>

          {/* Navigation Controls underneath */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginTop: '16px' }}>
            <button
              onClick={() => {
                handleUserInteraction((activeStep - 1 + STEPS.length) % STEPS.length);
              }}
              style={{ flex: 1, background: '#f8fafc', border: '1px solid #cbd5e1', color: '#0f172a', padding: '12px 18px', borderRadius: '999px', cursor: 'pointer', fontWeight: '700', fontSize: '0.88rem', transition: 'all 0.2s' }}
              onMouseOver={e => e.currentTarget.style.background = '#f1f5f9'}
              onMouseOut={e => e.currentTarget.style.background = '#f8fafc'}
            >
              ← Prev Step
            </button>

            <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#475569', whiteSpace: 'nowrap' }}>
              {current.num} / {STEPS.length}
            </div>

            <button
              onClick={() => {
                handleUserInteraction((activeStep + 1) % STEPS.length);
              }}
              style={{ flex: 1, background: '#f8fafc', border: '1px solid #cbd5e1', color: '#0f172a', padding: '12px 18px', borderRadius: '999px', cursor: 'pointer', fontWeight: '700', fontSize: '0.88rem', transition: 'all 0.2s' }}
              onMouseOver={e => e.currentTarget.style.background = '#f1f5f9'}
              onMouseOut={e => e.currentTarget.style.background = '#f8fafc'}
            >
              Next Step →
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
