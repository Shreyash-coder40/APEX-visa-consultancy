import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

export default function BlogSection({ onOpenModal }) {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth <= 1024 && windowWidth > 768;

  const BLOG_POSTS = [
    {
      id: 1,
      category: 'Study Abroad',
      title: 'Top 10 High-Paying Part-Time Jobs for International Students in Australia',
      excerpt: 'Discover the most lucrative and flexible part-time opportunities in Australia that can help cover your living expenses while studying.',
      date: 'Oct 15, 2023',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: true
    },
    {
      id: 2,
      category: 'Immigration Updates',
      title: 'Canada’s New PGWP Rules: What You Need to Know for 2024',
      excerpt: 'A comprehensive breakdown of the latest policy changes to the Post-Graduation Work Permit program and how they impact international graduates.',
      date: 'Nov 02, 2023',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false
    },
    {
      id: 3,
      category: 'Scholarships',
      title: 'How to Secure a Fully Funded Master\'s Degree in Germany',
      excerpt: 'Step-by-step guide on navigating the DAAD scholarship system, crafting a winning motivation letter, and finding English-taught programs.',
      date: 'Nov 12, 2023',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      featured: false
    }
  ];

  return (
    <section id="blog" style={{ padding: isMobile ? '60px 0' : '100px 0', background: '#f8fafc', color: '#0f172a', position: 'relative', overflow: 'hidden' }}>
      
      {/* Decorative Background Elements */}
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(0, 102, 255, 0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        
        {/* Header Section */}
        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'flex-end', marginBottom: isMobile ? '32px' : '48px', gap: '20px' }}>
          <div style={{ maxWidth: '600px' }}>
            <div style={{ display: 'inline-block', background: '#eff6ff', color: '#0066ff', padding: '6px 16px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: '800', letterSpacing: '0.06em', marginBottom: '12px', textTransform: 'uppercase' }}>
              • LATEST INSIGHTS & NEWS
            </div>
            <h2 style={{ fontSize: isMobile ? '2.2rem' : '2.8rem', fontWeight: '800', color: '#0f172a', fontFamily: 'Outfit, sans-serif', lineHeight: '1.2' }}>
              Visa & Education Blog
            </h2>
          </div>
          <button 
            onClick={() => onOpenModal('View All Articles')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              background: 'transparent',
              color: '#0066ff',
              border: '2px solid #0066ff',
              borderRadius: '999px',
              fontWeight: '700',
              fontSize: '0.95rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={e => {
              e.currentTarget.style.background = '#0066ff';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseOut={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#0066ff';
            }}
          >
            <BookOpen size={18} />
            <span>View All Articles</span>
          </button>
        </div>

        {/* Blog Post Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(320px, 1fr))', gap: isMobile ? '24px' : '32px' }}>
          {BLOG_POSTS.map((post) => (
            <div 
              key={post.id}
              style={{
                background: '#ffffff',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(15, 23, 42, 0.04)',
                transition: 'all 0.3s ease',
                border: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer'
              }}
              onMouseOver={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(15, 23, 42, 0.08)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(15, 23, 42, 0.04)';
              }}
              onClick={() => onOpenModal(`Read Blog: ${post.title}`)}
            >
              <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <img 
                  src={post.image} 
                  alt={post.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', top: '16px', left: '16px', background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(8px)', padding: '6px 14px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '800', color: '#0066ff', textTransform: 'uppercase' }}>
                  {post.category}
                </div>
              </div>

              <div style={{ padding: isMobile ? '24px' : '32px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: isMobile ? '1.3rem' : '1.45rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px', lineHeight: '1.4', fontFamily: 'Outfit, sans-serif' }}>
                  {post.title}
                </h3>
                
                <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '24px', flexGrow: 1 }}>
                  {post.excerpt}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0066ff', fontWeight: '700', fontSize: '0.95rem', marginTop: 'auto' }}>
                  <span>Read Full Article</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
