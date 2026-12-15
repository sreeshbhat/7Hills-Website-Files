import React from 'react';
import Process from '../components/Process';
import { useCMS } from '../context/CMSContext';
import SEO from '../components/SEO';

const ProcessPage = () => {
  const { siteData } = useCMS();
  const visibility = siteData?.sectionVisibility || {};
  const seo = siteData?.seo?.process || {};

  return (
    <div>
      <SEO 
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical="https://7hillswalltexture.com/process"
      />

      {/* Page Header Banner */}
      {visibility.processHeroBanner !== false && (
        <div style={{
          background: 'var(--bg-cream)',
          padding: '4rem 0 3rem 0',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}>
          <div className="container">
            <div className="badge">
              <span>Structured Application Method</span>
            </div>
            <h1 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
              How We Work
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto' }}>
              Our 6-step application process ensures proper surface preparation, precision texture execution, and quality inspection.
            </p>
          </div>
        </div>
      )}

      {/* Process Component */}
      {visibility.processSteps !== false && (
        <Process hideHeader={true} />
      )}
    </div>
  );
};

export default ProcessPage;
