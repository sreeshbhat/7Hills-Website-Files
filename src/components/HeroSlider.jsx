import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronUp, ChevronDown, ArrowRight } from 'lucide-react';

import { useCMS } from '../context/CMSContext';

const HeroSlider = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = siteData.heroSlider.map(slide => ({
    ...slide,
    badge: slide.badgeText || slide.badge,
    subtext: slide.subtitle || slide.subtext,
    btnPrimaryText: slide.primaryBtnText || 'Explore Finishes',
    btnPrimaryLink: slide.primaryBtnLink || '/products',
    btnSecondaryText: 'Request Quote',
    btnSecondaryAction: onOpenQuote
  }));

  // Continuous Auto Scroll 5-second interval timer
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlideData = slides[currentSlide];

  return (
    <section 
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        position: 'relative',
        minHeight: '82vh',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--bg-primary)',
        overflow: 'hidden'
      }}
    >
      {/* Light 7Hills Watermark Brand Image in Background */}
      <img 
        src="/Logo.jpeg" 
        alt="7Hills Watermark Emblem" 
        style={{
          position: 'absolute',
          top: '50%',
          left: '15%',
          transform: 'translate(-50%, -50%) scale(2.5)',
          opacity: 0.035,
          pointerEvents: 'none',
          filter: 'grayscale(100%) contrast(150%)',
          zIndex: 1
        }}
      />

      {/* Decorative Grid Pattern Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(rgba(221, 160, 53, 0.12) 1.5px, transparent 1.5px)`,
        backgroundSize: '36px 36px',
        opacity: 0.8,
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, padding: '3.5rem 1.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3rem',
          alignItems: 'center'
        }} className="hero-slider-grid">
          
          {/* Left Vertical Index Pagination & Content Column */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2.5rem' }}>
            
            {/* Left Vertical Number Index Pager (01, 02, 03, 04) matching Balaji screenshot */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
              paddingRight: '1rem',
              borderRight: '1px solid var(--border-subtle)'
            }}>
              {/* Decorative Ring Icon */}
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                border: '3px solid var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '0.5rem'
              }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-gold)' }} />
              </div>

              {/* Arrow Up */}
              <button 
                onClick={handlePrevSlide} 
                style={{ color: 'var(--text-muted)', padding: '0.2rem' }}
                aria-label="Previous Slide"
              >
                <ChevronUp size={20} />
              </button>

              {/* Number Index List */}
              {slides.map((slide, index) => {
                const isActive = currentSlide === index;
                const numString = `0${index + 1}`;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentSlide(index)}
                    style={{
                      fontSize: isActive ? '1.05rem' : '0.85rem',
                      fontWeight: isActive ? 800 : 500,
                      color: isActive ? 'var(--accent-gold)' : 'var(--text-dim)',
                      padding: '0.25rem 0',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    {numString}
                  </button>
                );
              })}

              {/* Arrow Down */}
              <button 
                onClick={handleNextSlide} 
                style={{ color: 'var(--text-muted)', padding: '0.2rem' }}
                aria-label="Next Slide"
              >
                <ChevronDown size={20} />
              </button>
            </div>

            {/* Main Text Content */}
            <div style={{ maxWidth: '640px' }}>
              
              {/* Pill Badge */}
              <div className="badge" style={{ marginBottom: '1.25rem', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                <span>{activeSlideData.badge}</span>
              </div>

              {/* Animated Slide Title */}
              <h1 style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                marginBottom: '1.25rem',
                color: 'var(--text-main)',
                letterSpacing: '-0.02em',
                minHeight: '130px'
              }}>
                {activeSlideData.title}
              </h1>

              {/* Subtext */}
              <p style={{
                fontSize: '1.1rem',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: '2.5rem'
              }}>
                {activeSlideData.subtext}
              </p>

              {/* Buttons matching Balaji screenshot style */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link to={activeSlideData.btnPrimaryLink} className="btn btn-primary" style={{ padding: '0.85rem 2.2rem' }}>
                  <span>{activeSlideData.btnPrimaryText}</span>
                  <ArrowRight size={18} />
                </Link>

                {activeSlideData.btnSecondaryAction ? (
                  <button onClick={activeSlideData.btnSecondaryAction} className="btn btn-secondary" style={{ padding: '0.85rem 2rem' }}>
                    <span>{activeSlideData.btnSecondaryText}</span>
                  </button>
                ) : (
                  <Link to={activeSlideData.btnSecondaryLink} className="btn btn-secondary" style={{ padding: '0.85rem 2rem' }}>
                    <span>{activeSlideData.btnSecondaryText}</span>
                  </Link>
                )}
              </div>

            </div>

          </div>

          {/* Right Visual Image Card Showcase */}
          <div style={{ position: 'relative' }}>
            <div className="watermark-overlay" style={{
              position: 'relative',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '4px solid var(--border-subtle)'
            }}>
              <img 
                src={activeSlideData.image} 
                alt={activeSlideData.title}
                style={{
                  width: '100%',
                  height: '460px',
                  objectFit: 'cover',
                  transition: 'opacity 0.5s ease-in-out'
                }}
              />
              <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                background: 'var(--bg-surface)',
                backdropFilter: 'blur(8px)',
                padding: '0.5rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: 'var(--accent-gold)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                Slide {currentSlide + 1} of 4 (Auto-Scrolling)
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-slider-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;
