import React, { useState, useEffect } from 'react';
import { Calculator, Award, DollarSign, CheckCircle2, TrendingUp, Sparkles, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function InteractiveCalculator({ onOpenModal }) {
  const [activeTab, setActiveTab] = useState('cost'); // 'cost', 'eligibility', 'pr'
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Cost Calculator State
  const [country, setCountry] = useState('Canada');
  const [degree, setDegree] = useState('Master\'s / Post-Grad');
  const [tuitionBudget, setTuitionBudget] = useState(22000);
  const [lifestyle, setLifestyle] = useState('Standard');

  // Eligibility State
  const [englishScore, setEnglishScore] = useState('IELTS 7.5+ / PTE 73+');
  const [gpa, setGpa] = useState('3.5+ (First Class / Distinction)');
  const [workExp, setWorkExp] = useState('2-3 Years Professional');

  const getCostData = () => {
    const baseLiving = {
      'Canada': 20635,
      'Australia': 29710,
      'UK': 16000,
      'USA': 24000,
      'Germany': 11208
    }[country] || 20000;

    const multiplier = lifestyle === 'Economy' ? 0.85 : lifestyle === 'Premium' ? 1.35 : 1.0;
    const living = Math.round(baseLiving * multiplier);
    const total = tuitionBudget + living;
    const partTimeEarnings = Math.round(living * 0.65); // Estimated 20 hrs/week part time

    return { living, total, partTimeEarnings };
  };

  const getEligibilityScore = () => {
    let score = 75;
    if (englishScore.includes('7.5+')) score += 15;
    else if (englishScore.includes('6.5')) score += 10;
    else score += 5;

    if (gpa.includes('3.5+')) score += 10;
    else if (gpa.includes('3.0')) score += 6;

    if (workExp.includes('2-3') || workExp.includes('4+')) score += 5;

    return Math.min(score, 99);
  };

  const costData = getCostData();
  const eligibilityScore = getEligibilityScore();

  return (
    <section id="calculator" style={{ padding: '120px 0', position: 'relative', overflow: 'hidden', borderTop: '1px solid #bfdbfe', borderBottom: '1px solid #bfdbfe', color: '#0f172a' }}>
      
      {/* Exclusive Background Image Layer ONLY for Study Abroad Cost & Eligibility Estimator (`#calculator`) */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("https://thumbs.dreamstime.com/b/travel-backpack-grass-traveler-s-foots-green-spring-field-blue-sky-clouds-idyllic-scene-75972014.jpg")',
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
        
        {/* Section Header with ApexVisa High-Contrast Crisp Typography */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '36px' : '50px' }}>
          <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0066ff', padding: '6px 18px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: '800', letterSpacing: '0.08em', marginBottom: '16px', textTransform: 'uppercase' }}>
            • INTERACTIVE STUDENT TOOLKIT
          </div>
          <h2 style={{ fontSize: isMobile ? '2.1rem' : '2.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', lineHeight: '1.2' }}>
            Study Abroad Cost & Eligibility Estimator
          </h2>
          <p style={{ maxWidth: '660px', margin: '14px auto 0', color: '#475569', fontSize: isMobile ? '0.98rem' : '1.1rem', lineHeight: '1.65' }}>
            Simulate your entire investment and visa success probability in seconds. Trusted by over 12,000 international students worldwide.
          </p>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: isMobile ? '32px' : '45px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setActiveTab('cost')}
            style={{
              padding: isMobile ? '12px 18px' : '14px 28px',
              borderRadius: '999px',
              fontSize: isMobile ? '0.86rem' : '0.95rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s ease',
              border: activeTab === 'cost' ? '2px solid #0066ff' : '1.5px solid #cbd5e1',
              background: activeTab === 'cost' ? '#0066ff' : '#ffffff',
              color: activeTab === 'cost' ? '#ffffff' : '#0f172a',
              boxShadow: activeTab === 'cost' ? '0 8px 20px rgba(0, 102, 255, 0.3)' : '0 2px 6px rgba(0,0,0,0.04)'
            }}
          >
            <DollarSign size={18} />
            <span>1. Tuition & Living Estimator</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('eligibility')}
            style={{
              padding: isMobile ? '12px 18px' : '14px 28px',
              borderRadius: '999px',
              fontSize: isMobile ? '0.86rem' : '0.95rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s ease',
              border: activeTab === 'eligibility' ? '2px solid #0066ff' : '1.5px solid #cbd5e1',
              background: activeTab === 'eligibility' ? '#0066ff' : '#ffffff',
              color: activeTab === 'eligibility' ? '#ffffff' : '#0f172a',
              boxShadow: activeTab === 'eligibility' ? '0 8px 20px rgba(0, 102, 255, 0.3)' : '0 2px 6px rgba(0,0,0,0.04)'
            }}
          >
            <Award size={18} />
            <span>2. Visa Probability Matcher</span>
          </button>

          <button 
            onClick={() => setActiveTab('pr')}
            style={{
              padding: isMobile ? '12px 18px' : '14px 28px',
              borderRadius: '999px',
              fontSize: isMobile ? '0.86rem' : '0.95rem',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s ease',
              border: activeTab === 'pr' ? '2px solid #0066ff' : '1.5px solid #cbd5e1',
              background: activeTab === 'pr' ? '#0066ff' : '#ffffff',
              color: activeTab === 'pr' ? '#ffffff' : '#0f172a',
              boxShadow: activeTab === 'pr' ? '0 8px 20px rgba(0, 102, 255, 0.3)' : '0 2px 6px rgba(0,0,0,0.04)'
            }}
          >
            <TrendingUp size={18} />
            <span>3. PGWP & PR Simulator</span>
          </button>
        </div>

        {/* Tab Content Panel */}
        <div style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(16px)', padding: isMobile ? '24px 16px' : '52px', borderRadius: isMobile ? '24px' : '32px', border: '1px solid #ffffff', boxShadow: '0 25px 50px rgba(15, 23, 42, 0.12)' }}>
          
          {activeTab === 'cost' && (
            <div className="calculator-split-grid" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(340px, 1fr))', gap: isMobile ? '32px' : '50px', alignItems: 'center' }}>
              
              {/* Inputs */}
              <div>
                <h3 style={{ fontSize: isMobile ? '1.5rem' : '1.9rem', fontWeight: '800', marginBottom: isMobile ? '20px' : '28px', color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>
                  Configure Your Study Plan
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '20px' : '26px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Target Country</label>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {['Canada', 'Australia', 'UK', 'USA', 'Germany'].map(c => (
                        <button
                          key={c}
                          onClick={() => setCountry(c)}
                          style={{
                            padding: isMobile ? '8px 14px' : '10px 18px',
                            borderRadius: '12px',
                            border: country === c ? '2px solid #0066ff' : '1.5px solid #e2e8f0',
                            background: country === c ? '#0066ff' : '#f8fafc',
                            color: country === c ? '#ffffff' : '#475569',
                            fontWeight: '700',
                            fontSize: isMobile ? '0.88rem' : '0.95rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            boxShadow: country === c ? '0 6px 14px rgba(0, 102, 255, 0.28)' : 'none'
                          }}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Degree Level</label>
                    <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '10px' }}>
                      {['Master\'s / Post-Grad', 'Bachelor\'s / Undergrad'].map(d => (
                        <button
                          key={d}
                          onClick={() => setDegree(d)}
                          style={{
                            flex: 1,
                            padding: '12px 16px',
                            borderRadius: '12px',
                            border: degree === d ? '2px solid #0066ff' : '1.5px solid #e2e8f0',
                            background: degree === d ? '#0066ff' : '#f8fafc',
                            color: degree === d ? '#ffffff' : '#475569',
                            fontWeight: '700',
                            fontSize: isMobile ? '0.9rem' : '0.95rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            boxShadow: degree === d ? '0 6px 14px rgba(0, 102, 255, 0.28)' : 'none'
                          }}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '6px' }}>
                      <label style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0f172a' }}>Annual Tuition Budget</label>
                      <span style={{ fontWeight: '800', color: '#0066ff', fontSize: '1.15rem' }}>${tuitionBudget.toLocaleString()} / year</span>
                    </div>
                    <input 
                      type="range" 
                      min="10000" 
                      max="45000" 
                      step="1000"
                      value={tuitionBudget}
                      onChange={e => setTuitionBudget(Number(e.target.value))}
                      style={{ width: '100%', accentColor: '#0066ff', cursor: 'pointer', height: '8px', borderRadius: '4px' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b', marginTop: '6px', fontWeight: '600' }}>
                      <span>$10,000 (Economy)</span>
                      <span>$45,000 (Tier 1/Ivy)</span>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Lifestyle & Accommodation</label>
                    <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '10px' }}>
                      {['Economy', 'Standard', 'Premium'].map(l => (
                        <button
                          key={l}
                          onClick={() => setLifestyle(l)}
                          style={{
                            flex: 1,
                            padding: '12px',
                            borderRadius: '12px',
                            border: lifestyle === l ? '2px solid #0066ff' : '1.5px solid #e2e8f0',
                            background: lifestyle === l ? '#0066ff' : '#f8fafc',
                            color: lifestyle === l ? '#ffffff' : '#475569',
                            fontWeight: '700',
                            fontSize: isMobile ? '0.9rem' : '0.95rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            boxShadow: lifestyle === l ? '0 6px 14px rgba(0, 102, 255, 0.28)' : 'none'
                          }}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Output Results Card (High-Trust Navy ApexVisa Card) */}
              <div style={{ background: '#0f172a', color: '#ffffff', padding: isMobile ? '24px 18px' : '42px', borderRadius: isMobile ? '20px' : '28px', border: '1px solid #1e293b', boxShadow: '0 25px 50px rgba(15, 23, 42, 0.18)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ background: '#0066ff', color: '#ffffff', padding: '6px 14px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.06em' }}>
                    YEAR 1 FINANCIAL BLUEPRINT
                  </span>
                  <span style={{ fontSize: '0.78rem', color: '#10b981', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={16} /> VERIFIED BY EMBASSY NORMS
                  </span>
                </div>

                <div style={{ fontSize: isMobile ? '2.4rem' : '3.4rem', fontWeight: '800', color: '#ffffff', lineHeight: '1.1', marginBottom: '8px', fontFamily: 'Outfit, sans-serif' }}>
                  ${costData.total.toLocaleString()}
                </div>
                <div style={{ fontSize: isMobile ? '0.88rem' : '0.95rem', color: '#94a3b8', marginBottom: '24px' }}>
                  Estimated Total Requirement ({country} {country === 'UK' ? 'GBP Equivalent' : country === 'Germany' ? 'EUR Equivalent' : 'Currency'})
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid rgba(255,255,255,0.12)', borderBottom: '1px solid rgba(255,255,255,0.12)', padding: '20px 0', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: isMobile ? '0.92rem' : '1.02rem', gap: '10px' }}>
                    <span style={{ color: '#cbd5e1' }}>Tuition Fee Component</span>
                    <span style={{ fontWeight: '800', color: '#ffffff' }}>${tuitionBudget.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: isMobile ? '0.92rem' : '1.02rem', gap: '10px' }}>
                    <span style={{ color: '#cbd5e1' }}>Living Funds / GIC Requirement</span>
                    <span style={{ fontWeight: '800', color: '#60a5fa' }}>${costData.living.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: isMobile ? '0.92rem' : '1.02rem', gap: '10px' }}>
                    <span style={{ color: '#cbd5e1' }}>Est. Part-Time Work Earnings (20 hrs/wk)</span>
                    <span style={{ fontWeight: '800', color: '#10b981' }}>-${costData.partTimeEarnings.toLocaleString()} / yr</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', background: 'rgba(0, 102, 255, 0.18)', padding: '14px', borderRadius: '16px', marginBottom: '24px', borderLeft: '4px solid #0066ff' }}>
                  <Sparkles size={20} color="#60a5fa" style={{ flexShrink: 0 }} />
                  <div style={{ fontSize: isMobile ? '0.85rem' : '0.9rem', color: '#e2e8f0', lineHeight: '1.5' }}>
                    Our scholarship matching engine automatically screens you for <strong>Up to $8,000 in Merit Scholarships</strong> when our counselor reviews your transcripts!
                  </div>
                </div>

                <button 
                  onClick={() => onOpenModal(`Cost Plan: ${country} ${degree}`)}
                  style={{
                    width: '100%',
                    padding: isMobile ? '16px' : '18px',
                    borderRadius: '16px',
                    background: '#0066ff',
                    color: '#ffffff',
                    fontSize: isMobile ? '0.95rem' : '1.05rem',
                    fontWeight: '800',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    boxShadow: '0 10px 25px rgba(0, 102, 255, 0.45)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <span>Save Assessment & Claim Counselor</span>
                  <ArrowRight size={18} />
                </button>
              </div>

            </div>
          )}

          {activeTab === 'eligibility' && (
            <div className="calculator-split-grid" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(340px, 1fr))', gap: isMobile ? '32px' : '50px', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: isMobile ? '1.5rem' : '1.9rem', fontWeight: '800', marginBottom: isMobile ? '20px' : '28px', color: '#0f172a', fontFamily: 'Outfit, sans-serif' }}>
                  Check Visa Approval Probability
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '18px' : '24px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>English Language Proficiency</label>
                    <select 
                      value={englishScore}
                      onChange={e => setEnglishScore(e.target.value)}
                      style={{ width: '100%', padding: isMobile ? '14px' : '16px', borderRadius: '14px', background: '#f8fafc', border: '1.5px solid #cbd5e1', color: '#0f172a', fontSize: isMobile ? '0.9rem' : '0.98rem', fontWeight: '600', cursor: 'pointer' }}
                    >
                      <option value="IELTS 7.5+ / PTE 73+">IELTS Band 7.5+ or PTE 73+ (High Competency)</option>
                      <option value="IELTS 6.5 / PTE 60">IELTS Band 6.5 or PTE 60 (Standard Requirement)</option>
                      <option value="IELTS 6.0 / PTE 50">IELTS Band 6.0 or PTE 50 (Conditional/Pathway)</option>
                      <option value="Planning to take test soon">Planning to take test soon (Need Coaching)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Academic Standing (GPA / Percentage)</label>
                    <select 
                      value={gpa}
                      onChange={e => setGpa(e.target.value)}
                      style={{ width: '100%', padding: isMobile ? '14px' : '16px', borderRadius: '14px', background: '#f8fafc', border: '1.5px solid #cbd5e1', color: '#0f172a', fontSize: isMobile ? '0.9rem' : '0.98rem', fontWeight: '600', cursor: 'pointer' }}
                    >
                      <option value="3.5+ (First Class / Distinction)">3.5+ GPA / 80%+ (First Class / Distinction)</option>
                      <option value="3.0 - 3.4 (Second Class Upper)">3.0 - 3.4 GPA / 70-79% (Second Class Upper)</option>
                      <option value="2.5 - 2.9 (Standard Pass)">2.5 - 2.9 GPA / 60-69% (Standard Pass)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '10px' }}>Relevant Professional Work Experience</label>
                    <select 
                      value={workExp}
                      onChange={e => setWorkExp(e.target.value)}
                      style={{ width: '100%', padding: isMobile ? '14px' : '16px', borderRadius: '14px', background: '#f8fafc', border: '1.5px solid #cbd5e1', color: '#0f172a', fontSize: isMobile ? '0.9rem' : '0.98rem', fontWeight: '600', cursor: 'pointer' }}
                    >
                      <option value="2-3 Years Professional">2 - 3 Years Professional Experience</option>
                      <option value="4+ Years Senior Role">4+ Years Senior/Leadership Experience</option>
                      <option value="Fresh Graduate / Under 1 Year">Fresh Graduate / Internship Only</option>
                    </select>
                  </div>
                </div>
              </div>

              <div style={{ background: '#0f172a', color: '#ffffff', padding: isMobile ? '24px 18px' : '42px', borderRadius: isMobile ? '20px' : '28px', border: '1px solid #1e293b', boxShadow: '0 25px 50px rgba(15, 23, 42, 0.18)', textAlign: 'center' }}>
                <div style={{ width: isMobile ? '96px' : '120px', height: isMobile ? '96px' : '120px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', border: '3px solid #10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.25)' }}>
                  <span style={{ fontSize: isMobile ? '2.1rem' : '2.6rem', fontWeight: '800', color: '#10b981', fontFamily: 'Outfit, sans-serif' }}>{eligibilityScore}%</span>
                </div>
                
                <span style={{ background: '#10b981', color: '#ffffff', padding: '6px 16px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', letterSpacing: '0.06em' }}>
                  HIGH VISA APPROVAL PROBABILITY
                </span>

                <h4 style={{ fontSize: isMobile ? '1.35rem' : '1.6rem', fontWeight: '800', margin: '18px 0 10px 0', color: '#ffffff', fontFamily: 'Outfit, sans-serif' }}>
                  You Are Eligible For Fast-Track Processing!
                </h4>
                <p style={{ color: '#94a3b8', fontSize: isMobile ? '0.9rem' : '1rem', marginBottom: '26px', lineHeight: '1.65' }}>
                  Based on your <strong>{englishScore.split('/')[0]}</strong> and academic standing, our former consular review team projects a strong first-attempt approval profile.
                </p>

                <button 
                  onClick={() => onOpenModal(`Eligibility Score ${eligibilityScore}% Review`)}
                  style={{
                    width: '100%',
                    padding: isMobile ? '16px' : '18px',
                    borderRadius: '16px',
                    background: '#0066ff',
                    color: '#ffffff',
                    fontSize: isMobile ? '0.95rem' : '1.05rem',
                    fontWeight: '800',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    boxShadow: '0 10px 25px rgba(0, 102, 255, 0.45)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <span>Lock In Eligibility & Start Checklist</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'pr' && (
            <div className="calculator-pr-grid" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: isMobile ? '20px' : '30px' }}>
              <div style={{ background: '#f8fafc', padding: isMobile ? '24px 18px' : '36px', borderRadius: '24px', border: '1.5px solid #e2e8f0', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0066ff', padding: '6px 14px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', marginBottom: '16px' }}>
                    • CANADA TRACK
                  </div>
                  <h4 style={{ fontSize: isMobile ? '1.3rem' : '1.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px', fontFamily: 'Outfit, sans-serif' }}>Post-Graduation Work Permit (PGWP)</h4>
                  <p style={{ color: '#475569', fontSize: isMobile ? '0.92rem' : '1rem', marginBottom: '22px', lineHeight: '1.65' }}>
                    Complete a 2-year Master's degree and receive up to <strong>3 years of open work authorization</strong> anywhere in Canada. Direct integration with Express Entry & Provincial Nominee Programs (PNP).
                  </p>
                </div>
                <div style={{ fontWeight: '800', color: '#0066ff', fontSize: isMobile ? '0.88rem' : '0.92rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={18} color="#10b981" style={{ flexShrink: 0 }} /> Spouse Open Work Permit Eligible
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: isMobile ? '24px 18px' : '36px', borderRadius: '24px', border: '1.5px solid #e2e8f0', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0066ff', padding: '6px 14px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', marginBottom: '16px' }}>
                    • AUSTRALIA TRACK
                  </div>
                  <h4 style={{ fontSize: isMobile ? '1.3rem' : '1.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px', fontFamily: 'Outfit, sans-serif' }}>Subclass 485 Temporary Graduate</h4>
                  <p style={{ color: '#475569', fontSize: isMobile ? '0.92rem' : '1rem', marginBottom: '22px', lineHeight: '1.65' }}>
                    Australian Master's graduates secure between <strong>2 to 4 years of full work rights</strong>, with bonus regional point additions for campuses outside Sydney and Melbourne.
                  </p>
                </div>
                <div style={{ fontWeight: '800', color: '#0066ff', fontSize: isMobile ? '0.88rem' : '0.92rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={18} color="#10b981" style={{ flexShrink: 0 }} /> STEM & Healthcare PR Expedited
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: isMobile ? '24px 18px' : '36px', borderRadius: '24px', border: '1.5px solid #e2e8f0', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0066ff', padding: '6px 14px', borderRadius: '999px', fontSize: '0.78rem', fontWeight: '800', marginBottom: '16px' }}>
                    • UK & EUROPE TRACK
                  </div>
                  <h4 style={{ fontSize: isMobile ? '1.3rem' : '1.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px', fontFamily: 'Outfit, sans-serif' }}>2-Year Graduate Route / EU Blue Card</h4>
                  <p style={{ color: '#475569', fontSize: isMobile ? '0.92rem' : '1rem', marginBottom: '22px', lineHeight: '1.65' }}>
                    UK students get an automatic <strong>2-year stay back</strong> upon degree completion. Germany offers an <strong>18-month Job Seeker visa</strong> leading straight to permanent EU residency.
                  </p>
                </div>
                <div style={{ fontWeight: '800', color: '#0066ff', fontSize: isMobile ? '0.88rem' : '0.92rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={18} color="#10b981" style={{ flexShrink: 0 }} /> Zero Tuition Option in Germany
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
