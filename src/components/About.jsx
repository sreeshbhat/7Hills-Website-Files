import React from 'react';
import { Target, Compass, Award, Layers } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

const About = ({ hideTitle = false }) => {
  const { siteData } = useCMS();
  const about = siteData?.aboutPage || {};
  const shortIntro = siteData?.shortIntro || {};
  const global = siteData?.global || {};

  return (
    <section id="about" className="section" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        
        {/* Short Introduction Banner */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem 2rem',
          marginBottom: '5rem',
          textAlign: 'center',
          maxWidth: '960px',
          margin: '0 auto 5rem auto',
          position: 'relative',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div className="badge" style={{ marginBottom: '1rem' }}>
            <Layers size={14} />
            <span>{shortIntro.badge || "Short Introduction"}</span>
          </div>
          <p style={{
            fontSize: '1.25rem',
            lineHeight: 1.7,
            color: 'var(--text-main)',
            fontWeight: 500
          }}>
            {shortIntro.text ? (
              <span>{shortIntro.text}</span>
            ) : (
              <>At <strong style={{ color: 'var(--accent-gold)' }}>{global.companyName || "7Hills Wall Texture"}</strong>, we specialize in creating elegant, durable and distinctive wall finishes that transform spaces. From modern concrete effects to natural stone-inspired finishes, our team delivers quality workmanship with attention to every detail.</>
            )}
          </p>
        </div>

        {/* Main About Us Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '4rem',
          alignItems: 'center'
        }} className="about-grid">
          
          {/* Visual Presentation */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'relative',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-md)'
            }}>
              <img 
                src={about.image || "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%202.jpeg"} 
                alt="Professional Wall Texture Application by 7Hills" 
                style={{
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover'
                }}
              />
            </div>
            
            {/* Stat Floating Badge */}
            <div style={{
              position: 'absolute',
              bottom: '-25px',
              left: '20px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem 1.75rem',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem'
            }}>
              <Award size={36} color="var(--accent-gold)" />
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>100%</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Quality Materials & Workmanship</div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div>
            {!hideTitle && (
              <>
                <div className="badge">
                  <span>About Us</span>
                </div>

                <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                  {about.storyTitle || "Who We Are"}
                </h2>
              </>
            )}

            {about.storyParagraph1 ? (
              <p style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.75,
                marginBottom: '1.2rem'
              }}>
                {about.storyParagraph1}
              </p>
            ) : (
              <p style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.75,
                marginBottom: '1.2rem'
              }}>
                <strong>{global.companyName || "7Hills Wall Texture"}</strong> is a professional wall texture and decorative surface finishing company focused on transforming residential and commercial spaces with premium-quality finishes.
              </p>
            )}

            {about.storyParagraph2 ? (
              <p style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.75,
                marginBottom: '1.5rem'
              }}>
                {about.storyParagraph2}
              </p>
            ) : (
              <>
                <p style={{
                  color: 'var(--text-muted)',
                  fontSize: '1.05rem',
                  lineHeight: 1.75,
                  marginBottom: '1.2rem'
                }}>
                  We offer a wide range of interior and exterior wall texture solutions designed to enhance the appearance, character and durability of walls.
                </p>

                <p style={{
                  color: 'var(--text-muted)',
                  fontSize: '1.05rem',
                  lineHeight: 1.75,
                  marginBottom: '1.5rem'
                }}>
                  Our approach combines quality materials, skilled workmanship, proper surface preparation and attention to detail to deliver finishes that are both visually appealing and long-lasting. Whether you are designing a new home, renovating an existing property, or creating a distinctive commercial space, we work closely with our clients to achieve the desired finish and appearance.
                </p>
              </>
            )}

            {/* Key Pillars */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginTop: '2rem'
            }}>
              <div style={{
                padding: '0.85rem 1.1rem',
                background: 'var(--bg-card)',
                borderRadius: '8px',
                borderLeft: '4px solid var(--accent-gold)',
                fontSize: '0.92rem',
                fontWeight: 700,
                color: 'var(--text-main)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                Proper Surface Prep
              </div>
              <div style={{
                padding: '0.85rem 1.1rem',
                background: 'var(--bg-card)',
                borderRadius: '8px',
                borderLeft: '4px solid var(--accent-gold)',
                fontSize: '0.92rem',
                fontWeight: 700,
                color: 'var(--text-main)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                Long-Lasting Durability
              </div>
            </div>

          </div>

        </div>

        {/* Vision & Mission Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginTop: '6rem'
        }}>
          
          {/* Vision Card */}
          <div className="card" style={{ padding: '2.5rem' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '12px',
              background: 'var(--accent-gold-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-gold)',
              marginBottom: '1.5rem'
            }}>
              <Compass size={28} />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
              {about.visionTitle || "Our Vision"}
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
              {about.visionDesc || "To become a trusted name in premium wall textures and decorative surface finishes by delivering quality, creativity and customer satisfaction."}
            </p>
          </div>

          {/* Mission Card */}
          <div className="card" style={{ padding: '2.5rem' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '12px',
              background: 'var(--accent-gold-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-gold)',
              marginBottom: '1.5rem'
            }}>
              <Target size={28} />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
              {about.missionTitle || "Our Mission"}
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
              {about.missionDesc || "To transform ordinary surfaces into beautiful, durable and distinctive spaces through professional workmanship and innovative finishing solutions."}
            </p>
          </div>

        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 0.9fr 1.1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
