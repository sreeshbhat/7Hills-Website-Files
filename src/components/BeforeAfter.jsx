import React, { useState } from 'react';
import { Sliders, Sparkles } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

const BeforeAfter = () => {
  const { siteData } = useCMS();
  const [positions, setPositions] = useState([50, 50, 50, 50]);

  const { badge, title, subtitle, items, beforeLabelCustom, afterLabelCustom } = siteData.beforeAfter || {};

  const comparisons = (items || []).map((item, idx) => ({
    id: item.id || idx + 1,
    title: item.title,
    subtitle: item.surface,
    beforeImg: item.beforeImage,
    afterImg: item.afterImage,
    beforeLabel: item.beforeLabel || beforeLabelCustom || 'Before : Base preparation',
    afterLabel: item.afterLabel || afterLabelCustom || 'AFTER: 7Hills Finish'
  }));

  const handlePositionChange = (index, value) => {
    const updated = [...positions];
    updated[index] = value;
    setPositions(updated);
  };

  return (
    <section className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        
        <div className="section-header">
          <div className="badge">
            <Sparkles size={14} />
            <span>{badge || "Visual Transformation Showcase"}</span>
          </div>
          <h2 className="section-title">
            {title || "Before & After Surface Transformations"}
          </h2>
          <p className="section-subtitle">
            {subtitle}
          </p>
        </div>

        {/* 4 Before & After Sliders Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
          {comparisons.map((item, idx) => (
            <div key={item.id} style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '2rem 1.5rem',
              boxShadow: 'var(--shadow-md)'
            }}>
              {/* Item Title Header */}
              <div style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-main)', marginBottom: '0.25rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
                  {item.subtitle}
                </p>
              </div>

              {/* Slider Container */}
              <div style={{
                position: 'relative',
                maxWidth: '960px',
                margin: '0 auto',
                height: '420px',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                
                {/* AFTER Image (Full background) */}
                <img 
                  src={item.afterImg} 
                  alt={item.afterLabel} 
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(255, 255, 255, 0.92)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid var(--accent-gold)',
                  color: 'var(--accent-gold)',
                  padding: '0.4rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  zIndex: 10,
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {item.afterLabel}
                </div>

                {/* BEFORE Image (Clipped) */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  bottom: 0,
                  width: `${positions[idx]}%`,
                  overflow: 'hidden',
                  borderRight: '3px solid var(--accent-gold)'
                }}>
                  <img 
                    src={item.beforeImg} 
                    alt={item.beforeLabel} 
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '960px',
                      height: '100%',
                      maxWidth: 'none',
                      objectFit: 'cover'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                    padding: '0.4rem 1rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    zIndex: 10,
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    {item.beforeLabel}
                  </div>
                </div>

                {/* Slider Divider Line & Knob */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${positions[idx]}%`,
                  width: '3px',
                  background: 'var(--accent-gold)',
                  transform: 'translateX(-50%)',
                  pointerEvents: 'none',
                  zIndex: 15
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--accent-gold)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.25)'
                  }}>
                    <Sliders size={18} />
                  </div>
                </div>

                {/* Range Input for Touch/Mouse Drag */}
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={positions[idx]} 
                  onChange={(e) => handlePositionChange(idx, e.target.value)}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    opacity: 0,
                    cursor: 'ew-resize',
                    zIndex: 20
                  }}
                  aria-label={`Drag ${item.title} comparison slider`}
                />
              </div>

              <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>
                ↔ Drag slider left/right to inspect transformation #{idx + 1}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BeforeAfter;
