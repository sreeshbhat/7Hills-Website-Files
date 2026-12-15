import React from 'react';
import FAQ from '../components/FAQ';
import BalajiContactSection from '../components/BalajiContactSection';
import { HelpCircle } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import SEO from '../components/SEO';

const FAQPage = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const visibility = siteData?.sectionVisibility || {};
  const seo = siteData?.seo?.faq || {};

  return (
    <div>
      <SEO 
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical="https://7hillswalltexture.com/faq"
      />

      {/* FAQ Banner Header */}
      {visibility.faqHeroBanner !== false && (
        <section style={{
          background: 'var(--bg-top-bar)',
          padding: '4rem 0 3rem 0',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}>
          <div className="container">
            <div className="badge" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
              <HelpCircle size={14} />
              <span>Knowledge Base & Support</span>
            </div>
            <h1 style={{
              fontSize: '2.5rem',
              color: 'var(--text-main)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              marginBottom: '0.75rem'
            }}>
              Frequently Asked Questions
            </h1>
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: 1.6
            }}>
              Comprehensive guide to Stonecrete plaster, Pebblecrete flooring, surface prep, thickness specifications, and project logistics.
            </p>
          </div>
        </section>
      )}

      {/* Main FAQ Component */}
      {visibility.faqAccordion !== false && (
        <FAQ onOpenQuote={onOpenQuote} />
      )}

      {/* Experience Center & Contact */}
      {visibility.faqContactSection !== false && (
        <BalajiContactSection />
      )}
    </div>
  );
};

export default FAQPage;
