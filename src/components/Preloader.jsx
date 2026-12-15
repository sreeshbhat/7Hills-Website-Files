import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Preloader = () => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [hidden, setHidden] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Reset state on route change / page open
    setProgress(0);
    setFadeOut(false);
    setHidden(false);

    const startTime = Date.now();
    const MIN_DURATION = 1000; // Minimum 1 second preloader display

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const calcProgress = Math.min(Math.floor((elapsed / MIN_DURATION) * 100), 100);

      setProgress(calcProgress);

      if (elapsed >= MIN_DURATION) {
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => {
            setHidden(true);
          }, 500);
        }, 150);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [location.pathname]);

  if (hidden) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 99999,
      background: 'var(--bg-primary)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s ease',
      opacity: fadeOut ? 0 : 1,
      transform: fadeOut ? 'scale(1.03)' : 'scale(1)',
      pointerEvents: fadeOut ? 'none' : 'all'
    }}>
      
      {/* Centered Logo Container with Pulsing Gold Aura */}
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        marginBottom: '2.5rem'
      }}>
        {/* Outer Ring Accent */}
        <div style={{
          width: '110px',
          height: '110px',
          borderRadius: '50%',
          border: '2px solid rgba(221, 160, 53, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          padding: '8px',
          boxShadow: '0 0 35px rgba(221, 160, 53, 0.25)'
        }}>
          {/* Animated Gold Ring Spinner */}
          <div style={{
            position: 'absolute',
            inset: '-3px',
            borderRadius: '50%',
            border: '2.5px solid transparent',
            borderTopColor: 'var(--accent-gold)',
            borderRightColor: 'var(--accent-gold)',
            animation: 'spin 1.2s linear infinite'
          }} />

          <img 
            src="/Logo.jpeg" 
            alt="7Hills Logo" 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              borderRadius: '50%'
            }}
          />
        </div>

        {/* Brand Name */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontSize: '1.75rem',
            fontWeight: 900,
            letterSpacing: '0.12em',
            color: 'var(--accent-gold)',
            textTransform: 'uppercase',
            lineHeight: 1.1,
            marginBottom: '0.35rem'
          }}>
            7HILLS WALL TEXTURE
          </h2>
          <p style={{
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            fontWeight: 700
          }}>
            Transforming Walls. Elevating Spaces.
          </p>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div style={{
        width: '240px',
        maxWidth: '80vw',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <div style={{
          width: '100%',
          height: '4px',
          background: 'var(--border-subtle)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #DDA035 0%, #F5C77E 100%)',
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.08s ease-out',
            boxShadow: '0 0 12px rgba(221, 160, 53, 0.8)'
          }} />
        </div>

        {/* Percentage Counter */}
        <div style={{
          fontSize: '0.9rem',
          fontWeight: 800,
          color: 'var(--text-main)',
          letterSpacing: '0.08em'
        }}>
          {progress}%
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

    </div>
  );
};

export default Preloader;
