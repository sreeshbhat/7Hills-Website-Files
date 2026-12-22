import React from 'react';
import { Phone, Mail, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const Hero = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);
  return (
    <section id="home" style={{
      position: 'relative',
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      padding: '4.5rem 0 6rem 0',
      overflow: 'hidden',
      background: 'var(--bg-primary)'
    }}>
      {/* Light Grid Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `radial-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
        opacity: 0.8,
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3.5rem',
          alignItems: 'center'
        }} className="hero-grid">
          
          {/* Hero Content Column */}
          <div>
            {/* Tagline Badge */}
            <div className="badge">
              <span className="badge-dot"></span>
              <span>Transforming Walls. Elevating Spaces.</span>
            </div>

            {/* Main Headline */}
            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: '1.25rem',
              letterSpacing: '-0.02em',
              color: 'var(--text-main)'
            }}>
              Premium Wall Textures & <br />
              <span style={{
                color: 'var(--accent-gold)'
              }}>
                Stonecrete Finishes
              </span>
            </h1>

            {/* Subheadline */}
            <p style={{
              fontSize: 'clamp(1.05rem, 2vw, 1.2rem)',
              color: 'var(--text-muted)',
              maxWidth: '620px',
              marginBottom: '2rem',
              lineHeight: 1.7
            }}>
              Transform ordinary walls into stunning surfaces with premium-quality wall textures, Stonecrete finishes and decorative surface solutions.
            </p>

            {/* Category Tags */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '2.5rem'
            }}>
              {['Interior', 'Exterior', 'Residential', 'Commercial'].map((tag, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.5rem 1rem',
                  background: '#FFFFFF',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.88rem',
                  color: 'var(--text-main)',
                  fontWeight: 600,
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <CheckCircle2 size={16} color="var(--accent-gold)" />
                  <span>{tag}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '3rem'
            }}>
              <button onClick={onOpenQuote} className="btn btn-primary">
                <span>Get a Free Consultation</span>
                <ArrowRight size={18} />
              </button>

              <a href="#projects" className="btn btn-secondary">
                <span>View Our Projects</span>
              </a>
            </div>

            {/* Direct Contact Bar - Light Theme */}
            <div style={{
              padding: '1.25rem 1.5rem',
              background: '#FFFFFF',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              maxWidth: '580px'
            }}>
              <a href={contact.telHref} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  padding: '0.6rem',
                  borderRadius: '50%',
                  background: 'var(--accent-gold-light)',
                  color: 'var(--accent-gold)'
                }}>
                  <Phone size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Call Us Direct</div>
                  <div style={{ fontWeight: 800, color: 'var(--text-main)', fontSize: '1.05rem' }}>{contact.primaryPhone}</div>
                </div>
              </a>

              <div style={{ width: '1px', height: '32px', background: 'var(--border-subtle)' }} className="divider-line" />

              <a href={contact.mailtoHref} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  padding: '0.6rem',
                  borderRadius: '50%',
                  background: 'var(--accent-gold-light)',
                  color: 'var(--accent-gold)'
                }}>
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Email Inquiry</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.92rem' }}>{contact.email}</div>
                </div>
              </a>
            </div>

          </div>

          {/* Hero Visual Card Showcase */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'relative',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <img 
                src="/images/hero_concrete.png" 
                alt="7Hills Wall Texture Concrete Living Room Feature Wall" 
                style={{
                  width: '100%',
                  height: '480px',
                  objectFit: 'cover'
                }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(17, 24, 39, 0.88) 0%, transparent 60%)',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '2rem'
              }}>
                <div>
                  <div className="badge" style={{ marginBottom: '0.5rem', background: 'rgba(255,255,255,0.95)', border: 'none' }}>
                    <Sparkles size={12} color="var(--accent-gold)" />
                    <span style={{ color: 'var(--accent-gold)' }}>Featured Finish</span>
                  </div>
                  <h3 style={{ fontSize: '1.4rem', color: '#FFF', marginBottom: '0.2rem' }}>
                    Microcement Concrete & Stonecrete Elevation
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#E5E7EB' }}>
                    High-durability architectural wall finish for contemporary spaces.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Quality Badge */}
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-15px',
              background: '#FFFFFF',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem 1.25rem',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <ShieldCheck size={28} color="var(--accent-gold)" />
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-main)' }}>100% Quality Assurance</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Skilled Precision Application</div>
              </div>
            </div>

          </div>

        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
        @media (max-width: 600px) {
          .divider-line {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
