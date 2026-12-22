import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, Facebook, Youtube, MessageCircle, ArrowUp } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const Footer = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishes = [
    { name: 'Stonecrete Texture', path: '/product/stonecrete-texture' },
    { name: 'Pebble Crete', path: '/product/pebble-crete' },
    { name: 'Brick Texture', path: '/product/brick-texture' },
    { name: 'Micro Concrete Texture', path: '/product/micro-concrete' },
    { name: 'Concrete Texture', path: '/product/concrete-texture' },
    { name: 'Wall Texture', path: '/product/wall-texture' },
    { name: 'Stone Finish & Grit', path: '/product/stone-grit' },
    { name: 'Granules Finish', path: '/product/granules-finish' },
    { name: 'Surface Preparation', path: '/product/surface-prep' }
  ];

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Who We Are', path: '/about' },
    { name: 'Products & Services', path: '/products' },
    { name: 'Project Gallery', path: '/gallery' },
    { name: 'How We Work', path: '/process' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <footer style={{
      background: '#111827',
      borderTop: '1px solid var(--border-subtle)',
      padding: '5rem 0 2rem 0',
      color: '#9CA3AF'
    }}>
      <div className="container">
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          
          {/* Col 1: Brand Info */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.25rem' }}>
              <img 
                src={contact.logoUrl} 
                alt={`${contact.companyName} Logo`} 
                style={{ height: '42px', width: 'auto', borderRadius: '6px' }} 
              />
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: '#FFF' }}>
                  {siteData?.global?.shortName || '7HILLS'}
                </div>
                <div style={{ fontSize: '0.65rem', color: 'var(--accent-gold)', fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                  {siteData?.global?.subName || 'Wall Texture'}
                </div>
              </div>
            </Link>

            <p style={{ fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '1.5rem', color: '#9CA3AF' }}>
              {contact.tagline}<br />
              {contact.description || 'Specializing in premium wall textures, Stonecrete finishes, concrete textures, and architectural decorative surface solutions.'}
            </p>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[
                { name: 'Instagram', icon: <Instagram size={18} />, href: contact.instagram },
                { name: 'Facebook', icon: <Facebook size={18} />, href: contact.facebook },
                { name: 'YouTube', icon: <Youtube size={18} />, href: contact.youtube },
                { name: 'WhatsApp', icon: <MessageCircle size={18} />, href: contact.buildWhatsAppUrl() }
              ].map((s, i) => (
                <a 
                  key={i} 
                  href={s.href} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFF',
                    transition: 'all 0.2s ease'
                  }}
                  aria-label={s.name}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--accent-gold)';
                    e.currentTarget.style.borderColor = 'var(--accent-gold)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Services / Product Showcase Links */}
          <div>
            <h4 style={{ fontSize: '1.05rem', color: '#FFF', marginBottom: '1.25rem', fontWeight: 700 }}>Our Finishes</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
              {finishes.map((f, idx) => (
                <li key={idx}>
                  <Link 
                    to={f.path} 
                    style={{ color: '#D1D5DB', transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-gold)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}
                  >
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation Quick Links */}
          <div>
            <h4 style={{ fontSize: '1.05rem', color: '#FFF', marginBottom: '1.25rem', fontWeight: 700 }}>Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
              {navLinks.map((n, idx) => (
                <li key={idx}>
                  <Link 
                    to={n.path} 
                    style={{ color: '#D1D5DB', transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-gold)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#D1D5DB'}
                  >
                    {n.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info & CTA */}
          <div>
            <h4 style={{ fontSize: '1.05rem', color: '#FFF', marginBottom: '1.25rem', fontWeight: 700 }}>Contact Info</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="var(--accent-gold)" />
                <a href={contact.telHref} style={{ color: '#FFF', fontWeight: 700 }}>{contact.primaryPhone}</a>
              </div>
              {contact.altPhone && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Phone size={16} color="var(--accent-gold)" />
                  <a href={contact.altTelHref} style={{ color: '#FFF', fontWeight: 700 }}>{contact.altPhone}</a>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={16} color="var(--accent-gold)" />
                <a href={contact.mailtoHref} style={{ color: '#D1D5DB' }}>{contact.email}</a>
              </div>
              <button 
                onClick={onOpenQuote}
                className="btn btn-primary"
                style={{ marginTop: '0.5rem', padding: '0.65rem 1.2rem', fontSize: '0.85rem' }}
              >
                Request Free Quote
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.85rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span>© {new Date().getFullYear()} <strong>7Hills Wall Texture</strong>. All Rights Reserved.</span>
            <span style={{ opacity: 0.4 }}>|</span>
            <span>
              Designed by{' '}
              <a 
                href="https://nexaweb.in" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ 
                  color: 'var(--accent-gold)', 
                  fontWeight: 700,
                  textDecoration: 'none',
                  transition: 'opacity 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
              >
                Nexaweb
              </a>
            </span>
          </div>

          <button 
            onClick={scrollToTop}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--accent-gold)',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
