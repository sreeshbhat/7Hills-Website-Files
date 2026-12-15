import React from 'react';
import { Building2, Sparkles } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

const ClientLogoSlider = () => {
  const { siteData } = useCMS();
  const about = siteData?.aboutPage || {};
  const logos = about.clientLogos && about.clientLogos.length > 0 ? about.clientLogos : [];

  if (logos.length === 0) return null;

  // Duplicate for smooth infinite looping
  const loopLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <section style={{
      background: 'var(--bg-primary)',
      padding: '4.5rem 0',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div className="container" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div className="badge" style={{ marginBottom: '0.8rem' }}>
          <Building2 size={14} />
          <span>Our Esteemed Clients</span>
        </div>
        <h2 style={{
          fontSize: 'clamp(1.75rem, 3.5vw, 2.3rem)',
          color: 'var(--text-main)',
          marginBottom: '0.6rem',
          fontWeight: 800
        }}>
          {about.clientLogosTitle || "Trusted by Leading Architects, Builders & Developers"}
        </h2>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '1rem',
          maxWidth: '650px',
          margin: '0 auto'
        }}>
          {about.clientLogosSubtitle || "Partnering with India's premier architectural firms, builders, and developers on luxury landmark developments."}
        </p>
      </div>

      {/* Infinite Scrolling Marquee Track */}
      <div className="client-logos-marquee">
        <div className="client-logos-track">
          {loopLogos.map((item, idx) => (
            <div key={idx} className="client-logo-item">
              <div className="client-logo-card">
                {item.logo ? (
                  <img 
                    src={item.logo} 
                    alt={item.name} 
                    className="client-logo-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                ) : (
                  <Building2 size={28} color="var(--accent-gold)" />
                )}
                <span className="client-logo-name">{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .client-logos-marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
          mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
        }

        .client-logos-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: clientScroll 32s linear infinite;
        }

        .client-logos-track:hover {
          animation-play-state: paused;
        }

        .client-logo-item {
          flex-shrink: 0;
        }

        .client-logo-card {
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: 12px;
          padding: 1.25rem 2rem;
          display: flex;
          alignItems: center;
          gap: 1rem;
          min-width: 220px;
          height: 80px;
          box-shadow: var(--shadow-sm);
          transition: all 0.3s ease;
        }

        .client-logo-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-gold);
          box-shadow: var(--shadow-md);
        }

        .client-logo-img {
          height: 38px;
          max-width: 70px;
          object-fit: contain;
          filter: grayscale(100%);
          opacity: 0.85;
          transition: all 0.3s ease;
        }

        .client-logo-card:hover .client-logo-img {
          filter: grayscale(0%);
          opacity: 1;
        }

        .client-logo-name {
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text-main);
          white-space: nowrap;
        }

        @keyframes clientScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50%));
          }
        }
      `}</style>
    </section>
  );
};

export default ClientLogoSlider;
