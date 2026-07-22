import React, { useState } from 'react';
import { X, Sparkles, CheckCircle, CheckCircle2, ArrowRight, ShieldCheck, MapPin, Globe } from 'lucide-react';

export default function LeadCaptureModal({ isOpen, onClose, initialInterest }) {
  const [step, setStep] = useState(1); // 1: Form, 2: Success
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredBranch: 'TOR-01 Downtown Toronto',
    targetCountry: initialInterest || 'Canada Post-Graduate',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate instant form submission for counseling advisory team
    setStep(2);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            background: 'rgba(255,255,255,0.08)',
            border: 'none',
            color: '#fff',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s'
          }}
          onMouseOver={e => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
          onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
        >
          <X size={20} />
        </button>

        {step === 1 ? (
          <div>
            <div style={{ padding: '32px', borderBottom: '1px solid var(--border-glass)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge" style={{ marginBottom: 0 }}>100% FREE COUNSELING</span>
                <span style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', fontWeight: '600' }}>Direct Branch Priority</span>
              </div>
              <h3 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '6px' }}>Book Your Free Assessment</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                Fill out your profile below. Your inquiry will be immediately routed to our senior advisory team for an initial study abroad evaluation.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#cbd5e1', marginBottom: '6px' }}>Full Legal Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Alex Rivera"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    borderRadius: '14px',
                    background: 'rgba(0,0,0,0.4)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent-cyan)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-glass)'}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#cbd5e1', marginBottom: '6px' }}>Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: '14px',
                      background: 'rgba(0,0,0,0.4)',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#cbd5e1', marginBottom: '6px' }}>Phone / WhatsApp</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+1 (416) 555-0199"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: '14px',
                      background: 'rgba(0,0,0,0.4)',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#cbd5e1', marginBottom: '6px' }}>Target Destination / Track</label>
                  <input 
                    type="text" 
                    value={formData.targetCountry}
                    onChange={e => setFormData({...formData, targetCountry: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: '14px',
                      background: 'rgba(0, 242, 254, 0.08)',
                      border: '1px solid var(--accent-cyan)',
                      color: 'var(--accent-cyan)',
                      fontWeight: '600',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#cbd5e1', marginBottom: '6px' }}>Preferred Branch Location</label>
                  <select 
                    value={formData.preferredBranch}
                    onChange={e => setFormData({...formData, preferredBranch: e.target.value})}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: '14px',
                      background: '#070a12',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  >
                    <option value="TOR-01 Downtown Toronto">TOR-01 Downtown Toronto</option>
                    <option value="TOR-02 North Campus">TOR-02 North Campus</option>
                    <option value="VAN-01 Vancouver Central">VAN-01 Vancouver Central</option>
                    <option value="LON-01 London UK Office">LON-01 London UK Office</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.05rem', marginTop: '10px' }}
              >
                <Sparkles size={18} />
                <span>Submit Assessment Request</span>
                <ArrowRight size={18} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Protected by 256-bit SSL & Strict Student Confidentiality Protocols
                </span>
              </div>
            </form>
          </div>
        ) : (
          <div className="modal-content" style={{ textAlign: 'center', padding: '48px 36px' }}>
          <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', border: '2px solid #10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
            <CheckCircle2 size={38} color="#10b981" />
          </div>
          
          <h3 style={{ fontSize: '1.8rem', marginBottom: '12px', color: '#fff' }}>
            Consultation Request Received!
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', marginBottom: '24px', lineHeight: '1.6' }}>
            Thank you, **{formData.fullName}**! Your profile evaluation request has been securely logged with our advisory team. A dedicated senior counselor will reach out to you within **2 business hours** with your initial study abroad assessment.
          </p>

          <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--border-glow)', borderRadius: '16px', padding: '18px', textAlign: 'left', marginBottom: '28px' }}>
            <div style={{ fontSize: '0.8rem', color: '#60a5fa', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>
              ✦ NEXT STEPS FOR YOUR PROFILE
            </div>
            <div style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: '1.5' }}>
              We are reviewing your eligibility for **{formData.destination}**. Prepare digital copies of your academic transcripts and language test scores (`IELTS/PTE`) for your upcoming counselor session.
            </div>
          </div>

          <button 
            onClick={onClose} 
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
          >
            Return to Study Portal
          </button>
        </div>
        )}

      </div>
    </div>
  );
}
