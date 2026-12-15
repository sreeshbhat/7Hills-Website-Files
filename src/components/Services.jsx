import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Building2, Mountain, Sparkles, Grid, ShieldCheck, ArrowRight } from 'lucide-react';

const Services = ({ onSelectService, hideHeader = false }) => {
  const servicesList = [
    {
      id: 'stonecrete-texture',
      title: 'Stonecrete Texture',
      subtitle: 'Natural Stone Character & Aggregate',
      description: 'Achieve the authentic appearance and character of natural stone with a high-durability aggregate finish. Available in 2 specialized application options:',
      subOptions: [
        '1. Stonecrete Wall-Plaster (Exterior elevations, boundary walls & feature facades)',
        '2. Stonecrete Flooring (Heavy-duty seamless stone aggregate floor surfaces)'
      ],
      icon: <Mountain size={28} />,
      image: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg',
      featured: true,
      tags: ['Wall-Plaster Option', 'Flooring Option', 'Exterior Elevations', 'Weather Resistant']
    },
    {
      id: 'pebble-crete',
      title: 'Pebble Crete',
      subtitle: 'Exposed Natural Pebble Aggregate Finish',
      description: 'Distinctive exposed pebble coating providing rich organic texture and non-slip durability. Perfect for pathways, poolside decks, outdoor courtyards, landscape features, and decorative accent walls.',
      icon: <Sparkles size={28} />,
      image: '/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg',
      tags: ['Exposed Pebbles', 'Poolside Decks', 'Pathways & Courtyards', 'Accent Walls']
    },
    {
      id: 'brick-texture',
      title: 'Brick Texture',
      subtitle: 'Rustic & Exposed Brickwork Look',
      description: 'Authentic 3D brick texture and exposed brickwork finishes that add rustic warmth, character, and industrial flair to feature walls, cafe interiors, and exterior building facades.',
      icon: <Building2 size={28} />,
      image: '/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg',
      tags: ['Rustic Brickwork', '3D Wall Texture', 'Feature Walls', 'Exterior Facades']
    },
    {
      id: 'micro-concrete',
      title: 'Micro Concrete Texture',
      subtitle: 'Seamless Microtopping Coating',
      description: 'Ultra-thin, jointless micro concrete coating engineered to provide smooth, industrial-chic surfaces across interior walls, ceilings, and modern architectural flooring.',
      icon: <Building2 size={28} />,
      image: '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg',
      tags: ['Seamless Microtopping', 'Industrial Chic', 'Walls & Ceilings', 'High Adhesion']
    },
    {
      id: 'concrete-texture',
      title: 'Concrete Texture',
      subtitle: 'Modern Architectural Microcement',
      description: 'Create a modern architectural concrete finish for contemporary homes, offices, commercial spaces, feature walls, and exterior elevations.',
      perfectFor: ['Modern interiors', 'Feature walls', 'Exterior elevations', 'Commercial spaces'],
      icon: <Building2 size={28} />,
      image: '/images/7hills/Selected%20Concrete%20Texture/C21.jpeg',
      tags: ['Architectural Concrete', 'Microcement', 'Modern Facades']
    },
    {
      id: 'wall-texture',
      title: 'Wall Texture',
      subtitle: 'Depth, Character & Premium Appearance',
      description: 'Give your walls depth, character, and a premium appearance with our range of decorative wall textures. Suitable for both interior and exterior applications.',
      icon: <Layers size={28} />,
      image: '/images/7hills/Lime%20Plaster%20Selected/LP3.jpeg',
      tags: ['Interior & Exterior', 'Contemporary', 'Rustic & Natural']
    },
    {
      id: 'stone-grit',
      title: 'Stone Finish & Grit',
      subtitle: 'Natural Character & Distinctive Depth',
      description: 'Add a natural stone-inspired appearance to your walls using stone finish and grit textures. Provides a distinctive combination of texture, depth, and earthy mineral character.',
      icon: <Grid size={28} />,
      image: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%204.jpeg',
      tags: ['Natural Grit', 'Distinctive Depth', 'Rich Mineral Character']
    },
    {
      id: 'granules-finish',
      title: 'Granules Finish',
      subtitle: 'Unique Textured Appearance & Aggregate Depth',
      description: 'Granule-based finishes provide a unique textured appearance while adding visual depth to walls. Creates attractive decorative surfaces for residential and commercial spaces.',
      icon: <Sparkles size={28} />,
      image: '/images/7hills/Granules_.jpg',
      tags: ['Granule Aggregate', 'Residential', 'Commercial']
    },
    {
      id: 'surface-prep',
      title: 'Surface Preparation',
      subtitle: 'The Foundation of Workmanship',
      description: 'A high-quality finish begins with proper surface preparation. Our preparation process ensures optimal surface adhesion, crack resistance, and long-lasting durability.',
      icon: <ShieldCheck size={28} />,
      image: '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected%206.jpeg',
      tags: ['Superior Adhesion', 'Crack Protection', 'Long-Lasting Quality']
    }
  ];

  return (
    <section id="services" className="section" style={{ background: 'var(--bg-primary)', paddingTop: hideHeader ? '3rem' : undefined }}>
      <div className="container">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="section-header">
            <div className="badge">
              <span>Our Specialized Services</span>
            </div>
            <h2 className="section-title">
              Architectural Surface Finishes
            </h2>
            <p className="section-subtitle">
              From modern industrial concrete to natural stonecrete and granules, we offer comprehensive wall texture solutions tailored for residential and commercial projects.
            </p>
          </div>
        )}

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2rem'
        }}>
          {servicesList.map((service) => (
            <div 
              key={service.id} 
              className="card hover-lift"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '0',
                border: service.featured ? '2px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                boxShadow: service.featured ? 'var(--shadow-md)' : 'var(--shadow-sm)'
              }}
            >
              {/* Card Header Image with 7Hills Watermark */}
              <div className="has-watermark image-zoom-container" style={{
                position: 'relative',
                height: '220px',
                overflow: 'hidden'
              }}>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.06)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                
                {/* Floating Icon Badge */}
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  left: '15px',
                  background: 'var(--bg-surface)',
                  padding: '0.65rem',
                  borderRadius: '10px',
                  color: 'var(--accent-gold)',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 5
                }}>
                  {service.icon}
                </div>

                {service.featured && (
                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    background: 'var(--accent-gold)',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    padding: '0.35rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    textTransform: 'uppercase',
                    boxShadow: 'var(--shadow-sm)',
                    zIndex: 5
                  }}>
                    Most Popular
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.75rem', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.3rem' }}>
                    {service.subtitle}
                  </div>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
                    {service.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                    {service.description}
                  </p>

                  {/* Sub-Options List (e.g. Stonecrete Wall-Plaster & Flooring) */}
                  {service.subOptions && (
                    <div style={{
                      margin: '1rem 0',
                      padding: '1rem 1.15rem',
                      background: 'var(--accent-gold-light)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid rgba(221, 160, 53, 0.4)'
                    }}>
                      <div style={{ fontSize: '0.82rem', color: '#B47818', fontWeight: 800, marginBottom: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        2 Application Options Available:
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {service.subOptions.map((opt, idx) => (
                          <div key={idx} style={{
                            fontSize: '0.88rem',
                            color: 'var(--text-main)',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}>
                            <span style={{ color: 'var(--accent-gold)', fontWeight: 900 }}>✓</span>
                            <span>{opt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Perfect For List (if applicable) */}
                  {service.perfectFor && (
                    <div style={{
                      margin: '1rem 0',
                      padding: '1rem',
                      background: 'var(--bg-surface)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)'
                    }}>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-main)', fontWeight: 700, marginBottom: '0.5rem' }}>
                        Perfect for:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {service.perfectFor.map((item, idx) => (
                          <span key={idx} style={{
                            fontSize: '0.78rem',
                            color: 'var(--text-main)',
                            background: 'var(--bg-card)',
                            padding: '0.25rem 0.65rem',
                            borderRadius: '4px',
                            border: '1px solid var(--border-subtle)',
                            fontWeight: 500
                          }}>
                            • {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  {service.tags && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                      {service.tags.map((tag, idx) => (
                        <span key={idx} style={{
                          fontSize: '0.78rem',
                          color: 'var(--text-muted)',
                          background: 'var(--bg-surface)',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '4px',
                          border: '1px solid var(--border-subtle)'
                        }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Service Consultation & Details CTA */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '1rem' }}>
                  <Link 
                    to={`/product/${service.id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.35rem',
                      padding: '0.75rem 0.5rem',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <span>View Showcase</span>
                    <ArrowRight size={14} />
                  </Link>
                  <button 
                    onClick={() => onSelectService(service.title)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.75rem 0.5rem',
                      background: 'var(--accent-gold)',
                      border: 'none',
                      borderRadius: 'var(--radius-sm)',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <span>Get Quote</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
