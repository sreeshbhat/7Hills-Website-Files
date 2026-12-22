import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, CheckCircle2, MessageSquare, AlertCircle, Loader2 } from 'lucide-react';

import { useCMS } from '../context/CMSContext';
import { getContactInfo } from '../utils/contactHelpers';

const BalajiContactSection = () => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState(null);
  const [isRobotChecked, setIsRobotChecked] = useState(true);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);

  // Dynamic Testimonials Array from CMS state
  const testimonials = siteData.testimonials.map(t => ({
    name: t.author,
    role: `${t.role} (${t.location || 'Client'})`,
    stars: t.rating || 5,
    quote: `“${t.comment}”`
  }));

  // Auto-scroll Reviews / Testimonials every 5 seconds
  useEffect(() => {
    if (isTestimonialPaused) return;
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isTestimonialPaused, testimonials.length]);

  const handleNextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isRobotChecked) {
      setSendError('Please verify the "I\'m not a robot" security check.');
      return;
    }

    setIsSending(true);
    setSendError(null);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
          service: 'Stonecrete & Wall Texture Consultation',
          formSource: 'Homepage / Contact Section (Gold Form Card)'
        })
      });

      const result = await response.json();

      if (!response.ok && !result.success) {
        throw new Error(result.error || 'Failed to send email notification.');
      }

      setSubmitted(true);
    } catch (err) {
      console.error('[7Hills Contact Form Error]:', err);
      // If server error, still offer immediate WhatsApp fallback
      setSendError(
        'Unable to send via email right now. Click below to connect with us directly on WhatsApp!'
      );
    } finally {
      setIsSending(false);
    }
  };

  const activeTestimonial = testimonials[currentTestimonial];

  return (
    <section style={{
      background: 'var(--bg-primary)',
      position: 'relative',
      padding: '5.5rem 0',
      color: 'var(--text-main)',
      overflow: 'hidden'
    }}>
      {/* Background Architectural Repeat Pattern Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(rgba(221, 160, 53, 0.15) 1.5px, transparent 1.5px)`,
        backgroundSize: '32px 32px',
        opacity: 0.4,
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3.5rem',
          alignItems: 'center'
        }} className="balaji-contact-grid">
          
          {/* Left Column: Gold Topographic Inquiry Form Card matching screenshot */}
          <div style={{
            background: 'linear-gradient(135deg, #DDA035 0%, #C58B24 100%)',
            borderRadius: '24px',
            padding: '2.75rem 2.25rem',
            boxShadow: 'var(--shadow-lg)',
            color: '#FFFFFF',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Topographic Lines Background Pattern Overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cpath d='M0 20 Q 50 40, 100 20 T 200 20' stroke='rgba(255,255,255,0.12)' fill='none' stroke-width='2'/%3E%3Cpath d='M0 50 Q 50 70, 100 50 T 200 50' stroke='rgba(255,255,255,0.12)' fill='none' stroke-width='2'/%3E%3Cpath d='M0 80 Q 50 100, 100 80 T 200 80' stroke='rgba(255,255,255,0.12)' fill='none' stroke-width='2'/%3E%3C/svg%3E")`,
              opacity: 0.6,
              pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 2 }}>
              
              {/* Badge & Title */}
              <div style={{
                fontSize: '0.85rem',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#FFFFFF',
                opacity: 0.9,
                marginBottom: '0.4rem'
              }}>
                GET IN TOUCH
              </div>

              <h3 style={{
                fontSize: '2rem',
                fontWeight: 800,
                color: '#FFFFFF',
                marginBottom: '1.75rem',
                letterSpacing: '-0.02em'
              }}>
                How May We Help You!
              </h3>

              {submitted ? (
                <div style={{
                  background: 'rgba(255,255,255,0.22)',
                  backdropFilter: 'blur(10px)',
                  padding: '2.5rem 2rem',
                  borderRadius: '16px',
                  textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.4)'
                }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    color: '#DDA035',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.25rem auto',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}>
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 style={{ fontSize: '1.45rem', color: '#FFF', fontWeight: 800, marginBottom: '0.6rem' }}>
                    Inquiry Received!
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: '#FFF', opacity: 0.95, lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    Thank you, <strong>{formData.name}</strong>. Your inquiry has been sent to our team at <strong>{contact.email}</strong>. We will get in touch with you shortly at <strong>{formData.phone}</strong>.
                  </p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'center' }}>
                    <a
                      href={contact.buildWhatsAppUrl(`Hi ${contact.companyName} Team, my name is ${formData.name} (${formData.phone}). I submitted an inquiry on your website: "${formData.message}"`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: '#25D366',
                        color: '#FFFFFF',
                        fontWeight: 700,
                        padding: '0.7rem 1.4rem',
                        borderRadius: '9999px',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.92rem',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                      }}
                    >
                      <MessageSquare size={16} />
                      Chat on WhatsApp Now
                    </a>

                    <button 
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', phone: '', email: '', message: '' });
                      }} 
                      style={{
                        marginTop: '0.5rem',
                        background: 'transparent',
                        color: '#FFFFFF',
                        fontWeight: 600,
                        padding: '0.5rem 1.2rem',
                        borderRadius: '9999px',
                        border: '1px solid rgba(255,255,255,0.4)',
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                      }}
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                  
                  {sendError && (
                    <div style={{
                      background: 'rgba(239, 68, 68, 0.9)',
                      color: '#FFFFFF',
                      padding: '0.75rem 1rem',
                      borderRadius: '8px',
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      lineHeight: 1.4
                    }}>
                      <AlertCircle size={18} style={{ flexShrink: 0 }} />
                      <span>{sendError}</span>
                    </div>
                  )}

                  {/* Your Name */}
                  <input 
                    type="text" 
                    required 
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.9rem 1.2rem',
                      background: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#1C1917',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontWeight: 500,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}
                  />

                  {/* Your Phone No. */}
                  <input 
                    type="tel" 
                    required 
                    placeholder="Your Phone No." 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.9rem 1.2rem',
                      background: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#1C1917',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontWeight: 500,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}
                  />

                  {/* Your E-Mail */}
                  <input 
                    type="email" 
                    required 
                    placeholder="Your E-Mail" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.9rem 1.2rem',
                      background: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#1C1917',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontWeight: 500,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}
                  />

                  {/* Message */}
                  <textarea 
                    rows={4} 
                    required 
                    placeholder="Message" 
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.9rem 1.2rem',
                      background: '#FFFFFF',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#1C1917',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontWeight: 500,
                      resize: 'none',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                    }}
                  />

                  {/* reCAPTCHA Box */}
                  <div style={{
                    background: '#F9F9F9',
                    borderRadius: '4px',
                    padding: '0.75rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    border: '1px solid #D3D3D3',
                    maxWidth: '280px',
                    color: '#222'
                  }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', margin: 0 }}>
                      <input 
                        type="checkbox" 
                        checked={isRobotChecked}
                        onChange={(e) => setIsRobotChecked(e.target.checked)}
                        style={{ width: '22px', height: '22px', cursor: 'pointer' }} 
                      />
                      <span style={{ fontSize: '0.88rem', fontWeight: 500, color: '#333' }}>I'm not a robot</span>
                    </label>
                    <div style={{ textAlign: 'center', fontSize: '0.65rem', color: '#555' }}>
                      <div style={{ fontWeight: 700, color: '#1A73E8' }}>reCAPTCHA</div>
                      <div>Privacy - Terms</div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    disabled={isSending}
                    style={{
                      width: '150px',
                      padding: '0.8rem 0',
                      background: isSending ? 'rgba(255,255,255,0.7)' : '#FFFFFF',
                      color: '#1C1917',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      borderRadius: 'var(--radius-full)',
                      border: 'none',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
                      cursor: isSending ? 'not-allowed' : 'pointer',
                      marginTop: '0.5rem',
                      transition: 'all 0.2s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                      if (!isSending) e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {isSending ? (
                      <>
                        <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                        <span>Sending...</span>
                      </>
                    ) : (
                      'Submit'
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

          {/* Right Column: Auto-Scrolling Testimonials Slider */}
          <div 
            onMouseEnter={() => setIsTestimonialPaused(true)}
            onMouseLeave={() => setIsTestimonialPaused(false)}
          >
            
            <div style={{
              fontSize: '0.85rem',
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--accent-gold)',
              marginBottom: '0.4rem'
            }}>
              OUR TESTIMONIALS
            </div>

            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: 'var(--text-main)',
              marginBottom: '2rem',
              letterSpacing: '-0.02em'
            }}>
              What They Say About Our Work
            </h2>

            {/* Testimonial Card */}
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '20px',
              padding: '2.5rem',
              boxShadow: 'var(--shadow-lg)',
              color: 'var(--text-main)',
              position: 'relative',
              marginBottom: '2rem',
              minHeight: '260px',
              transition: 'opacity 0.4s ease-in-out'
            }}>
              {/* Double Quote Icon Top Right */}
              <div style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                color: 'var(--accent-gold)',
                opacity: 0.9
              }}>
                <Quote size={38} />
              </div>

              {/* Author Details */}
              <h4 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                {activeTestimonial.name}
              </h4>
              
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.8rem' }}>
                {activeTestimonial.role}
              </div>

              {/* 5 Gold Stars */}
              <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--accent-gold)', marginBottom: '1.25rem' }}>
                {[...Array(activeTestimonial.stars)].map((_, i) => (
                  <Star key={i} size={18} fill="var(--accent-gold)" color="var(--accent-gold)" />
                ))}
              </div>

              {/* Quote Text */}
              <p style={{
                fontSize: '1.02rem',
                color: 'var(--text-main)',
                lineHeight: 1.75,
                fontWeight: 500
              }}>
                {activeTestimonial.quote}
              </p>
            </div>

            {/* Testimonial Circular Nav Arrows (< >) + Slide Pager Dots */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button 
                  onClick={handlePrevTestimonial}
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: 'var(--accent-gold)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-glow)',
                    transition: 'all 0.2s ease'
                  }}
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft size={24} />
                </button>

                <button 
                  onClick={handleNextTestimonial}
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: 'var(--accent-gold)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-glow)',
                    transition: 'all 0.2s ease'
                  }}
                  aria-label="Next Testimonial"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

              {/* Pagination Dots */}
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    style={{
                      width: currentTestimonial === idx ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      background: currentTestimonial === idx ? 'var(--accent-gold)' : 'rgba(255,255,255,0.3)',
                      transition: 'all 0.3s ease'
                    }}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

            </div>

          </div>

        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .balaji-contact-grid {
            grid-template-columns: 0.95fr 1.05fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default BalajiContactSection;
