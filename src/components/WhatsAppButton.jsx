import React from 'react';
import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const WhatsAppButton = () => {
  const { siteData } = useCMS();
  const visibility = siteData?.sectionVisibility || {};

  if (visibility.floatingWhatsAppButton === false) {
    return null;
  }

  const contact = getContactInfo(siteData);
  const message = siteData?.global?.whatsappMessage || 'Hi 7Hills Wall Texture, I would like to inquire about your wall texture and Stonecrete finishes.';

  return (
    <a 
      href={contact.buildWhatsAppUrl(message)} 
      target="_blank" 
      rel="noreferrer"
      aria-label="Chat on WhatsApp with 7Hills Wall Texture"
      style={{
        position: 'fixed',
        bottom: '28px',
        right: '28px',
        zIndex: 1500,
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        background: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px',
        boxShadow: '0 8px 30px rgba(37, 211, 102, 0.45)',
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.12)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <img 
        src="/images/whatsapp_icon.svg" 
        alt="WhatsApp Icon" 
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </a>
  );
};

export default WhatsAppButton;
