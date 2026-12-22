import React, { useState } from 'react';
import { Briefcase, Building2, MapPin, Layers, ExternalLink, ArrowRight } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const ProjectShowcase = () => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);
  const about = siteData?.aboutPage || {};
  const showcases = about.projectShowcases && about.projectShowcases.length > 0 ? about.projectShowcases : [];
  const [activeFilter, setActiveFilter] = useState('All');

  if (showcases.length === 0) return null;

  // Extract unique categories for filter pills
  const categories = ['All', ...new Set(showcases.map(p => p.category).filter(Boolean))];

  const filteredShowcases = activeFilter === 'All'
    ? showcases
    : showcases.filter(p => p.category === activeFilter);

  return (
    <section style={{
      background: 'var(--bg-surface)',
      padding: '5rem 0',
      borderBottom: '1px solid var(--border-subtle)'
    }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="badge">
            <Briefcase size={14} />
            <span>Project Showcase</span>
          </div>
          <h2 className="section-title">
            {about.showcaseTitle || "Featured Client Projects & Landmark Executions"}
          </h2>
          <p className="section-subtitle">
            {about.showcaseSubtitle || "Explore prominent commercial, residential, and institutional landmarks finished with 7Hills wall textures and stonecrete."}
          </p>
        </div>

        {/* Filter Pills */}
        {categories.length > 2 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '3rem'
          }}>
            {categories.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveFilter(cat)}
                style={{
                  padding: '0.45rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  border: activeFilter === cat ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                  background: activeFilter === cat ? 'var(--accent-gold)' : 'var(--bg-card)',
                  color: activeFilter === cat ? '#000000' : 'var(--text-main)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: activeFilter === cat ? 'var(--shadow-glow)' : 'var(--shadow-sm)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Project Showcase Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {filteredShowcases.map((project, idx) => (
            <div 
              key={project.id || idx} 
              className="card hover-lift"
              style={{
                padding: 0,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)'
              }}
            >
              {/* Project Image Container */}
              <div style={{
                position: 'relative',
                height: '240px',
                overflow: 'hidden',
                background: '#0F172A'
              }}>
                <img 
                  src={project.image || "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg"} 
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  className="project-showcase-img"
                />

                {/* Category Badge Floating Top Left */}
                {project.category && (
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(0, 0, 0, 0.75)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(212, 175, 55, 0.5)',
                    borderRadius: '6px',
                    padding: '0.3rem 0.7rem',
                    color: 'var(--accent-gold)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}>
                    <Layers size={12} />
                    <span>{project.category}</span>
                  </div>
                )}

                {/* Location Badge Bottom Left */}
                {project.location && (
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    background: 'rgba(0, 0, 0, 0.75)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: '6px',
                    padding: '0.25rem 0.65rem',
                    color: '#E2E8F0',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}>
                    <MapPin size={12} color="var(--accent-gold)" />
                    <span>{project.location}</span>
                  </div>
                )}
              </div>

              {/* Project Content Area */}
              <div style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1
              }}>
                
                {/* Client Logo & Client Name Banner */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  paddingBottom: '0.9rem',
                  marginBottom: '1rem',
                  borderBottom: '1px solid var(--border-subtle)'
                }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    flexShrink: 0
                  }}>
                    {project.clientLogo ? (
                      <img 
                        src={project.clientLogo} 
                        alt={project.client || "Client"}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '3px' }}
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    ) : (
                      <Building2 size={20} color="var(--accent-gold)" />
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Client Partner
                    </div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {project.client || "Prestigious Client"}
                    </div>
                  </div>
                </div>

                {/* Project Title */}
                <h3 style={{
                  fontSize: '1.25rem',
                  color: 'var(--text-main)',
                  fontWeight: 800,
                  marginBottom: '0.6rem',
                  lineHeight: 1.3
                }}>
                  {project.title}
                </h3>

                {/* Short Description */}
                <p style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.92rem',
                  lineHeight: 1.65,
                  marginBottom: '1.25rem',
                  flexGrow: 1
                }}>
                  {project.description}
                </p>

                {/* Action Link / WhatsApp Inquiry */}
                <a
                  href={contact.buildWhatsAppUrl(`Hello 7Hills! I am interested in learning more about the ${project.title} execution.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--accent-gold)',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    textDecoration: 'none'
                  }}
                >
                  <span>Inquire Similar Project</span>
                  <ArrowRight size={15} />
                </a>

              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .hover-lift:hover .project-showcase-img {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default ProjectShowcase;
