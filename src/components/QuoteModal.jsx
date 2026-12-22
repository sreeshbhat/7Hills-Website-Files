import React, { useState } from 'react';
import { X, Send, Calculator, Phone } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const QuoteModal = ({ isOpen, onClose, selectedService = 'Wall Texture' }) => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);
  const [finishType, setFinishType] = useState(selectedService);
  const [area, setArea] = useState(500);
  const [propertyType, setPropertyType] = useState('Residential');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const handleSendQuote = (e) => {
    e.preventDefault();

    // Send email notification to 7hillswalltexture@gmail.com in the background
    try {
      fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          service: `${finishType} (${propertyType})`,
          message: `Inquiry via Quote Modal:\n- Approx Area: ${area} Sq. Ft.\n- Property Type: ${propertyType}\n- Finish Choice: ${finishType}`,
          formSource: 'Pop-up Quote Calculator Modal'
        })
      }).catch(err => console.error('[Quote Modal Email Error]:', err));
    } catch (_) {}

    const msg = `Hi ${contact.companyName} Team,\n\nI would like a Free Quote for:\n- Name: ${name}\n- Phone: ${phone}\n- Finish Type: ${finishType}\n- Approx Area: ${area} Sq. Ft.\n- Property Type: ${propertyType}`;
    window.open(contact.buildQuoteWhatsAppUrl(msg), '_blank');
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 2500,
      background: 'rgba(17, 24, 39, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}
    onClick={onClose}
    >
      <div 
        style={{
          position: 'relative',
          maxWidth: '560px',
          width: '100%',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.25rem',
          boxShadow: 'var(--shadow-lg)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            color: 'var(--text-muted)'
          }}
        >
          <X size={22} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>
          <Calculator size={20} />
          <span style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Instant Consultation</span>
        </div>

        <h3 style={{ fontSize: '1.6rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
          Get a Free Quote & Assessment
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.75rem' }}>
          Select your wall finish preferences below for a direct recommendation and estimation.
        </p>

        <form onSubmit={handleSendQuote} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Select Finish Type</label>
            <select 
              value={finishType}
              onChange={(e) => setFinishType(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-main)',
                outline: 'none'
              }}
            >
              <option value="Stonecrete Wall-Plaster">Stonecrete Wall-Plaster (Exterior & Facades)</option>
              <option value="Stonecrete Flooring">Stonecrete Flooring (Heavy-Duty Flooring)</option>
              <option value="Pebble Crete">Pebble Crete (Exposed Pebble Aggregate)</option>
              <option value="Brick Texture">Brick Texture (Rustic Exposed Brickwork)</option>
              <option value="Micro Concrete Texture">Micro Concrete Texture (Seamless Microtopping)</option>
              <option value="Concrete Texture">Concrete Texture (Microcement)</option>
              <option value="Wall Texture">Wall Texture (Decorative Depth)</option>
              <option value="Stone Finish & Grit">Stone Finish & Grit</option>
              <option value="Granules Finish">Granules Finish</option>
              <option value="Surface Preparation">Surface Preparation Service</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Property Type</label>
              <select 
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Interior Feature">Interior Feature</option>
                <option value="Exterior Elevation">Exterior Elevation</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Approx. Area (Sq. Ft)</label>
              <input 
                type="number" 
                min="50" 
                max="50000" 
                value={area}
                onChange={(e) => setArea(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--text-main)',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Your Name *</label>
            <input 
              type="text" 
              required 
              placeholder="Enter your name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-main)',
                outline: 'none'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Phone Number *</label>
            <input 
              type="tel" 
              required 
              placeholder="9611376688" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-main)',
                outline: 'none'
              }}
            />
          </div>

          <button type="submit" className="btn btn-whatsapp" style={{ width: '100%', marginTop: '0.5rem' }}>
            <Send size={18} />
            <span>Send Request on WhatsApp ({contact.quotePhone})</span>
          </button>

          <a
            href={contact.quoteTelHref}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: 'var(--accent-gold)',
              textDecoration: 'none'
            }}
          >
            <Phone size={14} />
            <span>Or Call Quote Desk: {contact.quotePhone}</span>
          </a>
        </form>
      </div>
    </div>
  );
};

export default QuoteModal;
