import React from 'react';
import About from '../components/About';
import MarqueeGallery from '../components/MarqueeGallery';
import WhyUs from '../components/WhyUs';
import ClientLogoSlider from '../components/ClientLogoSlider';
import ProjectShowcase from '../components/ProjectShowcase';
import { useCMS } from '../context/CMSContext';
import SEO from '../components/SEO';

const AboutPage = () => {
  const { siteData } = useCMS();
  const about = siteData?.aboutPage || {};
  const visibility = siteData?.sectionVisibility || {};
  const seo = siteData?.seo?.about || {};

  return (
    <div>
      <SEO 
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical="https://7hillswalltexture.com/about"
      />

      {/* Page Header Banner */}
      {visibility.aboutHeroBanner !== false && (
        <div style={{
          background: 'var(--bg-cream)',
          padding: '4rem 0 3rem 0',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}>
          <div className="container">
            <div className="badge">
              <span>About 7Hills</span>
            </div>
            <h1 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
              {about.heroTitle || "Who We Are"}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto' }}>
              {about.heroSubtitle || "Learn about our vision, mission, and commitment to transforming spaces with premium wall textures and decorative surface finishes."}
            </p>
          </div>
        </div>
      )}

      {/* Main About Component */}
      {visibility.aboutMainSection !== false && (
        <About hideTitle={true} />
      )}

      {/* Client Logo Slider (Infinite Marquee) */}
      {visibility.aboutClientLogos !== false && (
        <ClientLogoSlider />
      )}

      {/* Project Showcase with Client Logo, Images, Category & Short Description */}
      {visibility.aboutProjectShowcase !== false && (
        <ProjectShowcase />
      )}

      {/* Dual-Row Sliding Marquee Gallery (Left-to-Right & Right-to-Left) */}
      {visibility.aboutMarqueeGallery !== false && (
        <MarqueeGallery />
      )}

      {/* Why Choose Us Pillars */}
      {visibility.aboutWhyUs !== false && (
        <WhyUs />
      )}
    </div>
  );
};

export default AboutPage;
