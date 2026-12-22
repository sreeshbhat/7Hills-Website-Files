import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, Instagram, Facebook, Youtube, CheckCircle2 } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const Contact = ({ onOpenQuote, initialService = '' }) => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);
  const cp = siteData?.contactPage || {};
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: initialService || 'Wall Texture',
    projectType: 'Residential',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: `${formData.service} (${formData.projectType})`,
          message: formData.message,
          formSource: 'Contact Us Page (Detailed Form)'
        })
      });
    } catch (err) {
      console.error('[Contact Form Email Error]:', err);
    } finally {
      setIsSending(false);
      const text = `Hi ${contact.companyName} Team,\n\nMy Name: ${formData.name}\nPhone: ${formData.phone}\nProject Type: ${formData.projectType}\nSelected Finish: ${formData.service}\nMessage: ${formData.message}`;
      window.open(contact.buildWhatsAppUrl(text), '_blank');
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '4rem',
          alignItems: 'start'
        }} className="contact-grid">
          
          {/* Left Column: Direct Info & CTAs */}
          <div>
            <div className="badge">
              <span>Get In Touch</span>
            </div>

            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
              Let's Transform Your Walls
            </h2>

            <p style={{
              color: 'var(--text-muted)',
              fontSize: '1.1rem',
              lineHeight: 1.7,
              marginBottom: '2.5rem'
            }}>
              Have a project in mind? Get in touch with <strong>7Hills Wall Texture</strong> to discuss your requirements and explore the right finish for your space.
            </p>

            {/* Direct Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
              
              {/* Phone Card */}
              <a href={contact.telHref} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                padding: '1.25rem 1.5rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{
                  padding: '0.8rem',
                  borderRadius: '12px',
                  background: 'var(--accent-gold-light)',
                  color: 'var(--accent-gold)'
                }}>
                  <Phone size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Phone Number</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {contact.phonesDisplay}
                  </div>
                </div>
              </a>

              {/* Email Card */}
              <a href={contact.mailtoHref} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                padding: '1.25rem 1.5rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{
                  padding: '0.8rem',
                  borderRadius: '12px',
                  background: 'var(--accent-gold-light)',
                  color: 'var(--accent-gold)'
                }}>
                  <Mail size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Email Address</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)' }}>{contact.email}</div>
                </div>
              </a>

              {/* Address Card */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                padding: '1.25rem 1.5rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{
                  padding: '0.8rem',
                  borderRadius: '12px',
                  background: 'var(--accent-gold-light)',
                  color: 'var(--accent-gold)'
                }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Office Address</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--text-muted)' }}>{cp.experienceCenterAddress || contact.address}</div>
                </div>
              </div>

            </div>

            {/* Quick Action Button Group */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }}>
              <button onClick={onOpenQuote} className="btn btn-primary">
                <span>Request a Consultation</span>
              </button>

              <a 
                href={contact.buildWhatsAppUrl(`Hi ${contact.companyName}, I would like to request a wall texture consultation.`)} 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                <span>WhatsApp Us</span>
              </a>

              <a href={contact.telHref} className="btn btn-secondary">
                <Phone size={18} />
                <span>Call Now</span>
              </a>
            </div>

            {/* Social Media Links */}
            <div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', fontWeight: 600 }}>
                Follow Our Work On Social Media
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {[
                  { name: 'Instagram', icon: <Instagram size={20} />, href: contact.instagram },
                  { name: 'Facebook', icon: <Facebook size={20} />, href: contact.facebook },
                  { name: 'YouTube', icon: <Youtube size={20} />, href: contact.youtube },
                  { name: 'WhatsApp', icon: <MessageCircle size={20} />, href: contact.buildWhatsAppUrl() }
                ].map((social, idx) => (
                  <a 
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-main)',
                      transition: 'all 0.2s ease',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                    aria-label={social.name}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--accent-gold)';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'var(--bg-card)';
                      e.currentTarget.style.color = 'var(--text-main)';
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Consultation Inquiry Form */}
          <div className="card" style={{ padding: '2.5rem', border: '1px solid var(--border-subtle)', background: 'var(--bg-card)', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Send an Instant Inquiry
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
              Fill in your project details and our team will get back to you with custom samples and estimates.
            </p>

            {submitted ? (
              <div style={{
                padding: '2.5rem 1.5rem',
                textAlign: 'center',
                background: 'var(--accent-gold-light)',
                border: '1px solid var(--accent-gold)',
                borderRadius: 'var(--radius-md)'
              }}>
                <CheckCircle2 size={48} color="var(--accent-gold)" style={{ margin: '0 auto 1rem auto' }} />
                <h4 style={{ fontSize: '1.3rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Thank You!</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Your inquiry has been formatted. If WhatsApp did not open automatically, call us at <strong>{contact.primaryPhone}</strong>.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="btn btn-secondary"
                  style={{ marginTop: '1.5rem' }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Your Name *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter your full name" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-main)',
                      outline: 'none',
                      fontSize: '0.95rem'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Phone Number *</label>
                    <input 
                      type="tel" 
                      required 
                      placeholder="9611376688" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-main)',
                        outline: 'none',
                        fontSize: '0.95rem'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Project Type</label>
                    <select 
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-main)',
                        outline: 'none',
                        fontSize: '0.95rem'
                      }}
                    >
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Interior Elevation">Interior Elevation</option>
                      <option value="Exterior Elevation">Exterior Elevation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Finish Interest</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-main)',
                      outline: 'none',
                      fontSize: '0.95rem'
                    }}
                  >
                    <option value="Wall Texture">Wall Texture</option>
                    <option value="Concrete Texture">Concrete Texture</option>
                    <option value="Stonecrete Texture">Stonecrete Texture</option>
                    <option value="Stone Finish & Grit">Stone Finish & Grit</option>
                    <option value="Granules Finish">Granules Finish</option>
                    <option value="Surface Preparation">Surface Preparation</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.4rem' }}>Project Message / Sq. Ft Details</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your wall requirements (e.g. approx area in sq. ft, location)..." 
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-main)',
                      outline: 'none',
                      fontSize: '0.95rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <Send size={18} />
                  <span>Submit & Connect on WhatsApp</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
