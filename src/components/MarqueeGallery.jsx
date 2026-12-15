import React from 'react';
import { Sparkles, Layers } from 'lucide-react';

const MarqueeGallery = () => {
  const row1Images = [
    { src: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg', title: 'Stonecrete Wall-Plaster', tag: 'Stonecrete' },
    { src: '/images/7hills/Selected%20Concrete%20Texture/C21.jpeg', title: 'Architectural Microcement Facade', tag: 'Concrete' },
    { src: '/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg', title: '3D Rustic Brick Texture', tag: 'Brick Texture' },
    { src: '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg', title: 'Seamless Micro Concrete', tag: 'Micro Concrete' },
    { src: '/images/7hills/Stonecrete%20flooring%20Selected/stone_crete_walkway_1_HD.webp', title: 'Anti-Skid Stonecrete Flooring', tag: 'Stonecrete Floor' },
    { src: '/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg', title: 'Exposed Pebble Crete Walkway', tag: 'Pebble Crete' }
  ];

  const row2Images = [
    { src: '/images/7hills/Bric%20Texture/Bric%20Texture%203.jpeg', title: 'Exposed Brickwork Wall', tag: 'Brickwork' },
    { src: '/images/7hills/Lime%20Plaster%20Selected/LP3.jpeg', title: 'Heritage Lime Plaster', tag: 'Lime Plaster' },
    { src: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%204.jpeg', title: 'Granular Stone Plaster', tag: 'Stone Plaster' },
    { src: '/images/7hills/Stonecrete%20flooring%20Selected/stone_crete_walkway_3_HD.webp', title: 'Stonecrete Courtyard Floor', tag: 'Flooring' },
    { src: '/images/7hills/Selected%20Concrete%20Texture/CE2.jpeg', title: 'Modern Industrial Concrete', tag: 'Concrete' },
    { src: '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected%203.jpeg', title: 'Polished Microtopping Wall', tag: 'Micro Concrete' }
  ];

  // Duplicate arrays to create continuous seamless looping marquee
  const loopRow1 = [...row1Images, ...row1Images, ...row1Images];
  const loopRow2 = [...row2Images, ...row2Images, ...row2Images];

  return (
    <section className="section" style={{ background: 'var(--bg-primary)', padding: '5rem 0', overflow: 'hidden' }}>
      <div className="container" style={{ marginBottom: '3rem' }}>
        <div className="section-header">
          <div className="badge">
            <Sparkles size={14} />
            <span>Interactive Texture Showcase</span>
          </div>
          <h2 className="section-title">
            Our Architectural Texture Library
          </h2>
          <p className="section-subtitle">
            Explore an infinite visual showcase of our premium wall finishes, concrete textures, and natural stone aggregate applications.
          </p>
        </div>
      </div>

      {/* Dual Row Continuous Marquee Container */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', overflow: 'hidden' }}>
        
        {/* ROW 1: Sliding Left to Right */}
        <div className="marquee-wrapper">
          <div className="marquee-track track-left-to-right">
            {loopRow1.map((item, idx) => (
              <div 
                key={idx} 
                className="marquee-card has-watermark"
              >
                <img src={item.src} alt={item.title} />
                <div className="marquee-overlay">
                  <span className="marquee-tag">{item.tag}</span>
                  <div className="marquee-title">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: Sliding Right to Left */}
        <div className="marquee-wrapper">
          <div className="marquee-track track-right-to-left">
            {loopRow2.map((item, idx) => (
              <div 
                key={idx} 
                className="marquee-card has-watermark"
              >
                <img src={item.src} alt={item.title} />
                <div className="marquee-overlay">
                  <span className="marquee-tag">{item.tag}</span>
                  <div className="marquee-title">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .marquee-wrapper {
          width: 100%;
          overflow: hidden;
          position: relative;
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }

        .marquee-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
        }

        .track-left-to-right {
          animation: marqueeLeftToRight 35s linear infinite;
        }

        .track-right-to-left {
          animation: marqueeRightToLeft 35s linear infinite;
        }

        .marquee-wrapper:hover .marquee-track {
          animation-play-state: paused;
        }

        .marquee-card {
          width: 320px;
          height: 210px;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          flex-shrink: 0;
          border: 1px solid var(--border-subtle);
          boxShadow: var(--shadow-sm);
          transition: transform 0.3s ease;
        }

        .marquee-card:hover {
          transform: scale(1.04);
        }

        .marquee-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .marquee-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(17, 24, 39, 0.85) 0%, rgba(17, 24, 39, 0.2) 60%, transparent 100%);
          padding: 1.2rem;
          display: flex;
          flex-direction: column;
          justifyContent: space-between;
          z-index: 10;
        }

        .marquee-tag {
          align-self: flex-start;
          font-size: 0.72rem;
          font-weight: 800;
          color: var(--accent-gold);
          background: #FFFFFF;
          padding: 0.25rem 0.65rem;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .marquee-title {
          font-size: 1rem;
          font-weight: 700;
          color: #FFFFFF;
        }

        @keyframes marqueeLeftToRight {
          0% {
            transform: translateX(-33.33%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        @keyframes marqueeRightToLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
      `}</style>
    </section>
  );
};

export default MarqueeGallery;
