import React from 'react';
import Services from '../components/Services';
import { useCMS } from '../context/CMSContext';
import SEO from '../components/SEO';

const ProductsPage = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const visibility = siteData?.sectionVisibility || {};
  const seo = siteData?.seo?.products || {};

  return (
    <div>
      <SEO 
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical="https://7hillswalltexture.com/products"
      />

      {/* Page Header Banner */}
      {visibility.productsHeroBanner !== false && (
        <div style={{
          background: 'var(--bg-cream)',
          padding: '4rem 0 3rem 0',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}>
          <div className="container">
            <div className="badge">
              <span>Decorative Surface Catalog</span>
            </div>
            <h1 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '0.8rem' }}>
              Our Products & Finishes
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto' }}>
              Explore our specialized wall texture solutions: Concrete, Stonecrete, Stone Finish & Grit, Granules, and Surface Preparation.
            </p>
          </div>
        </div>
      )}

      {/* Services Component */}
      {visibility.productsCatalogGrid !== false && (
        <Services hideHeader={true} onSelectService={(service) => onOpenQuote(service)} />
      )}
    </div>
  );
};

export default ProductsPage;
