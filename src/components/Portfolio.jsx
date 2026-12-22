import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn, X, Search, Sparkles, Send, ShieldCheck, MapPin, ChevronLeft, ChevronRight, Layers } from 'lucide-react';

import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const Portfolio = ({ hideHeader = false }) => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const categories = [
    'All',
    'Stonecrete Plaster',
    'Stonecrete Flooring',
    'Pebble Crete',
    'Brick Texture',
    'Micro Concrete',
    'Concrete Texture',
    'Granules Finish'
  ];

  const projects = (siteData.galleryItems || []).map((item, idx) => {
    const rawImages = [
      item.image,
      ...(Array.isArray(item.images) ? item.images : [])
    ].filter(Boolean);
    const uniqueImages = Array.from(new Set(rawImages));
    const coverImage = uniqueImages[0] || '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg';

    return {
      id: item.id || idx + 1,
      title: item.title || 'Architectural Surface',
      category: item.category || 'Stonecrete Plaster',
      image: coverImage,
      images: uniqueImages.length > 0 ? uniqueImages : [coverImage],
      desc: item.description || '',
      location: item.location || 'Bengaluru, Karnataka',
      application: 'Architectural Finish',
      subCategories: ['All', item.category || 'Stonecrete Plaster'],
    };
  });

  const openProjectLightbox = (project) => {
    setActivePhotoIdx(0);
    setLightboxImage(project);
  };

  const filteredProjects = projects.filter(project => {
    const matchesCategory = activeCategory === 'All' || project.subCategories.includes(activeCategory);
    const matchesSearch = searchQuery === '' || 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleInquireWhatsApp = (projectTitle) => {
    const text = `Hi ${contact.companyName} Team,\n\nI am interested in getting details and a quote for: ${projectTitle}. Please advise!`;
    window.open(contact.buildWhatsAppUrl(text), '_blank');
  };

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg-surface)', paddingTop: hideHeader ? '3rem' : undefined }}>
      <div className="container">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="section-header">
            <div className="badge">
              <ImageIcon size={14} />
              <span>Portfolio Gallery</span>
            </div>
            <h2 className="section-title">
              Turning Walls Into Architectural Statements
            </h2>
            <p className="section-subtitle">
              Explore our completed and ongoing projects and discover how 7Hills Wall Texture transforms ordinary surfaces into premium architectural finishes.
            </p>
          </div>
        )}

        {/* Gallery Quick Stats Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.25rem',
          marginBottom: '3rem',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem 1.75rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <Sparkles size={24} color="var(--accent-gold)" />
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>2700+ Projects</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Delivered Across South India</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <ShieldCheck size={24} color="var(--accent-gold)" />
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>100% Supply & Apply</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Company Trained Applicators</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <ImageIcon size={24} color="var(--accent-gold)" />
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>9 Texture Styles</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Stonecrete, Concrete & Pebble</div>
            </div>
          </div>
        </div>

        {/* Search Bar & Filter Category Tabs */}
        <div style={{ marginBottom: '3rem' }}>
          
          {/* Search Input Bar */}
          <div style={{
            maxWidth: '520px',
            margin: '0 auto 1.75rem auto',
            position: 'relative'
          }}>
            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search texture finishes (e.g. Stonecrete, Brick, Concrete)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem 1rem 0.8rem 2.8rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-full)',
                color: 'var(--text-main)',
                fontSize: '0.92rem',
                outline: 'none',
                boxShadow: 'var(--shadow-sm)'
              }}
            />
          </div>

          {/* Category Pill Buttons */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.6rem'
          }}>
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.55rem 1.2rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  border: activeCategory === cat ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                  background: activeCategory === cat ? 'var(--accent-gold)' : 'var(--bg-card)',
                  color: activeCategory === cat ? '#FFFFFF' : 'var(--text-main)',
                  transition: 'all 0.2s ease',
                  boxShadow: activeCategory === cat ? 'var(--shadow-glow)' : 'var(--shadow-sm)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Masonry Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.75rem'
        }}>
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              onClick={() => openProjectLightbox(project)}
              className="card"
              style={{
                padding: 0,
                cursor: 'pointer',
                overflow: 'hidden',
                position: 'relative',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div className="has-watermark" style={{
                height: '280px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                
                {/* Overlay on hover */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(17, 24, 39, 0.92) 0%, rgba(17, 24, 39, 0.35) 60%, transparent 100%)',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: 0.96,
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: 'var(--accent-gold)',
                      background: '#FFFFFF',
                      padding: '0.3rem 0.85rem',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid var(--border-subtle)',
                      boxShadow: 'var(--shadow-sm)'
                    }}>
                      {project.category}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      {project.images.length > 1 && (
                        <span style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: '#FFFFFF',
                          background: 'rgba(15, 23, 42, 0.78)',
                          padding: '0.3rem 0.65rem',
                          borderRadius: 'var(--radius-full)',
                          border: '1px solid rgba(255,255,255,0.25)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}>
                          <Layers size={12} color="var(--accent-gold)" />
                          <span>{project.images.length} Photos</span>
                        </span>
                      )}
                      <div style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.92)',
                        color: 'var(--accent-gold)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: 'var(--shadow-sm)'
                      }}>
                        <ZoomIn size={18} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-gold)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                      <MapPin size={13} />
                      <span>{project.location}</span>
                    </div>
                    <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '0.3rem', fontWeight: 700 }}>
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#E5E7EB', lineHeight: 1.5 }}>
                      {project.desc}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
            <h3>No texture projects match your search query or category filter.</h3>
            <button 
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="btn btn-secondary"
              style={{ marginTop: '1rem' }}
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Enhanced Lightbox Zoom Modal with direct WhatsApp inquiry */}
      {lightboxImage && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2000,
          background: 'rgba(17, 24, 39, 0.85)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }}
        onClick={() => setLightboxImage(null)}
        >
          <div 
            style={{
              position: 'relative',
              maxWidth: '920px',
              width: '100%',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setLightboxImage(null)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                zIndex: 20,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#FFFFFF',
                color: 'var(--text-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              <X size={20} />
            </button>

            <div className="has-watermark" style={{ position: 'relative', background: '#0F172A' }}>
              <img 
                src={lightboxImage.images[activePhotoIdx] || lightboxImage.image} 
                alt={`${lightboxImage.title} - Photo ${activePhotoIdx + 1}`} 
                style={{
                  width: '100%',
                  maxHeight: '60vh',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />

              {lightboxImage.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActivePhotoIdx((prev) => (prev - 1 + lightboxImage.images.length) % lightboxImage.images.length)}
                    aria-label="Previous Image"
                    style={{
                      position: 'absolute',
                      left: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 20,
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.92)',
                      color: '#111827',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
                    }}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePhotoIdx((prev) => (prev + 1) % lightboxImage.images.length)}
                    aria-label="Next Image"
                    style={{
                      position: 'absolute',
                      right: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      zIndex: 20,
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.92)',
                      color: '#111827',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
                    }}
                  >
                    <ChevronRight size={20} />
                  </button>
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(15, 23, 42, 0.8)',
                    color: '#FFFFFF',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    padding: '0.3rem 0.75rem',
                    borderRadius: '9999px',
                    zIndex: 20
                  }}>
                    {activePhotoIdx + 1} / {lightboxImage.images.length}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnail Strip for Multi-Image Surfaces */}
            {lightboxImage.images.length > 1 && (
              <div style={{
                display: 'flex',
                gap: '0.6rem',
                padding: '0.85rem 2rem 0 2rem',
                overflowX: 'auto'
              }}>
                {lightboxImage.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    style={{
                      width: '72px',
                      height: '54px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: activePhotoIdx === idx ? '2px solid var(--accent-gold)' : '2px solid transparent',
                      padding: 0,
                      cursor: 'pointer',
                      flexShrink: 0,
                      opacity: activePhotoIdx === idx ? 1 : 0.65,
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </button>
                ))}
              </div>
            )}

            <div style={{ padding: '1.75rem 2rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                {lightboxImage.subCategories.map((sc, i) => (
                  <span key={i} style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', background: 'var(--accent-gold-light)', padding: '0.25rem 0.65rem', borderRadius: '4px', fontWeight: 700 }}>
                    {sc}
                  </span>
                ))}
              </div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                {lightboxImage.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                {lightboxImage.desc}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Location: <strong style={{ color: 'var(--text-main)' }}>{lightboxImage.location}</strong>
                </div>

                <button 
                  onClick={() => handleInquireWhatsApp(lightboxImage.title)}
                  className="btn btn-whatsapp"
                  style={{ padding: '0.65rem 1.4rem', fontSize: '0.88rem' }}
                >
                  <Send size={16} />
                  <span>Inquire About This Finish</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Portfolio;
