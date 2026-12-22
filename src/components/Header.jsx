import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Mail, MessageCircle, Facebook, Linkedin, Instagram, Youtube, Menu, X, Sun, Moon, Phone, ArrowRight } from 'lucide-react';

import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const Header = ({ onOpenQuote, theme = 'light', onToggleTheme }) => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Who We Are', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Process', path: '/process' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <header style={{
      width: '100%',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease',
      boxShadow: scrolled ? 'var(--shadow-md)' : 'none'
    }}>
      {/* 1. Top Header Bar with Gold Slash */}
      <div style={{
        background: 'var(--bg-top-bar)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '0.65rem 0',
        position: 'relative',
        transition: 'background-color 0.3s ease'
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          
          {/* Logo & Brand Name with Diagonal Gold Slash Accent */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', position: 'relative' }}>
            <img 
              src={contact.logoUrl} 
              alt={`${contact.companyName} Logo`} 
              style={{
                height: '46px',
                width: 'auto',
                borderRadius: '6px',
                objectFit: 'contain'
              }}
            />
            <div>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                fontWeight: 900,
                color: 'var(--accent-gold)',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
                textTransform: 'uppercase'
              }}>
                {contact.companyName}
              </div>
              <div style={{
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase'
              }}>
                {contact.tagline}
              </div>
            </div>
          </Link>

          {/* Right Header Info Items (Address, Email, WhatsApp, Socials) */}
          <div style={{ display: 'none', alignItems: 'center', gap: '1.5rem' }} className="header-info-bar">
            
            {/* Address */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--accent-gold-light)',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <MapPin size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>Office Address</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{contact.address.split(',')[0] || 'Bengaluru'}</div>
              </div>
            </div>

            {/* Email */}
            <a href={contact.mailtoHref} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--accent-gold-light)',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Mail size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>Send Email</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{contact.email}</div>
              </div>
            </a>

            {/* Call / WhatsApp */}
            <a href={contact.telHref} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--accent-gold-light)',
                color: 'var(--accent-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <MessageCircle size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>Call / WhatsApp</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  {contact.primaryPhone}
                  {contact.altPhone ? ` | ${contact.altPhone}` : ''}
                </div>
              </div>
            </a>

            {/* Social Icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', borderLeft: '1px solid var(--border-subtle)', paddingLeft: '1rem' }}>
              {[
                { icon: <Facebook size={14} />, href: contact.facebook },
                { icon: <Linkedin size={14} />, href: 'https://linkedin.com' },
                { icon: <Instagram size={14} />, href: contact.instagram },
                { icon: <Youtube size={14} />, href: contact.youtube }
              ].map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: 'var(--accent-gold-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-muted)'
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* 2. Main Dark Charcoal Navigation Bar */}
      <div style={{
        background: 'var(--bg-nav-dark)',
        borderBottom: '2px solid var(--accent-gold)',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '56px'
        }}>
          
          {/* Desktop Navigation Links */}
          <nav style={{ display: 'none', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
            {navItems.map((item, idx) => (
              <NavLink 
                key={idx} 
                to={item.path}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--accent-gold)' : '#FFFFFF',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  padding: '0.4rem 0',
                  position: 'relative',
                  borderBottom: isActive ? '2px solid var(--accent-gold)' : '2px solid transparent',
                  transition: 'all 0.2s ease'
                })}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            style={{ color: '#FFF', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
            className="mobile-toggle"
            aria-label="Open Navigation Menu"
          >
            <Menu size={26} color="var(--accent-gold)" />
            <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FFFFFF' }}>MENU</span>
          </button>

          {/* Right Action Controls: Theme Switcher & Book Appointment Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            
            {/* Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: theme === 'dark' ? 'rgba(229, 168, 59, 0.2)' : 'rgba(255, 255, 255, 0.12)',
                color: '#FFFFFF',
                border: '1px solid rgba(221, 160, 53, 0.6)',
                borderRadius: 'var(--radius-full)',
                padding: '0.4rem 0.85rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Theme`}
              aria-label="Toggle Light/Dark Theme"
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={16} color="var(--accent-gold)" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon size={16} color="var(--accent-gold)" />
                  <span>Dark</span>
                </>
              )}
            </button>

            {/* Book Appointment / Get Quote Pill Button */}
            <button 
              onClick={onOpenQuote}
              style={{
                background: 'var(--accent-gold)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.9rem',
                padding: '0.55rem 1.4rem',
                borderRadius: 'var(--radius-full)',
                boxShadow: 'var(--shadow-glow)',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--accent-gold-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'var(--accent-gold)'}
            >
              Book Appointment
            </button>

          </div>

        </div>
      </div>

      {/* ----------------------------------------------------
         OFF-CANVAS MOBILE MENU DRAWER WITH BACKDROP & FADE
         ---------------------------------------------------- */}

      {/* Backdrop Overlay */}
      <div 
        onClick={() => setMobileMenuOpen(false)}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.72)',
          backdropFilter: 'blur(8px)',
          zIndex: 9999,
          opacity: mobileMenuOpen ? 1 : 0,
          pointerEvents: mobileMenuOpen ? 'all' : 'none',
          transition: 'opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      />

      {/* Off-Canvas Mobile Drawer Panel */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: '88vw',
        maxWidth: '360px',
        background: 'var(--bg-nav-dark)',
        borderLeft: '2px solid var(--accent-gold)',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.75rem 1.5rem',
        transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        overflowY: 'auto'
      }}>
        <div>
          {/* Drawer Header with Logo & Close Button */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            marginBottom: '1.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <img src="/Logo.jpeg" alt="7Hills Logo" style={{ height: '36px', borderRadius: '4px' }} />
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--accent-gold)' }}>7HILLS</div>
                <div style={{ fontSize: '0.62rem', color: '#AAA', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Wall Texture</div>
              </div>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(false)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              aria-label="Close Navigation"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
            {navItems.map((item, idx) => (
              <NavLink 
                key={idx}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: isActive ? 'var(--accent-gold)' : '#FFFFFF',
                  background: isActive ? 'rgba(221, 160, 53, 0.12)' : 'transparent',
                  fontWeight: isActive ? 800 : 600,
                  fontSize: '1.05rem',
                  padding: '0.8rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  borderLeft: isActive ? '3px solid var(--accent-gold)' : '3px solid transparent',
                  transition: 'all 0.2s ease'
                })}
              >
                <span>{item.name}</span>
                <ArrowRight size={16} opacity={0.6} />
              </NavLink>
            ))}
          </div>

          {/* Theme Mode Selector in Drawer */}
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span style={{ color: '#E5E7EB', fontSize: '0.9rem', fontWeight: 600 }}>Theme Mode</span>
            <button
              onClick={onToggleTheme}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: theme === 'dark' ? 'rgba(229, 168, 59, 0.25)' : 'rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                border: '1px solid rgba(221, 160, 53, 0.6)',
                borderRadius: 'var(--radius-full)',
                padding: '0.4rem 0.85rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={15} color="var(--accent-gold)" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon size={15} color="var(--accent-gold)" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Drawer Footer: Quick Call & Quote Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
          <a 
            href={contact.telHref}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
              padding: '0.75rem',
              background: 'rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--radius-sm)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.92rem'
            }}
          >
            <Phone size={16} color="var(--accent-gold)" />
            <span>Call: {contact.primaryPhone}</span>
          </a>

          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuote();
            }}
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.8rem', fontSize: '0.92rem' }}
          >
            <span>Book Appointment</span>
          </button>
        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .header-info-bar {
            display: flex !important;
          }
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
