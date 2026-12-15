import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const ElevatingDesign = () => {
  return (
    <section style={{
      background: 'var(--bg-primary)',
      padding: '5.5rem 0',
      position: 'relative',
      zIndex: 2,
      borderBottom: '1px solid var(--border-subtle)'
    }}>
      <div className="container">
        
        {/* Main 2-Column Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '4rem',
          alignItems: 'center',
          marginBottom: '4rem'
        }} className="elevating-grid">
          
          {/* Left Column: Texture Swatch Collage Graphic with Pill Tag */}
          <div style={{ position: 'relative' }}>
            <div className="watermark-overlay" style={{
              position: 'relative',
              borderRadius: '28px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '2px solid #FFFFFF'
            }}>
              <img 
                src="/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg" 
                alt="7Hills Texture Swatch Collage" 
                style={{
                  width: '100%',
                  height: '490px',
                  objectFit: 'cover'
                }}
              />
            </div>
          </div>

          {/* Right Column: Copy & Checklist matching screenshot */}
          <div>
            
            {/* Quote Title with Serif Italics for Architectural Feel */}
            <h2 className="serif-title" style={{
              fontSize: 'clamp(1.7rem, 3.4vw, 2.3rem)',
              color: 'var(--text-main)',
              lineHeight: 1.35,
              marginBottom: '1.25rem'
            }}>
              “Elevating Wall Design Through Custom Textures, Micro-Concrete & Stonecrete Applications”
            </h2>

            {/* Accent Ring Icon */}
            <div style={{
              width: '26px',
              height: '26px',
              borderRadius: '50%',
              border: '2px solid var(--accent-gold)',
              marginBottom: '1.25rem',
              opacity: 0.8
            }} />

            {/* Paragraph 1 */}
            <p style={{
              fontSize: '1.04rem',
              color: 'var(--text-muted)',
              lineHeight: 1.8,
              marginBottom: '1.25rem'
            }}>
              At <strong style={{ color: 'var(--accent-gold)' }}>7Hills Wall Texture</strong>, We Specialize In Transforming Ordinary Walls And Floors Into Enduring Works Of Design. With Decades Of Expertise, We Manufacture And Apply A Wide Range Of Decorative Wall Textures, Micro-Concrete Finishes, Anti-Skid Stonecrete Flooring, And Pebblecrete Surfaces — Engineered For Aesthetics, Durability, And Performance.
            </p>

            {/* Paragraph 2 */}
            <p style={{
              fontSize: '1.04rem',
              color: 'var(--text-muted)',
              lineHeight: 1.8,
              marginBottom: '2rem'
            }}>
              Whether It's A Villa Façade In Bengaluru, A Commercial Plaza In Hyderabad, Or A Landscape Pathway In Chennai — Our Textures And Finishes Are Trusted By Architects, Interior Designers, Landscape Consultants, Builders, And PMC Professionals Across South India.
            </p>

            {/* Sub-Card & Checklist Row */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.75rem',
              flexWrap: 'wrap'
            }}>
              {/* Texture Swatch Card */}
              <div style={{
                width: '170px',
                height: '170px',
                borderRadius: '20px',
                background: 'url(/images/stone_grit_closeup.png) center/cover',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: '#FFFFFF',
                boxShadow: 'var(--shadow-md)',
                position: 'relative',
                overflow: 'hidden',
                border: '2px solid #FFFFFF'
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.4)'
                }} />
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, lineHeight: 1.2, marginBottom: '0.2rem' }}>
                    India's Texture Experts
                  </div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.9, fontWeight: 600 }}>
                    Since 1997.
                  </div>
                </div>
              </div>

              {/* Checkmark Points */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flexGrow: 1 }}>
                
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: 'var(--accent-gold-light)',
                    color: 'var(--accent-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <div style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    Crafted Layers. Lasting Impressions.
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: 'var(--accent-gold-light)',
                    color: 'var(--accent-gold)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <div style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    Texture That Performs. Design That Endures.
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* Bottom Bar Statement & Button matching screenshot */}
        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div className="serif-title" style={{
            fontSize: 'clamp(1.15rem, 2.2vw, 1.4rem)',
            color: 'var(--text-main)',
            maxWidth: '750px'
          }}>
            “For Projects 2000 Sq. Ft. & Above – We Deliver End-to-End Supply & Apply Solutions.”
          </div>

          <Link to="/about" className="btn btn-primary" style={{ padding: '0.9rem 2.4rem' }}>
            <span>More About Us</span>
          </Link>
        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .elevating-grid {
            grid-template-columns: 0.95fr 1.05fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ElevatingDesign;
