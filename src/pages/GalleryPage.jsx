import React from 'react';
import Portfolio from '../components/Portfolio';
import ProjectShowcase from '../components/ProjectShowcase';
import { useCMS } from '../context/CMSContext';
import SEO from '../components/SEO';

const GalleryPage = () => {
  const { siteData } = useCMS();
  const visibility = siteData?.sectionVisibility || {};
  const seo = siteData?.seo?.gallery || {};

  return (
    <div>
      <SEO 
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical="https://7hillswalltexture.com/gallery"
      />

      {/* Page Header Banner */}
      {visibility.galleryHeroBanner !== false && (
        <div style={{
          background: 'var(--bg-cream)',
          padding: '4rem 0 3rem 0',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}>
          <div className="container">
            <div className="badge">
              <span>Completed & Ongoing Work</span>
            </div>
            <h1 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
              Project Portfolio & Gallery
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto' }}>
              Browse through close-up texture photographs, residential feature walls, and commercial exterior elevations.
            </p>
          </div>
        </div>
      )}

      {/* Featured Landmark Client Project Showcase */}
      {visibility.galleryProjectShowcase !== false && (
        <ProjectShowcase />
      )}

      {/* Portfolio Component */}
      {visibility.galleryPortfolioGrid !== false && (
        <Portfolio hideHeader={true} />
      )}
    </div>
  );
};

export default GalleryPage;
