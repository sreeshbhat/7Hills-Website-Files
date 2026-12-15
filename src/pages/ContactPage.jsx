import React from 'react';
import BalajiContactSection from '../components/BalajiContactSection';
import Contact from '../components/Contact';
import { useCMS } from '../context/CMSContext';
import SEO from '../components/SEO';

const ContactPage = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const visibility = siteData?.sectionVisibility || {};
  const seo = siteData?.seo?.contact || {};

  return (
    <div>
      <SEO 
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical="https://7hillswalltexture.com/contact"
      />

      {/* Page Header Banner */}
      {visibility.contactHeroBanner !== false && (
        <div style={{
          background: 'var(--bg-cream)',
          padding: '4rem 0 3rem 0',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}>
          <div className="container">
            <div className="badge">
              <span>Direct Communication</span>
            </div>
            <h1 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
              Contact Us
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto' }}>
              Get in touch with 7Hills Wall Texture to discuss your project requirements, schedule a surface assessment, or request a quote.
            </p>
          </div>
        </div>
      )}

      {/* Main Balaji Contact & Testimonials Section */}
      {visibility.contactDirectSection !== false && (
        <BalajiContactSection />
      )}

      {/* Additional Direct Address & Contact Info Cards */}
      {visibility.contactLocationCards !== false && (
        <Contact onOpenQuote={onOpenQuote} />
      )}
    </div>
  );
};

export default ContactPage;
