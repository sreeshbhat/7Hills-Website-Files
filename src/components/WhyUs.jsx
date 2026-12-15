import React from 'react';
import { Award, Sparkles, Home, ShieldCheck, Palette, HeartHandshake } from 'lucide-react';

const WhyUs = () => {
  const reasons = [
    {
      icon: <Award size={32} />,
      title: 'Quality Workmanship',
      description: 'We focus on precision, consistency and attention to detail in every project.'
    },
    {
      icon: <Sparkles size={32} />,
      title: 'Premium Finishes',
      description: 'We offer a wide range of modern and natural-looking decorative finishes.'
    },
    {
      icon: <Home size={32} />,
      title: 'Interior & Exterior Solutions',
      description: 'Our solutions can be customized for different spaces and applications.'
    },
    {
      icon: <ShieldCheck size={32} />,
      title: 'Professional Application',
      description: 'Proper application techniques help achieve a clean and consistent finish.'
    },
    {
      icon: <Palette size={32} />,
      title: 'Customized Designs',
      description: "Choose textures, patterns and finishes according to your project's style."
    },
    {
      icon: <HeartHandshake size={32} />,
      title: 'Customer Satisfaction',
      description: 'We aim to understand the client\'s requirements and deliver a finish that meets their expectations.'
    }
  ];

  return (
    <section id="why-us" className="section" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge">
            <span>Our Commitments</span>
          </div>
          <h2 className="section-title">
            Why Choose 7Hills Wall Texture?
          </h2>
          <p className="section-subtitle">
            We bring architectural craftsmanship, premium material selection, and rigorous quality control to every single wall project.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {reasons.map((reason, idx) => (
            <div 
              key={idx} 
              className="card hover-lift"
              style={{
                padding: '2.25rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '16px',
                background: 'var(--accent-gold-light)',
                border: '1px solid rgba(200, 109, 81, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-gold)',
                marginBottom: '1.5rem'
              }}>
                {reason.icon}
              </div>

              <h3 style={{ fontSize: '1.3rem', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
                {reason.title}
              </h3>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.65 }}>
                {reason.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyUs;
