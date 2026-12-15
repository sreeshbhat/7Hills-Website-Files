import React from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import Milestones from '../components/Milestones';
import ElevatingDesign from '../components/ElevatingDesign';
import BeforeAfter from '../components/BeforeAfter';
import WhyUs from '../components/WhyUs';
import FAQ from '../components/FAQ';
import BalajiContactSection from '../components/BalajiContactSection';
import { Layers, ArrowRight } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import SEO from '../components/SEO';

const HomePage = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const seo = siteData?.seo?.home || {};

  const featuredProducts = siteData.products.map(prod => ({
    title: prod.name,
    subtitle: prod.tagline,
    desc: prod.description,
    image: prod.mainImage,
    link: `/product/${prod.id}`
  }));

  const visibility = siteData?.sectionVisibility || {};

  return (
    <div>
      <SEO 
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical="https://7hillswalltexture.com/"
      />

      {/* 1. Hero 4-Slide Auto-Scrolling Slider */}
      {visibility.homeHeroSlider !== false && (
        <HeroSlider onOpenQuote={onOpenQuote} />
      )}

      {/* 2. Milestones Section */}
      {visibility.homeMilestones !== false && (
        <Milestones />
      )}

      {/* 3. Elevating Design Section */}
      {visibility.homeElevatingDesign !== false && (
        <ElevatingDesign />
      )}

      {/* 4. Short Introduction Section */}
      {visibility.homeShortIntro !== false && (
        <section className="section" style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="container">
            <div style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '3rem 2.5rem',
              textAlign: 'center',
              maxWidth: '980px',
              margin: '0 auto',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div className="badge" style={{ marginBottom: '1rem' }}>
                <Layers size={14} />
                <span>Short Introduction</span>
              </div>
              <p style={{
                fontSize: '1.25rem',
                lineHeight: 1.7,
                color: 'var(--text-main)',
                fontWeight: 500
              }}>
                At <strong style={{ color: 'var(--accent-gold)' }}>7Hills Wall Texture</strong>, we specialize in creating elegant, durable and distinctive wall finishes that transform spaces. From modern concrete effects to natural stone-inspired finishes, our team delivers quality workmanship with attention to every detail.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 5. Featured Products Grid */}
      {visibility.homeFeaturedProducts !== false && (
        <section className="section" style={{ background: 'var(--bg-cream)' }}>
          <div className="container">
            <div className="section-header">
              <div className="badge">
                <span>Our Product Range</span>
              </div>
              <h2 className="section-title">
                Architectural Wall & Floor Finishes
              </h2>
              <p className="section-subtitle">
                Explore our primary product categories crafted for residential and commercial spaces across interior walls, exterior elevations, and aggregate flooring.
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem'
            }}>
              {featuredProducts.map((prod, idx) => (
                <div key={idx} className="card hover-lift" style={{ padding: 0, overflow: 'hidden' }}>
                  <div className="image-zoom-container" style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                    <img src={prod.image} alt={prod.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                      {prod.subtitle}
                    </div>
                    <h3 style={{ fontSize: '1.3rem', color: 'var(--text-main)', marginBottom: '0.6rem' }}>
                      {prod.title}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                      {prod.desc}
                    </p>
                    <Link to={prod.link} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.9rem' }}>
                      <span>Learn More</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link to="/products" className="btn btn-primary" style={{ padding: '0.85rem 2rem' }}>
                <span>View All Architectural Finishes</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 6. Before & After Drag Slider */}
      {visibility.homeBeforeAfter !== false && (
        <BeforeAfter />
      )}

      {/* 7. Why Choose Us */}
      {visibility.homeWhyUs !== false && (
        <WhyUs />
      )}

      {/* 8. Frequently Asked Questions (FAQ) */}
      {visibility.homeFAQ !== false && (
        <FAQ onOpenQuote={onOpenQuote} />
      )}

      {/* 9. Balaji Contact Us & Testimonials Section */}
      {visibility.homeContactTestimonials !== false && (
        <BalajiContactSection />
      )}
    </div>
  );
};

export default HomePage;
