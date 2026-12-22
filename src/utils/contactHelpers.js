export function cleanDigits(value = '') {
  return String(value || '').replace(/\D/g, '');
}

export function formatWhatsAppNumber(rawNumber, fallbackPhone = '9611376688') {
  const digits = cleanDigits(rawNumber) || cleanDigits(fallbackPhone) || '919611376688';
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

export function formatTelHref(rawPhone = '9611376688') {
  const cleaned = String(rawPhone || '').replace(/[^\d+]/g, '');
  return `tel:${cleaned || '9611376688'}`;
}

export function getContactInfo(siteData) {
  const global = siteData?.global || {};
  const contactPage = siteData?.contactPage || {};

  const primaryPhone = (global.phone || '9611376688').trim();
  const altPhone = (global.altPhone || '').trim();
  const whatsappNumber = formatWhatsAppNumber(global.whatsappNumber, primaryPhone);
  const quotePhone = (global.quotePhone || global.whatsappNumber || primaryPhone).trim();
  const quoteWhatsappNumber = formatWhatsAppNumber(global.quotePhone, whatsappNumber);
  const email = (global.email || '7hillswalltexture@gmail.com').trim();
  const address = (global.address || contactPage.experienceCenterAddress || 'Jayanagar 4th T Block, Bengaluru, Karnataka, India').trim();
  const companyName = (global.companyName || '7Hills Wall Texture').trim();
  const tagline = (global.tagline || 'Transforming Walls. Elevating Spaces.').trim();
  const description = (global.description || '').trim();
  const logoUrl = global.logoUrl || '/Logo.jpeg';

  const phonesDisplay = altPhone ? `${primaryPhone} / ${altPhone}` : primaryPhone;

  const buildWhatsAppUrl = (message = '') => {
    const base = `https://wa.me/${whatsappNumber}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  };

  const buildQuoteWhatsAppUrl = (message = '') => {
    const base = `https://wa.me/${quoteWhatsappNumber}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  };

  return {
    primaryPhone,
    altPhone,
    phonesDisplay,
    telHref: formatTelHref(primaryPhone),
    altTelHref: altPhone ? formatTelHref(altPhone) : null,
    whatsappNumber,
    quotePhone,
    quoteWhatsappNumber,
    quoteTelHref: formatTelHref(quotePhone),
    buildWhatsAppUrl,
    buildQuoteWhatsAppUrl,
    email,
    mailtoHref: `mailto:${email}`,
    address,
    companyName,
    tagline,
    description,
    logoUrl,
    instagram: global.instagram || 'https://instagram.com',
    facebook: global.facebook || 'https://facebook.com',
    youtube: global.youtube || 'https://youtube.com'
  };
}
