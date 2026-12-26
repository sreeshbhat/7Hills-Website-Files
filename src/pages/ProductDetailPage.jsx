import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, ShieldCheck, ArrowRight, Send, Layers, Sparkles, ZoomIn, X, ChevronRight } from 'lucide-react';

const productsData = {
  'stonecrete-texture': {
    id: 'stonecrete-texture',
    name: 'Stonecrete Texture',
    tagline: 'Authentic Natural Stone Aggregate & Exterior Elevation Plaster',
    description: '7Hills Stonecrete Texture is a high-performance polymer-modified natural stone aggregate coating engineered to replicate the character, texture depth, and structural grandeur of natural stone walls and heavy-duty outdoor flooring.',
    badge: 'Flagship Finish',
    mainImage: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg',
    options: [
      {
        title: 'Option 1: Stonecrete Wall-Plaster',
        desc: 'Formulated for exterior elevations, boundary walls, entrance arches, and feature facades. Provides 100% weatherproofing and anti-fading color retention.',
        suitableFor: ['Exterior Facades', 'Villa Elevations', 'Boundary Walls', 'Pillars & Columns']
      },
      {
        title: 'Option 2: Stonecrete Flooring',
        desc: 'Heavy-duty, anti-skid seamless stone aggregate floor surface designed for outdoor courtyards, resort walkways, and commercial plazas.',
        suitableFor: ['Commercial Plazas', 'Pedestrian Walkways', 'Outdoor Courtyards', 'Driveways & Terraces']
      }
    ],
    features: [
      '100% Weatherproof & UV Anti-Fading Guarantee',
      'High Structural Adhesion to Plastered & Raw Concrete Surfaces',
      'Available in Custom Natural Mineral Color Tones',
      'Anti-Crack Polymer-Blended Matrix',
      'Supply & Apply Executed by Company-Trained Applicators'
    ],
    specifications: {
      'Application Type': 'Supply & Apply',
      'Thickness': '3.0 mm - 6.0 mm',
      'Suitable Surfaces': 'Cement Plaster, Concrete, Brickwork, AAC Blocks',
      'Finish Texture': 'Aggregate Natural Stone Finish',
      'Durability': '15+ Years Outdoor Endurance',
      'Minimum Order': 'For projects 2000 Sq. Ft. & above'
    },
    gallery: [
      '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg',
      '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%202.jpeg',
      '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%203.jpeg',
      '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%204.jpeg',
      '/images/7hills/Stonecrete%20flooring%20Selected/stone_crete_walkway_1_HD.webp',
      '/images/7hills/Stonecrete%20flooring%20Selected/stone_crete_walkway_2_HD.webp'
    ]
  },
  'pebble-crete': {
    id: 'pebble-crete',
    name: 'Pebble Crete',
    tagline: 'Exposed Natural Pebble Aggregate Surface Coating',
    description: 'Distinctive exposed pebble coating providing rich organic texture, natural mineral highlights, and exceptional non-slip durability for wet areas, pool decks, and garden walkways.',
    badge: 'Popular Outdoor Finish',
    mainImage: '/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg',
    options: [],
    features: [
      'Exposed Natural Rounded Pebble Matrix',
      'Anti-Slip Surface Ideal for Wet Areas & Poolside Decks',
      'Stain Resistant & Easy to Clean',
      'High Impact Strength & Wear Resistance'
    ],
    specifications: {
      'Application Type': 'Supply & Apply',
      'Thickness': '4.0 mm - 8.0 mm',
      'Suitable Surfaces': 'Concrete Slabs, Pool Decks, Pathway Bases',
      'Finish Texture': 'Exposed Pebble Aggregate',
      'Durability': '15+ Years Weatherproof'
    },
    gallery: [
      '/images/7hills/Selected%20Pebble%20Flooring/ASF2.jpeg',
      '/images/7hills/Selected%20Pebble%20Flooring/ASF3.jpeg',
      '/images/7hills/Selected%20Pebble%20Flooring/ASF4.jpeg',
      '/images/7hills/Pebble%20Stone%20Plaster%20%E2%80%93%20Compound%20%26%20Planter%20Walls%20pending%20for%20more%20pic/PSP3.jpeg'
    ]
  },
  'brick-texture': {
    id: 'brick-texture',
    name: 'Brick Texture',
    tagline: 'Rustic & Exposed 3D Brickwork Architectural Wall Finish',
    description: 'Authentic 3D exposed brickwork texture and rustic brick finishes designed to bring industrial warmth, architectural character, and vintage charm to feature walls.',
    badge: 'Architect Preferred',
    mainImage: '/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg',
    options: [],
    features: [
      'Realistic 3D Brick Mortar Lines & Tactile Depth',
      'Custom Antique, Terracotta, and Industrial Grey Color Tones',
      'Lightweight Alternative to Heavy Clay Bricks',
      'Indoor & Outdoor Facade Compatibility'
    ],
    specifications: {
      'Application Type': 'Supply & Apply',
      'Thickness': '4.0 mm - 6.0 mm',
      'Suitable Surfaces': 'Interior Gypsum/Plaster Walls, Exterior Facades',
      'Finish Texture': 'Exposed Brickwork Relief',
      'Durability': 'Long-Lasting Indoor & Outdoor'
    },
    gallery: [
      '/images/7hills/Bric%20Texture/Bric%20Texture%201.jpeg',
      '/images/7hills/Bric%20Texture/Bric%20Texture%202.jpeg',
      '/images/7hills/Bric%20Texture/Bric%20Texture%203.jpeg',
      '/images/7hills/Bric%20Texture/Bric%20Texture%204.jpeg',
      '/images/7hills/Bric%20Texture/Bric%20Texture%205.jpeg'
    ]
  },
  'micro-cement': {
    id: 'micro-cement',
    name: 'Micro Concrete Texture',
    tagline: 'Ultra-Thin Seamless Microtopping Coating',
    description: 'Seamless micro concrete microtopping engineered to create continuous, jointless industrial-chic surfaces across interior walls, ceilings, and modern architectural floors.',
    badge: 'Modern Industrial Finish',
    mainImage: '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg',
    options: [],
    features: [
      'Ultra-Thin 2-3 mm Application Without Structural Load',
      'Jointless & Seamless Modern Aesthetics',
      'Smooth Hand-Troweled Industrial Finish',
      'High Water Resistance & Seal Protection'
    ],
    specifications: {
      'Application Type': 'Supply & Apply',
      'Thickness': '2.0 mm - 3.0 mm',
      'Suitable Surfaces': 'Plastered Walls, Concrete Slabs, Tiles',
      'Finish Texture': 'Polished Microcement',
      'Durability': 'High Resistance Interior & Exterior'
    },
    gallery: [
      '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected.jpeg',
      '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected%202.jpeg',
      '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected%203.jpeg',
      '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected%204.jpeg'
    ]
  },
  'concrete-texture': {
    id: 'concrete-texture',
    name: 'Concrete Texture',
    tagline: 'Architectural Microcement & Facade Wall Finish',
    description: 'Create modern architectural raw concrete aesthetics with precision grooving and stud accents for feature walls and exterior elevations.',
    badge: 'Bestseller',
    mainImage: '/images/7hills/Selected%20Concrete%20Texture/C21.jpeg',
    options: [],
    features: [
      'Raw Board-Formed & Smooth Troweled Concrete Look',
      'Precision Architectural Groove Dividers & Stud Highlights',
      'UV & Weather Proof Exterior Protection',
      'Custom Concrete Shades (Light Grey, Charcoal, Warm Beige)'
    ],
    specifications: {
      'Application Type': 'Supply & Apply',
      'Thickness': '3.0 mm - 5.0 mm',
      'Suitable Surfaces': 'Cement Plaster, Elevation Concrete',
      'Finish Texture': 'Raw Architectural Concrete',
      'Durability': '12+ Years Facade Performance'
    },
    gallery: [
      '/images/7hills/Selected%20Concrete%20Texture/C21.jpeg',
      '/images/7hills/Selected%20Concrete%20Texture/C2.jpeg',
      '/images/7hills/Selected%20Concrete%20Texture/C4.jpeg',
      '/images/7hills/Selected%20Concrete%20Texture/CE2.jpeg'
    ]
  },
  'wall-texture': {
    id: 'wall-texture',
    name: 'Wall Texture',
    tagline: 'Decorative Wall Texture & Lime Plaster Coatings',
    description: 'Comprehensive range of decorative wall textures and eco-friendly lime plasters designed to add depth, character, and luxury appearance to spaces.',
    badge: 'Decorative Finish',
    mainImage: '/images/7hills/Lime%20Plaster%20Selected/LP3.jpeg',
    options: [],
    features: [
      'Breathable Eco-Friendly Mineral Composition',
      'Rich Tactile Depth & Artisanal Finish',
      'Custom Stucco, Rustic, and Contemporary Patterns',
      'Mildew & Mold Resistant'
    ],
    specifications: {
      'Application Type': 'Supply & Apply',
      'Thickness': '2.0 mm - 4.0 mm',
      'Suitable Surfaces': 'Interior Plaster, Drywalls, Brick',
      'Finish Texture': 'Decorative Lime Plaster',
      'Durability': '10+ Years Indoor Elegance'
    },
    gallery: [
      '/images/7hills/Lime%20Plaster%20Selected/LP3.jpeg',
      '/images/7hills/Lime%20Plaster%20Selected/LP2.jpeg',
      '/images/7hills/Lime%20Plaster%20Selected/LP4.jpeg'
    ]
  },
  'stone-grit': {
    id: 'stone-grit',
    name: 'Stone Finish & Grit',
    tagline: 'Granular Stone Aggregate & Mineral Character',
    description: 'Add natural stone-inspired depth to building facades and accent walls using graded stone granules and natural aggregate grit.',
    badge: 'Natural Mineral',
    mainImage: '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%204.jpeg',
    options: [],
    features: [
      'Graded Mineral Stone Aggregate Density',
      'High Weathering Resistance for Exterior Walls',
      'Anti-Scratch & Impact Resistant',
      'Earthy Natural Color Tones'
    ],
    specifications: {
      'Application Type': 'Supply & Apply',
      'Thickness': '3.0 mm - 5.0 mm',
      'Suitable Surfaces': 'Exterior Cement Walls, Pillars',
      'Finish Texture': 'Granular Stone Grit',
      'Durability': '12+ Years Outdoor Endurance'
    },
    gallery: [
      '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%204.jpeg',
      '/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%205.jpeg'
    ]
  },
  'granules-finish': {
    id: 'granules-finish',
    name: 'Granules Finish',
    tagline: 'Uniform Aggregate Granule Coating',
    description: 'Granule-based decorative coatings engineered to provide a uniform textured appearance with rich visual depth for residential and commercial walls.',
    badge: 'Decorative Coating',
    mainImage: '/images/7hills/Granules_.jpg',
    options: [],
    features: [
      'Uniform Colored Aggregate Granules',
      'Excellent Hiding Power for Surface Imperfections',
      'Resistant to Heavy Rainfall & Algae Growth',
      'Low Maintenance & Easy Washability'
    ],
    specifications: {
      'Application Type': 'Supply & Apply',
      'Thickness': '2.0 mm - 3.5 mm',
      'Suitable Surfaces': 'Plastered Walls, Columns, Parapets',
      'Finish Texture': 'Aggregate Granules',
      'Durability': '10+ Years Facade Life'
    },
    gallery: [
      '/images/7hills/Granules_.jpg'
    ]
  },
  'surface-prep': {
    id: 'surface-prep',
    name: 'Surface Preparation',
    tagline: 'The Professional Base Coat & Adhesion Bonding Service',
    description: 'Proper surface preparation is the foundation of a lasting texture finish. Our preparation service ensures optimal surface bonding, crack filling, and moisture barrier protection.',
    badge: 'Essential Service',
    mainImage: '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected%206.jpeg',
    options: [],
    features: [
      'High-Adhesion Polymer Base Primer Application',
      'Micro-Crack Bridging & Substrate Leveling',
      'Moisture Lock & Alkali Sealer Protection',
      'Professional Applicator Inspection'
    ],
    specifications: {
      'Application Type': 'Surface Prep & Base Coating',
      'Thickness': '1.0 mm - 2.0 mm Base Coat',
      'Suitable Surfaces': 'Fresh Cement Plaster, Old Painted Walls, AAC Blocks',
      'Function': 'Adhesion & Crack Protection',
      'Durability': 'Essential Foundation'
    },
    gallery: [
      '/images/7hills/Micro%20Concrete%20Texture%20selected/Micro%20Texture%20Selected%206.jpeg'
    ]
  }
};

import { useCMS } from '../context/CMSContext';
import SEO from '../components/SEO';
import { getContactInfo } from '../utils/contactHelpers';

const ProductDetailPage = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const contact = getContactInfo(siteData);
  const { productId } = useParams();
  const [selectedImage, setSelectedImage] = useState(null);

  // Dynamic product lookup from CMS state (supports micro-concrete -> micro-cement alias)
  const normalizedProductId = productId === 'micro-concrete' ? 'micro-cement' : productId;
  const product = siteData.products.find(p => p.id === productId) || 
                  siteData.products.find(p => p.id === normalizedProductId) || 
                  siteData.products.find(p => p.id === 'stonecrete-texture') || 
                  siteData.products[0];

  const handleWhatsAppInquiry = () => {
    const text = `Hi ${contact.companyName} Team,\n\nI am interested in booking an on-site sample assessment and quote for: *${product.name}*. Please connect with me!`;
    window.open(contact.buildWhatsAppUrl(text), '_blank');
  };

  const productSeoTitle = `${product.name} Bangalore | Seven Hills Wall Texture (7Hills)`;
  const productSeoDesc = `${product.name} in Bangalore by Seven Hills Wall Texture (7Hills). ${product.description ? product.description.slice(0, 140) + '...' : 'Turnkey supply and apply for luxury villas and commercial projects across Bangalore.'}`;
  const productKeywords = `${product.name} Bangalore, Seven Hills Wall Texture, 7Hills Wall Texture, 7 Hills Wall Texture, ${product.name} Price Bangalore, ${product.name} Applicators Bangalore, Seven Hills Stonecrete, Bangalore Stonecrete`;

  return (
    <div style={{ background: 'var(--bg-primary)', paddingBottom: '5rem' }}>
      <SEO 
        title={productSeoTitle}
        description={productSeoDesc}
        keywords={productKeywords}
        image={product.mainImage}
        canonical={`https://7hillswalltexture.com/product/${product.id}`}
      />
      
      {/* Breadcrumb Navigation Banner */}
      <div style={{
        background: 'var(--bg-cream)',
        padding: '2.5rem 0 2rem 0',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            <Link to="/" style={{ color: 'var(--text-main)', fontWeight: 600 }}>Home</Link>
            <ChevronRight size={14} />
            <Link to="/products" style={{ color: 'var(--text-main)', fontWeight: 600 }}>Products & Finishes</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>{product.name}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="badge">
              <Sparkles size={14} />
              <span>{product.badge}</span>
            </div>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: 'var(--text-main)', marginBottom: '0.6rem' }}>
            {product.name}
          </h1>
          <p style={{ color: 'var(--accent-gold)', fontSize: '1.2rem', fontWeight: 700, maxWidth: '780px' }}>
            {product.tagline}
          </p>
        </div>
      </div>

      {/* Main Product Overview Showcase */}
      <div className="container" style={{ marginTop: '3.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3.5rem',
          alignItems: 'start'
        }} className="product-showcase-grid">
          
          {/* Left Column: High-Res Image Display & Gallery Thumbnails */}
          <div>
            <div className="has-watermark" style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-lg)',
              height: '460px',
              position: 'relative'
            }}>
              <img 
                src={selectedImage || product.mainImage} 
                alt={product.name} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Gallery Thumbnails */}
            {product.gallery && product.gallery.length > 1 && (
              <div style={{ display: 'flex', gap: '0.85rem', marginTop: '1.25rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                {product.gallery.map((img, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    style={{
                      width: '90px',
                      height: '70px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: (selectedImage || product.mainImage) === img ? '2px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                      boxShadow: 'var(--shadow-sm)',
                      flexShrink: 0
                    }}
                  >
                    <img src={img} alt={`Sample ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Overview, Features & CTA */}
          <div>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '1rem' }}>
              Product Overview
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '2rem' }}>
              {product.description}
            </p>

            {/* Key Features List */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)', marginBottom: '1rem' }}>
                Key Technical Advantages
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {product.features.map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'var(--accent-gold-light)',
                      color: 'var(--accent-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>
                      <Check size={15} strokeWidth={3} />
                    </div>
                    <span style={{ fontSize: '0.98rem', color: 'var(--text-main)', fontWeight: 600 }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <button onClick={handleWhatsAppInquiry} className="btn btn-whatsapp" style={{ padding: '0.9rem 2rem' }}>
                <Send size={18} />
                <span>Inquire on WhatsApp ({contact.primaryPhone})</span>
              </button>

              <button onClick={() => onOpenQuote(product.name)} className="btn btn-primary" style={{ padding: '0.9rem 2rem' }}>
                <span>Get On-Site Sample & Quote</span>
                <ArrowRight size={18} />
              </button>
            </div>

          </div>

        </div>

        {/* Specialized Application Options (if applicable e.g. Stonecrete Wall vs Floor) */}
        {product.options && product.options.length > 0 && (
          <div style={{ marginTop: '5rem' }}>
            <div className="section-header" style={{ marginBottom: '2.5rem' }}>
              <div className="badge">
                <Layers size={14} />
                <span>Application Versatility</span>
              </div>
              <h2 className="section-title">
                Available Application Options
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
              {product.options.map((opt, idx) => (
                <div key={idx} className="card" style={{ border: '2px solid var(--accent-gold)' }}>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--accent-gold)', marginBottom: '0.75rem' }}>
                    {opt.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                    {opt.desc}
                  </p>

                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                    Ideal for:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {opt.suitableFor.map((item, i) => (
                      <span key={i} style={{ fontSize: '0.78rem', color: 'var(--text-main)', background: 'var(--accent-gold-light)', padding: '0.25rem 0.65rem', borderRadius: '4px', fontWeight: 600 }}>
                        • {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Product Specifications Grid */}
        <div style={{ marginTop: '5rem' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '1.75rem' }}>
            Technical Specifications
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            {Object.entries(product.specifications).map(([key, value], idx) => (
              <div key={idx} style={{ padding: '0.85rem', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.06em', marginBottom: '0.3rem' }}>
                  {key}
                </div>
                <div style={{ fontSize: '1rem', color: 'var(--text-main)', fontWeight: 700 }}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 992px) {
          .product-showcase-grid {
            grid-template-columns: 1.05fr 0.95fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductDetailPage;
