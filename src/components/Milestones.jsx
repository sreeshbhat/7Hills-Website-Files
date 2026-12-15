import React from 'react';
import { Lightbulb, Handshake, Home, Wrench } from 'lucide-react';

const Milestones = () => {
  const milestonesData = [
    {
      icon: <Lightbulb size={36} />,
      number: '2700+',
      text: 'Projects Completed Across India'
    },
    {
      icon: <Handshake size={36} />,
      number: '360+',
      text: 'Corporate Clients Served'
    },
    {
      icon: <Home size={36} />,
      number: '240+',
      text: 'Unique Wall Texture, Plaster and Outdoor Flooring Products'
    },
    {
      icon: <Wrench size={36} />,
      number: '60+',
      text: 'Skilled, Company-Trained Applicators'
    }
  ];

  return (
    <section style={{
      background: 'var(--bg-primary)',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      padding: '4.5rem 0',
      position: 'relative',
      zIndex: 2
    }}>
      <div className="container">
        
        {/* Section Header matching screenshot */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem', position: 'relative' }}>
          
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: 800,
            color: 'var(--text-main)',
            letterSpacing: '-0.02em'
          }}>
            Our Milestones: A Testament to Excellence
          </h2>
        </div>

        {/* 4 Columns Grid with Vertical Dividers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem'
        }} className="milestones-grid">
          
          {milestonesData.map((item, idx) => (
            <div 
              key={idx}
              style={{
                textAlign: 'center',
                padding: '1.5rem 1rem',
                borderRight: idx < 3 ? '1px solid var(--border-subtle)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
              className="milestone-col"
            >
              {/* Gold Icon */}
              <div style={{
                color: 'var(--accent-gold)',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {item.icon}
              </div>

              {/* Big Gold Counter Number */}
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                color: 'var(--accent-gold)',
                fontFamily: 'var(--font-heading)',
                lineHeight: 1.1,
                marginBottom: '0.65rem'
              }}>
                {item.number}
              </div>

              {/* Subtitle Label */}
              <p style={{
                fontSize: '0.92rem',
                color: '#6B6560',
                lineHeight: 1.5,
                maxWidth: '220px',
                fontWeight: 500
              }}>
                {item.text}
              </p>

            </div>
          ))}

        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .milestones-grid {
            grid-template-columns: repeat(4, 1fr) !important;
          }
          .milestone-accent {
            display: block !important;
          }
        }
        @media (max-width: 991px) {
          .milestone-col {
            border-right: none !important;
            border-bottom: 1px solid var(--border-subtle);
            padding-bottom: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Milestones;
