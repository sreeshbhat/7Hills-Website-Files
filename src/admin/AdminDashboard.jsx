import React, { useState, useRef } from 'react';
import { useCMS } from '../context/CMSContext';
import AdminLogin from './AdminLogin';
import ImagePicker from './ImagePicker';
import { uploadImageFile } from '../utils/uploadHelper';
import { 
  Globe, Layout, Layers, ShieldCheck, ArrowRight, Save, Download, Upload, 
  RotateCcw, ExternalLink, LogOut, Smartphone, Tablet, Monitor, Plus, Trash2, 
  HelpCircle, Star, Sparkles, CheckCircle2, Eye, EyeOff, FileText, Phone, Key, AlertCircle, RefreshCw, Mail,
  Building2, Briefcase, Image as ImageIcon, ToggleLeft, ToggleRight
} from 'lucide-react';

const AdminDashboard = () => {
  const { 
    draftData,
    hasUnsavedChanges,
    updateDraftField,
    publishChanges,
    discardDraft,
    resetToDefaults, 
    exportJSON, 
    importJSON, 
    addMedia,
    user, 
    logout,
    updateCredentials
  } = useCMS();

  // Active Tab State
  const [activeTab, setActiveTab] = useState('global');
  
  // Live Preview Route & Viewport State
  const [viewportWidth, setViewportWidth] = useState('100%'); // '100%', '768px', '375px'
  const [previewPath, setPreviewPath] = useState('/');

  // Notification Toast State
  const [toastMessage, setToastMessage] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [multiUploadingIdx, setMultiUploadingIdx] = useState(null);

  // Password Settings State
  const [newEmail, setNewEmail] = useState(user?.email || 'admin@7hills.com');
  const [newPassword, setNewPassword] = useState('');

  // File Input Ref for Import
  const fileInputRef = useRef(null);

  // Handle Toast
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // If user is not logged in, render AdminLogin
  if (!user) {
    return <AdminLogin onSuccess={() => showToast("Welcome back, Admin!")} />;
  }

  // Handle Tab Switch + Auto-Update Live Preview Route
  const handleTabSelect = (tabId, targetRoute = '/') => {
    setActiveTab(tabId);
    setPreviewPath(targetRoute);
  };

  // Publish / Save Changes Handler
  const handleSaveAndPublish = async () => {
    setIsSaving(true);
    try {
      const res = await publishChanges();
      if (res.success) {
        setPreviewKey((k) => k + 1);
        showToast(res.message || "🎉 Changes saved & published live to the website!");
      } else {
        alert(res.message);
      }
    } finally {
      setIsSaving(false);
    }
  };

  // Discard Draft Handler
  const handleDiscard = () => {
    if (window.confirm("Discard all unsaved edits and revert back to published site content?")) {
      discardDraft();
      showToast("Unsaved edits discarded.");
    }
  };

  // Import Handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = importJSON(event.target.result);
        if (result.success) {
          showToast(result.message);
        } else {
          alert(result.message);
        }
      };
      reader.readAsText(file);
    }
  };

  // Password Update Handler
  const handleSaveCredentials = (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 4) {
      alert("Password must be at least 4 characters long.");
      return;
    }
    const res = updateCredentials(newEmail, newPassword);
    setNewPassword('');
    showToast(res.message);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0B0F19',
      color: '#E2E8F0',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-body)'
    }}>
      
      {/* 1. TOP CMS HEADER BAR */}
      <header style={{
        height: '64px',
        background: '#1E293B',
        borderBottom: '1px solid #334155',
        padding: '0 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        {/* Brand & Unsaved Changes Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <img src={draftData.global.logoUrl} alt="Logo" style={{ height: '32px', borderRadius: '4px' }} />
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#FFF', fontSize: '1.1rem' }}>
              7HILLS CMS Admin
            </span>
          </div>

          {/* Unsaved vs Synced Status Badge */}
          {hasUnsavedChanges ? (
            <span style={{
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid #EF4444',
              color: '#FCA5A5',
              fontSize: '0.75rem',
              padding: '0.25rem 0.65rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: 700
            }}>
              <AlertCircle size={14} />
              Unsaved Edits Pending
            </span>
          ) : (
            <span style={{
              background: 'rgba(34, 197, 94, 0.15)',
              border: '1px solid #22C55E',
              color: '#4ADE80',
              fontSize: '0.75rem',
              padding: '0.25rem 0.65rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: 700
            }}>
              <CheckCircle2 size={14} />
              Live Site Synced
            </span>
          )}
        </div>

        {/* Action Controls & SAVE CHANGES BUTTON */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>

          {/* SAVE & PUBLISH CHANGES BUTTON (Glowing when unsaved) */}
          <button 
            onClick={handleSaveAndPublish}
            disabled={!hasUnsavedChanges || isSaving}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: '8px',
              border: 'none',
              background: hasUnsavedChanges 
                ? 'linear-gradient(135deg, var(--accent-gold) 0%, #D4AF37 100%)' 
                : '#334155',
              color: hasUnsavedChanges ? '#000' : '#94A3B8',
              fontSize: '0.85rem',
              fontWeight: 800,
              cursor: hasUnsavedChanges && !isSaving ? 'pointer' : 'default',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: hasUnsavedChanges ? '0 0 15px rgba(212, 175, 55, 0.4)' : 'none',
              transition: 'all 0.25s ease'
            }}
          >
            <Save size={16} />
            <span>{isSaving ? 'Publishing...' : (hasUnsavedChanges ? 'Save & Publish Changes' : 'All Changes Saved')}</span>
          </button>

          {/* Discard Draft Button */}
          {hasUnsavedChanges && (
            <button 
              onClick={handleDiscard}
              style={{
                padding: '0.55rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid #475569',
                background: '#0F172A',
                color: '#CBD5E1',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
              title="Discard unsaved edits"
            >
              Discard
            </button>
          )}

          <div style={{ height: '24px', width: '1px', background: '#334155', margin: '0 0.2rem' }}></div>
          
          <button 
            onClick={exportJSON}
            style={{
              padding: '0.45rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid #334155',
              background: '#0F172A',
              color: '#CBD5E1',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
            title="Export siteData.json backup"
          >
            <Download size={14} />
            <span>Export JSON</span>
          </button>

          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept=".json" 
            style={{ display: 'none' }} 
          />

          <button 
            onClick={() => fileInputRef.current.click()}
            style={{
              padding: '0.45rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid #334155',
              background: '#0F172A',
              color: '#CBD5E1',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
            title="Import siteData.json file"
          >
            <Upload size={14} />
            <span>Import</span>
          </button>

          <button 
            onClick={async () => {
              if (window.confirm("Reset all site content back to initial defaults?")) {
                await resetToDefaults();
                setPreviewKey((k) => k + 1);
                showToast("Reset to initial defaults!");
              }
            }}
            style={{
              padding: '0.45rem 0.65rem',
              borderRadius: '6px',
              border: '1px solid #334155',
              background: '#0F172A',
              color: '#F87171',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            title="Reset to defaults"
          >
            <RotateCcw size={14} />
          </button>

          <a 
            href={previewPath} 
            target="_blank" 
            rel="noreferrer"
            style={{
              padding: '0.45rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid var(--accent-gold)',
              background: 'transparent',
              color: 'var(--accent-gold)',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              textDecoration: 'none'
            }}
          >
            <span>Live Site</span>
            <ExternalLink size={13} />
          </a>

          <button 
            onClick={logout}
            style={{
              padding: '0.45rem 0.6rem',
              borderRadius: '6px',
              border: '1px solid #334155',
              background: '#0F172A',
              color: '#94A3B8',
              cursor: 'pointer'
            }}
            title="Sign out of CMS"
          >
            <LogOut size={15} />
          </button>

        </div>
      </header>

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          background: 'var(--accent-gold)',
          color: '#000',
          padding: '0.85rem 1.35rem',
          borderRadius: '8px',
          fontWeight: 800,
          boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.9rem'
        }}>
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 2. MAIN FULL-WIDTH SPLIT-SCREEN WORKSPACE */}
      <div style={{ display: 'flex', flexGrow: 1, minHeight: 'calc(100vh - 64px)' }}>

        {/* LEFT PANEL: CATEGORY SIDEBAR + EDIT FORM */}
        <div style={{
          width: '560px',
          minWidth: '480px',
          maxWidth: '650px',
          borderRight: '1px solid #334155',
          background: '#0F172A',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          overflow: 'hidden',
          boxSizing: 'border-box'
        }}>
          
          {/* Full Width Responsive Category Navigation Tabs Bar */}
          <div style={{
            padding: '0.75rem 1rem',
            background: '#1E293B',
            borderBottom: '1px solid #334155',
            display: 'flex',
            gap: '0.5rem',
            overflowX: 'auto',
            scrollBehavior: 'smooth',
            WebkitOverflowScrolling: 'touch'
          }}>
            {[
              { id: 'visibility', label: 'Section Visibility', icon: <Eye size={15} />, route: '/' },
              { id: 'seo', label: 'SEO & Metadata', icon: <Globe size={15} />, route: '/' },
              { id: 'global', label: 'Global Info', icon: <Globe size={15} />, route: '/' },
              { id: 'hero', label: 'Hero Slider', icon: <Layout size={15} />, route: '/' },
              { id: 'products', label: 'Products Catalog', icon: <Layers size={15} />, route: '/products' },
              { id: 'beforeAfter', label: 'Before & After', icon: <Eye size={15} />, route: '/' },
              { id: 'whyUs', label: 'Why Us & Intro', icon: <Sparkles size={15} />, route: '/' },
              { id: 'testimonials', label: 'Testimonials', icon: <Star size={15} />, route: '/' },
              { id: 'faq', label: 'FAQ Manager', icon: <HelpCircle size={15} />, route: '/faq' },
              { id: 'gallery', label: 'Gallery', icon: <FileText size={15} />, route: '/gallery' },
              { id: 'process', label: 'Process', icon: <CheckCircle2 size={15} />, route: '/process' },
              { id: 'about', label: 'About Us & Clients', icon: <Building2 size={15} />, route: '/about' },
              { id: 'pages', label: 'Contact Info', icon: <Phone size={15} />, route: '/contact' },
              { id: 'settings', label: 'Security', icon: <Key size={15} />, route: '/' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleTabSelect(cat.id, cat.route)}
                style={{
                  padding: '0.45rem 0.85rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: activeTab === cat.id ? 'var(--accent-gold)' : '#0F172A',
                  color: activeTab === cat.id ? '#000' : '#94A3B8',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.2s ease',
                  boxShadow: activeTab === cat.id ? '0 2px 8px rgba(212, 175, 55, 0.3)' : 'none'
                }}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* EDIT FORM CONTAINER (Scrollable) */}
          <div style={{
            flexGrow: 1,
            overflowY: 'auto',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}>

            {/* TAB 0: SECTION VISIBILITY (HIDE / UNHIDE TOGGLES) */}
            {activeTab === 'visibility' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ borderBottom: '1px solid #334155', paddingBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <Eye size={18} color="var(--accent-gold)" />
                    <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.15rem', margin: 0, fontWeight: 800 }}>
                      Section Visibility Manager
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.825rem', color: '#94A3B8', margin: 0 }}>
                    Click the toggle buttons below to easily hide or unhide any section across the entire website in real-time.
                  </p>
                </div>

                {/* Section Group Helper */}
                {[
                  {
                    title: "Home Page Sections",
                    previewRoute: "/",
                    sections: [
                      { key: 'homeHeroSlider', name: 'Hero 4-Slide Slider', desc: 'Main interactive hero banner slider with CTA buttons' },
                      { key: 'homeMilestones', name: 'Company Milestones', desc: 'Statistics counter bar (2700+ projects, corporate clients)' },
                      { key: 'homeElevatingDesign', name: 'Elevating Design Section', desc: '2-column overview of custom texture and craftsmanship' },
                      { key: 'homeShortIntro', name: 'Short Introduction Card', desc: 'Highlighted introduction to 7Hills wall textures' },
                      { key: 'homeFeaturedProducts', name: 'Featured Products Grid', desc: 'Catalog cards highlighting stonecrete, microcement, and finishes' },
                      { key: 'homeBeforeAfter', name: 'Before & After Sliders', desc: 'Interactive drag comparison slider cards' },
                      { key: 'homeWhyUs', name: 'Why Choose 7Hills', desc: '6 key quality and workmanship commitment pillars' },
                      { key: 'homeFAQ', name: 'Frequently Asked Questions (FAQ)', desc: 'Accordion knowledge base with search filters' },
                      { key: 'homeContactTestimonials', name: 'Contact Form & Client Testimonials', desc: 'Quick WhatsApp lead form and rotating client review slider' }
                    ]
                  },
                  {
                    title: "About Us Page Sections",
                    previewRoute: "/about",
                    sections: [
                      { key: 'aboutHeroBanner', name: 'Page Header Banner', desc: 'Top cream banner with "About 7Hills" title and subtitle' },
                      { key: 'aboutMainSection', name: 'Who We Are & Vision/Mission', desc: 'About grid presentation, image, story, and vision/mission cards' },
                      { key: 'aboutClientLogos', name: 'Client Logos Slider', desc: 'Continuous marquee scrolling client partner logos' },
                      { key: 'aboutProjectShowcase', name: 'Project Showcases', desc: 'Featured landmark client projects with logo, image & short summary' },
                      { key: 'aboutMarqueeGallery', name: 'Sliding Texture Library Marquee', desc: 'Dual-row infinite sliding wall texture photograph strips' },
                      { key: 'aboutWhyUs', name: 'Why Choose Us Commitments', desc: 'Commitment cards on About page' }
                    ]
                  },
                  {
                    title: "Products & Finishes Page",
                    previewRoute: "/products",
                    sections: [
                      { key: 'productsHeroBanner', name: 'Products Page Banner', desc: 'Top decorative surface catalog title banner' },
                      { key: 'productsCatalogGrid', name: 'Products & Finishes Cards', desc: 'Full architectural finish cards with specifications and CTA links' }
                    ]
                  },
                  {
                    title: "Project Portfolio & Gallery Page",
                    previewRoute: "/gallery",
                    sections: [
                      { key: 'galleryHeroBanner', name: 'Gallery Page Banner', desc: 'Top completed and ongoing work header banner' },
                      { key: 'galleryProjectShowcase', name: 'Landmark Client Project Showcase', desc: 'Detailed client project cards on Gallery page' },
                      { key: 'galleryPortfolioGrid', name: 'Filterable Texture Gallery & Lightbox', desc: 'Category filter pills, search bar, and full texture photograph grid' }
                    ]
                  },
                  {
                    title: "How We Work / Process Page",
                    previewRoute: "/process",
                    sections: [
                      { key: 'processHeroBanner', name: 'Process Page Banner', desc: 'Top application method header banner' },
                      { key: 'processSteps', name: 'Step-by-Step Application Cards', desc: '6-step structured application and quality check procedure' }
                    ]
                  },
                  {
                    title: "FAQ & Support Page",
                    previewRoute: "/faq",
                    sections: [
                      { key: 'faqHeroBanner', name: 'FAQ Page Banner', desc: 'Top knowledge base title banner' },
                      { key: 'faqAccordion', name: 'Searchable FAQ Accordions', desc: 'Filterable questions and answers on stonecrete and texture' },
                      { key: 'faqContactSection', name: 'Direct Contact & Testimonials', desc: 'Contact form and reviews on FAQ page' }
                    ]
                  },
                  {
                    title: "Contact Us Page",
                    previewRoute: "/contact",
                    sections: [
                      { key: 'contactHeroBanner', name: 'Contact Page Banner', desc: 'Top direct communication title banner' },
                      { key: 'contactDirectSection', name: 'Inquiry Form & Testimonials', desc: 'Primary contact inquiry form and testimonials slider' },
                      { key: 'contactLocationCards', name: 'Experience Center & Location Cards', desc: 'Address, operating hours, phone, and social links cards' }
                    ]
                  },
                  {
                    title: "Global Floating Features",
                    previewRoute: "/",
                    sections: [
                      { key: 'floatingWhatsAppButton', name: 'Floating WhatsApp Quick Action Button', desc: 'Sticky green WhatsApp chat launcher at bottom right' }
                    ]
                  }
                ].map((group, gIdx) => (
                  <div 
                    key={gIdx}
                    style={{
                      background: '#0F172A',
                      border: '1px solid #334155',
                      borderRadius: '10px',
                      padding: '1.25rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.85rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1E293B', paddingBottom: '0.6rem' }}>
                      <span style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: '0.95rem' }}>
                        {group.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPreviewPath(group.previewRoute)}
                        style={{
                          background: 'none',
                          border: '1px solid #334155',
                          borderRadius: '4px',
                          color: '#94A3B8',
                          fontSize: '0.725rem',
                          padding: '0.2rem 0.5rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem'
                        }}
                      >
                        <Eye size={12} />
                        <span>Preview Page</span>
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      {group.sections.map((sec) => {
                        const isVisible = draftData.sectionVisibility?.[sec.key] !== false;
                        return (
                          <div
                            key={sec.key}
                            style={{
                              background: '#1E293B',
                              border: isVisible ? '1px solid #334155' : '1px dashed #EF4444',
                              borderRadius: '8px',
                              padding: '0.75rem 0.9rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '1rem',
                              transition: 'all 0.2s ease',
                              opacity: isVisible ? 1 : 0.65
                            }}
                          >
                            <div style={{ flexGrow: 1, minWidth: 0 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ fontWeight: 700, color: isVisible ? '#F8FAFC' : '#94A3B8', fontSize: '0.875rem' }}>
                                  {sec.name}
                                </span>
                                <span style={{
                                  fontSize: '0.68rem',
                                  padding: '0.15rem 0.45rem',
                                  borderRadius: '4px',
                                  fontWeight: 700,
                                  background: isVisible ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                                  color: isVisible ? '#4ADE80' : '#FCA5A5',
                                  border: isVisible ? '1px solid rgba(34, 197, 94, 0.3)' : '1px solid rgba(239, 68, 68, 0.3)'
                                }}>
                                  {isVisible ? 'Visible' : 'Hidden'}
                                </span>
                              </div>
                              <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.75rem', color: '#64748B' }}>
                                {sec.desc}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const nextVal = !isVisible;
                                updateDraftField(`sectionVisibility.${sec.key}`, nextVal);
                                showToast(`${sec.name} is now ${nextVal ? 'Visible' : 'Hidden'}`);
                              }}
                              style={{
                                padding: '0.45rem 0.85rem',
                                borderRadius: '6px',
                                border: 'none',
                                background: isVisible ? 'var(--accent-gold)' : '#334155',
                                color: isVisible ? '#000000' : '#E2E8F0',
                                fontWeight: 700,
                                fontSize: '0.78rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                                flexShrink: 0,
                                transition: 'all 0.2s ease'
                              }}
                            >
                              {isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
                              <span>{isVisible ? 'Hide Section' : 'Unhide Section'}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB SEO: SEARCH ENGINE OPTIMIZATION (BANGALORE FOCUSED) */}
            {activeTab === 'seo' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ borderBottom: '1px solid #334155', paddingBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <Globe size={18} color="var(--accent-gold)" />
                    <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.15rem', margin: 0, fontWeight: 800 }}>
                      Bangalore SEO & Page Meta Manager
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.825rem', color: '#94A3B8', margin: 0 }}>
                    Customize page titles, meta descriptions, and search keywords for every page focused on Bangalore ranking.
                  </p>
                </div>

                {[
                  { id: 'home', name: 'Home Page', route: '/' },
                  { id: 'about', name: 'Who We Are (About Us)', route: '/about' },
                  { id: 'products', name: 'Products & Finishes Catalog', route: '/products' },
                  { id: 'gallery', name: 'Project Portfolio & Gallery', route: '/gallery' },
                  { id: 'process', name: 'How We Work (Process)', route: '/process' },
                  { id: 'faq', name: 'Frequently Asked Questions (FAQ)', route: '/faq' },
                  { id: 'contact', name: 'Contact Us & Experience Center', route: '/contact' }
                ].map((p) => {
                  const seoData = draftData.seo?.[p.id] || {};
                  return (
                    <div 
                      key={p.id}
                      style={{
                        background: '#0F172A',
                        border: '1px solid #334155',
                        borderRadius: '10px',
                        padding: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1E293B', paddingBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: '0.95rem' }}>
                          {p.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPreviewPath(p.route)}
                          style={{
                            background: 'none',
                            border: '1px solid #334155',
                            borderRadius: '4px',
                            color: '#94A3B8',
                            fontSize: '0.725rem',
                            padding: '0.2rem 0.5rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <Eye size={12} />
                          <span>Preview Route</span>
                        </button>
                      </div>

                      <div className="cms-form-group">
                        <label className="cms-label">Meta Title (Google Search Heading)</label>
                        <input 
                          type="text" 
                          value={seoData.title || ''} 
                          onChange={(e) => updateDraftField(`seo.${p.id}.title`, e.target.value)} 
                          className="cms-input"
                          placeholder="Page Title focused on Bangalore..."
                        />
                      </div>

                      <div className="cms-form-group">
                        <label className="cms-label">Meta Description (Snippet under Title in Google)</label>
                        <textarea 
                          rows={3} 
                          value={seoData.description || ''} 
                          onChange={(e) => updateDraftField(`seo.${p.id}.description`, e.target.value)} 
                          className="cms-input"
                          placeholder="150-160 characters describing the page for Bangalore clients..."
                        />
                      </div>

                      <div className="cms-form-group">
                        <label className="cms-label">Target Keywords (Comma-separated)</label>
                        <input 
                          type="text" 
                          value={seoData.keywords || ''} 
                          onChange={(e) => updateDraftField(`seo.${p.id}.keywords`, e.target.value)} 
                          className="cms-input"
                          placeholder="e.g. Wall Texture Bangalore, Stonecrete Plaster Bangalore..."
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 1: GLOBAL SITE SETTINGS */}
            {activeTab === 'global' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Global Brand & Contact Settings</h3>
                
                <div>
                  <label className="cms-label">Company Name</label>
                  <input 
                    type="text" 
                    value={draftData.global.companyName} 
                    onChange={(e) => updateDraftField('global.companyName', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div>
                  <label className="cms-label">Brand Tagline</label>
                  <input 
                    type="text" 
                    value={draftData.global.tagline} 
                    onChange={(e) => updateDraftField('global.tagline', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div>
                  <label className="cms-label">Company Description</label>
                  <textarea 
                    rows={3} 
                    value={draftData.global.description} 
                    onChange={(e) => updateDraftField('global.description', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label className="cms-label">Primary Phone (Header, Footer, Call CTAs)</label>
                    <input 
                      type="text" 
                      value={draftData.global.phone || ''} 
                      onChange={(e) => updateDraftField('global.phone', e.target.value)} 
                      placeholder="e.g. +91 96113 76688"
                      className="cms-input"
                    />
                  </div>
                  <div>
                    <label className="cms-label">Alternate / 2nd Phone Number</label>
                    <input 
                      type="text" 
                      value={draftData.global.altPhone || ''} 
                      onChange={(e) => updateDraftField('global.altPhone', e.target.value)} 
                      placeholder="e.g. +91 93710 01903"
                      className="cms-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="cms-label">Email Address</label>
                  <input 
                    type="email" 
                    value={draftData.global.email} 
                    onChange={(e) => updateDraftField('global.email', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div>
                  <label className="cms-label">Display Center Address</label>
                  <textarea 
                    rows={2} 
                    value={draftData.global.address} 
                    onChange={(e) => updateDraftField('global.address', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <ImagePicker 
                  label="Logo Image" 
                  value={draftData.global.logoUrl} 
                  onChange={(val) => updateDraftField('global.logoUrl', val)} 
                />

                <h4 style={{ color: '#CBD5E1', fontSize: '0.95rem', marginTop: '0.5rem', marginBottom: '0.2rem' }}>Social Media & WhatsApp</h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label className="cms-label">WhatsApp Number (e.g. 919611376688)</label>
                    <input 
                      type="text" 
                      value={draftData.global.whatsappNumber || ''} 
                      onChange={(e) => updateDraftField('global.whatsappNumber', e.target.value)} 
                      placeholder="e.g. 919611376688"
                      className="cms-input"
                    />
                  </div>
                  <div>
                    <label className="cms-label">Request Quote Button Phone Number</label>
                    <input 
                      type="text" 
                      value={draftData.global.quotePhone || ''} 
                      onChange={(e) => updateDraftField('global.quotePhone', e.target.value)} 
                      placeholder="Dedicated number for Request Quote modal"
                      className="cms-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="cms-label">Instagram Profile Link</label>
                  <input 
                    type="text" 
                    value={draftData.global.instagram} 
                    onChange={(e) => updateDraftField('global.instagram', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div>
                  <label className="cms-label">Facebook Profile Link</label>
                  <input 
                    type="text" 
                    value={draftData.global.facebook} 
                    onChange={(e) => updateDraftField('global.facebook', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div>
                  <label className="cms-label">YouTube Channel Link</label>
                  <input 
                    type="text" 
                    value={draftData.global.youtube} 
                    onChange={(e) => updateDraftField('global.youtube', e.target.value)} 
                    className="cms-input"
                  />
                </div>
              </div>
            )}

            {/* TAB 2: HERO SLIDER EDITOR */}
            {activeTab === 'hero' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Hero Slider (4 Slides)</h3>
                
                {draftData.heroSlider.map((slide, idx) => (
                  <div key={slide.id || idx} className="cms-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>Slide #{idx + 1}</span>
                      <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{slide.id}</span>
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Badge Tagline</label>
                      <input 
                        type="text" 
                        value={slide.badgeText} 
                        onChange={(e) => updateDraftField(`heroSlider.${idx}.badgeText`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Slide Title</label>
                      <input 
                        type="text" 
                        value={slide.title} 
                        onChange={(e) => updateDraftField(`heroSlider.${idx}.title`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Title Highlight Text</label>
                      <input 
                        type="text" 
                        value={slide.highlight} 
                        onChange={(e) => updateDraftField(`heroSlider.${idx}.highlight`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Subtitle Description</label>
                      <textarea 
                        rows={2} 
                        value={slide.subtitle} 
                        onChange={(e) => updateDraftField(`heroSlider.${idx}.subtitle`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <ImagePicker 
                      label="Background Image" 
                      value={slide.image} 
                      onChange={(val) => updateDraftField(`heroSlider.${idx}.image`, val)} 
                    />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                      <div>
                        <label className="cms-label">Button Text</label>
                        <input 
                          type="text" 
                          value={slide.primaryBtnText} 
                          onChange={(e) => updateDraftField(`heroSlider.${idx}.primaryBtnText`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>
                      <div>
                        <label className="cms-label">Button Link</label>
                        <input 
                          type="text" 
                          value={slide.primaryBtnLink} 
                          onChange={(e) => updateDraftField(`heroSlider.${idx}.primaryBtnLink`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: PRODUCTS CATALOG (DEDICATED SINGLE PRODUCT PAGE EDITOR) */}
            {activeTab === 'products' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>
                    Single Product Page Editor ({draftData.products.length} Products)
                  </h3>
                  <button 
                    onClick={() => {
                      const newId = `product-${Date.now()}`;
                      const newProd = {
                        id: newId,
                        name: "New Architectural Finish",
                        category: "Wall Plaster",
                        tagline: "Custom Texture Solution",
                        description: "Add comprehensive description here...",
                        badge: "New Finish",
                        mainImage: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg",
                        options: [],
                        features: ["100% Weatherproof & UV Guarantee", "High Structural Adhesion"],
                        specifications: { "Application Type": "Supply & Apply", "Thickness": "4.0 mm - 8.0 mm" },
                        gallery: ["/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg"]
                      };
                      updateDraftField('products', [...draftData.products, newProd]);
                      setPreviewPath(`/product/${newId}`);
                      showToast("New product added!");
                    }}
                    className="cms-btn-gold"
                  >
                    <Plus size={16} />
                    <span>Add New Product</span>
                  </button>
                </div>

                <p style={{ fontSize: '0.85rem', color: '#94A3B8', margin: 0 }}>
                  Select a product below to edit its dedicated single page fields, options, specifications, and gallery photos. The live preview frame will automatically switch to that product's single page!
                </p>

                {/* Product Tabs Selector Pills */}
                <div style={{
                  display: 'flex',
                  gap: '0.5rem',
                  overflowX: 'auto',
                  paddingBottom: '0.5rem',
                  borderBottom: '1px solid #334155'
                }}>
                  {draftData.products.map((p, idx) => (
                    <button
                      key={p.id || idx}
                      onClick={() => setPreviewPath(`/product/${p.id}`)}
                      style={{
                        padding: '0.45rem 0.85rem',
                        borderRadius: '6px',
                        border: '1px solid #334155',
                        background: previewPath.includes(p.id) ? 'var(--accent-gold)' : '#1E293B',
                        color: previewPath.includes(p.id) ? '#000' : '#E2E8F0',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        cursor: 'pointer'
                      }}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>

                {draftData.products.map((prod, idx) => (
                  <div 
                    key={idx} 
                    className="cms-card"
                    style={{
                      border: previewPath.includes(prod.id) ? '2px solid var(--accent-gold)' : '1px solid #334155'
                    }}
                  >
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #334155', paddingBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: '1.05rem' }}>
                          #{idx + 1}. {prod.name}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#94A3B8', background: '#0F172A', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                          ID: {prod.id}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                          onClick={() => setPreviewPath(`/product/${prod.id}`)}
                          style={{
                            padding: '0.35rem 0.65rem',
                            borderRadius: '4px',
                            border: '1px solid var(--accent-gold)',
                            background: 'transparent',
                            color: 'var(--accent-gold)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          👁️ View In Preview
                        </button>

                        <button 
                          onClick={() => {
                            if (window.confirm(`Delete product "${prod.name}"?`)) {
                              const updated = draftData.products.filter((_, i) => i !== idx);
                              updateDraftField('products', updated);
                              showToast("Product deleted!");
                            }
                          }}
                          style={{ color: '#F87171', background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}
                          title="Delete Product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Basic Info */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                      <div className="cms-form-group">
                        <label className="cms-label">Product Name</label>
                        <input 
                          type="text" 
                          value={prod.name} 
                          onChange={(e) => updateDraftField(`products.${idx}.name`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>
                      <div className="cms-form-group">
                        <label className="cms-label">Product ID / URL Slug</label>
                        <input 
                          type="text" 
                          value={prod.id || ''} 
                          onChange={(e) => {
                            const slug = e.target.value
                              .toLowerCase()
                              .replace(/[^a-z0-9-]+/g, '-')
                              .replace(/^-+/, '');
                            updateDraftField(`products.${idx}.id`, slug);
                          }}
                          placeholder="e.g. micro-cement"
                          className="cms-input"
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                      <div>
                        <label className="cms-label">Category</label>
                        <input 
                          type="text" 
                          value={prod.category} 
                          onChange={(e) => updateDraftField(`products.${idx}.category`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>
                      <div>
                        <label className="cms-label">Badge Tag (e.g. Flagship Finish)</label>
                        <input 
                          type="text" 
                          value={prod.badge} 
                          onChange={(e) => updateDraftField(`products.${idx}.badge`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Tagline / Subheading</label>
                      <input 
                        type="text" 
                        value={prod.tagline} 
                        onChange={(e) => updateDraftField(`products.${idx}.tagline`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    {/* Main Image */}
                    <ImagePicker 
                      label="Main Product Hero Image" 
                      value={prod.mainImage} 
                      onChange={(val) => updateDraftField(`products.${idx}.mainImage`, val)} 
                    />

                    {/* Description */}
                    <div className="cms-form-group">
                      <label className="cms-label">Full Product Description</label>
                      <textarea 
                        rows={3} 
                        value={prod.description} 
                        onChange={(e) => updateDraftField(`products.${idx}.description`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    {/* Key Features List */}
                    <div className="cms-form-group">
                      <label className="cms-label">Key Features (One feature per line)</label>
                      <textarea 
                        rows={4} 
                        value={Array.isArray(prod.features) ? prod.features.join('\n') : ''} 
                        onChange={(e) => updateDraftField(`products.${idx}.features`, e.target.value.split('\n'))} 
                        className="cms-input"
                      />
                    </div>

                    {/* Single Page Gallery Images Array */}
                    <div style={{
                      background: '#0F172A',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      padding: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                          Product Single Page Gallery Images ({prod.gallery ? prod.gallery.length : 0})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const currentGal = prod.gallery || [];
                            updateDraftField(`products.${idx}.gallery`, [...currentGal, prod.mainImage || '/Logo.jpeg']);
                          }}
                          style={{
                            padding: '0.3rem 0.65rem',
                            borderRadius: '4px',
                            border: 'none',
                            background: 'var(--accent-gold)',
                            color: '#000',
                            fontWeight: 700,
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <Plus size={14} />
                          <span>Add Gallery Photo</span>
                        </button>
                      </div>

                      {prod.gallery && prod.gallery.map((gImg, gIdx) => (
                        <div key={gIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', minWidth: 0, boxSizing: 'border-box' }}>
                          <div style={{ flexGrow: 1, minWidth: 0 }}>
                            <ImagePicker
                              label={`Gallery Photo #${gIdx + 1}`}
                              value={gImg}
                              onChange={(val) => {
                                const updated = [...prod.gallery];
                                updated[gIdx] = val;
                                updateDraftField(`products.${idx}.gallery`, updated);
                              }}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = prod.gallery.filter((_, i) => i !== gIdx);
                              updateDraftField(`products.${idx}.gallery`, updated);
                            }}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#F87171',
                              cursor: 'pointer',
                              padding: '0.4rem',
                              marginTop: '1.25rem',
                              flexShrink: 0
                            }}
                            title="Remove Gallery Photo"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Specifications Table Key-Value Pairs */}
                    <div style={{
                      background: '#0F172A',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      padding: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      width: '100%',
                      boxSizing: 'border-box',
                      minWidth: 0
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                          Technical Specifications Table
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const currentSpecs = prod.specifications || {};
                            const newKey = `Specification ${Object.keys(currentSpecs).length + 1}`;
                            updateDraftField(`products.${idx}.specifications`, { ...currentSpecs, [newKey]: 'Details...' });
                          }}
                          style={{
                            padding: '0.3rem 0.65rem',
                            borderRadius: '4px',
                            border: 'none',
                            background: 'var(--accent-gold)',
                            color: '#000',
                            fontWeight: 700,
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <Plus size={14} />
                          <span>Add Spec Row</span>
                        </button>
                      </div>

                      {prod.specifications && Object.entries(prod.specifications).map(([sKey, sVal], sIdx) => (
                        <div key={sIdx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.5rem', alignItems: 'center', width: '100%', minWidth: 0, boxSizing: 'border-box' }}>
                          <input 
                            type="text" 
                            value={sKey} 
                            onChange={(e) => {
                              const newKey = e.target.value;
                              const current = { ...prod.specifications };
                              delete current[sKey];
                              current[newKey] = sVal;
                              updateDraftField(`products.${idx}.specifications`, current);
                            }}
                            placeholder="Spec Name (e.g. Thickness)" 
                            className="cms-input"
                            style={{ fontSize: '0.825rem', minWidth: 0 }}
                          />
                          <input 
                            type="text" 
                            value={sVal} 
                            onChange={(e) => {
                              updateDraftField(`products.${idx}.specifications.${sKey}`, e.target.value);
                            }}
                            placeholder="Spec Value (e.g. 8mm - 15mm)" 
                            className="cms-input"
                            style={{ fontSize: '0.825rem', minWidth: 0 }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const current = { ...prod.specifications };
                              delete current[sKey];
                              updateDraftField(`products.${idx}.specifications`, current);
                            }}
                            style={{ background: 'none', border: 'none', color: '#F87171', cursor: 'pointer', flexShrink: 0 }}
                            title="Delete spec row"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>

                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: BEFORE & AFTER TRANSFORMATIONS */}
            {activeTab === 'beforeAfter' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Before & After Comparisons</h3>
                
                <div>
                  <label className="cms-label">Section Badge</label>
                  <input 
                    type="text" 
                    value={draftData.beforeAfter.badge} 
                    onChange={(e) => updateDraftField('beforeAfter.badge', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div>
                  <label className="cms-label">Section Title</label>
                  <input 
                    type="text" 
                    value={draftData.beforeAfter.title} 
                    onChange={(e) => updateDraftField('beforeAfter.title', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div>
                  <label className="cms-label">Section Subtitle</label>
                  <textarea 
                    rows={2} 
                    value={draftData.beforeAfter.subtitle} 
                    onChange={(e) => updateDraftField('beforeAfter.subtitle', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label className="cms-label">Before Label Badge</label>
                    <input 
                      type="text" 
                      value={draftData.beforeAfter.beforeLabelCustom || 'Before : Base preparation'} 
                      onChange={(e) => updateDraftField('beforeAfter.beforeLabelCustom', e.target.value)} 
                      className="cms-input"
                      placeholder="e.g. Before : Base preparation"
                    />
                  </div>
                  <div>
                    <label className="cms-label">After Label Badge</label>
                    <input 
                      type="text" 
                      value={draftData.beforeAfter.afterLabelCustom || 'AFTER: 7Hills Finish'} 
                      onChange={(e) => updateDraftField('beforeAfter.afterLabelCustom', e.target.value)} 
                      className="cms-input"
                      placeholder="e.g. AFTER: 7Hills Finish"
                    />
                  </div>
                </div>

                {draftData.beforeAfter.items.map((item, idx) => (
                  <div key={item.id || idx} className="cms-card">
                    <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>Comparison Card #{idx + 1}</span>
                    
                    <div className="cms-form-group" style={{ marginTop: '0.5rem' }}>
                      <label className="cms-label">Title</label>
                      <input 
                        type="text" 
                        value={item.title} 
                        onChange={(e) => updateDraftField(`beforeAfter.items.${idx}.title`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Surface Details</label>
                      <input 
                        type="text" 
                        value={item.surface} 
                        onChange={(e) => updateDraftField(`beforeAfter.items.${idx}.surface`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <ImagePicker 
                      label="Before Image" 
                      value={item.beforeImage} 
                      onChange={(val) => updateDraftField(`beforeAfter.items.${idx}.beforeImage`, val)} 
                    />

                    <ImagePicker 
                      label="After Image" 
                      value={item.afterImage} 
                      onChange={(val) => updateDraftField(`beforeAfter.items.${idx}.afterImage`, val)} 
                    />
                  </div>
                ))}
              </div>
            )}

            {/* TAB 5: WHY US & ELEVATING DESIGN */}
            {activeTab === 'whyUs' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Why Choose Us Section</h3>
                
                <div>
                  <label className="cms-label">Section Title</label>
                  <input 
                    type="text" 
                    value={draftData.whyUs.title} 
                    onChange={(e) => updateDraftField('whyUs.title', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                <div>
                  <label className="cms-label">Section Subtitle</label>
                  <textarea 
                    rows={2} 
                    value={draftData.whyUs.subtitle} 
                    onChange={(e) => updateDraftField('whyUs.subtitle', e.target.value)} 
                    className="cms-input"
                  />
                </div>

                {draftData.whyUs.cards.map((card, idx) => (
                  <div key={card.id || idx} className="cms-card">
                    <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>Feature #{idx + 1}</span>
                    <div className="cms-form-group" style={{ marginTop: '0.5rem' }}>
                      <label className="cms-label">Title</label>
                      <input 
                        type="text" 
                        value={card.title} 
                        onChange={(e) => updateDraftField(`whyUs.cards.${idx}.title`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>
                    <div className="cms-form-group">
                      <label className="cms-label">Description</label>
                      <textarea 
                        rows={2} 
                        value={card.description} 
                        onChange={(e) => updateDraftField(`whyUs.cards.${idx}.description`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>
                  </div>
                ))}

                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', marginTop: '1rem', margin: 0 }}>Elevating Design Content</h3>
                <div>
                  <label className="cms-label">Paragraph 1</label>
                  <textarea 
                    rows={3} 
                    value={draftData.elevatingDesign.paragraph1} 
                    onChange={(e) => updateDraftField('elevatingDesign.paragraph1', e.target.value)} 
                    className="cms-input"
                  />
                </div>
              </div>
            )}

            {/* TAB 6: TESTIMONIALS MANAGER */}
            {activeTab === 'testimonials' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Client Testimonials ({draftData.testimonials.length})</h3>
                  <button 
                    onClick={() => {
                      const newT = {
                        id: Date.now(),
                        author: "Client Name",
                        role: "Property Owner",
                        location: "Bengaluru",
                        rating: 5,
                        comment: "Exceptional quality wall texture finish!",
                        projectType: "Residential Villa"
                      };
                      updateDraftField('testimonials', [...draftData.testimonials, newT]);
                      showToast("New testimonial added to draft!");
                    }}
                    className="cms-btn-gold"
                  >
                    <Plus size={16} />
                    <span>Add Testimonial</span>
                  </button>
                </div>

                {draftData.testimonials.map((test, idx) => (
                  <div key={test.id || idx} className="cms-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span style={{ fontWeight: 700, color: '#FFF' }}>#{idx + 1}. {test.author}</span>
                      <button 
                        onClick={() => {
                          const updated = draftData.testimonials.filter((_, i) => i !== idx);
                          updateDraftField('testimonials', updated);
                          showToast("Testimonial removed");
                        }}
                        style={{ color: '#F87171', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Author Name</label>
                      <input 
                        type="text" 
                        value={test.author} 
                        onChange={(e) => updateDraftField(`testimonials.${idx}.author`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                      <div>
                        <label className="cms-label">Role / Designation</label>
                        <input 
                          type="text" 
                          value={test.role} 
                          onChange={(e) => updateDraftField(`testimonials.${idx}.role`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>
                      <div>
                        <label className="cms-label">Location</label>
                        <input 
                          type="text" 
                          value={test.location} 
                          onChange={(e) => updateDraftField(`testimonials.${idx}.location`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Review Comment</label>
                      <textarea 
                        rows={3} 
                        value={test.comment} 
                        onChange={(e) => updateDraftField(`testimonials.${idx}.comment`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 7: FAQ MANAGER */}
            {activeTab === 'faq' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>FAQ Items ({draftData.faqs.length})</h3>
                  <button 
                    onClick={() => {
                      const newF = {
                        id: draftData.faqs.length + 1,
                        question: "New Frequently Asked Question?",
                        answer: "Detailed technical answer goes here...",
                        category: "Technical & Application"
                      };
                      updateDraftField('faqs', [...draftData.faqs, newF]);
                      showToast("New FAQ added!");
                    }}
                    className="cms-btn-gold"
                  >
                    <Plus size={16} />
                    <span>Add FAQ</span>
                  </button>
                </div>

                {draftData.faqs.map((faq, idx) => (
                  <div key={faq.id || idx} className="cms-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>Q{idx + 1}.</span>
                      <button 
                        onClick={() => {
                          const updated = draftData.faqs.filter((_, i) => i !== idx);
                          updateDraftField('faqs', updated);
                          showToast("FAQ removed");
                        }}
                        style={{ color: '#F87171', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Question</label>
                      <input 
                        type="text" 
                        value={faq.question} 
                        onChange={(e) => updateDraftField(`faqs.${idx}.question`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Category</label>
                      <input 
                        type="text" 
                        value={faq.category} 
                        onChange={(e) => updateDraftField(`faqs.${idx}.category`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>

                    <div className="cms-form-group">
                      <label className="cms-label">Answer</label>
                      <textarea 
                        rows={3} 
                        value={faq.answer} 
                        onChange={(e) => updateDraftField(`faqs.${idx}.answer`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 8: GALLERY MANAGER */}
            {activeTab === 'gallery' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Gallery Showcase ({draftData.galleryItems.length})</h3>
                  <button 
                    type="button"
                    onClick={() => {
                      const newG = {
                        id: Date.now(),
                        title: "New Architectural Surface",
                        category: "Stonecrete Plaster",
                        location: "Bengaluru, Karnataka",
                        image: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg",
                        images: ["/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg"],
                        description: "Surface details..."
                      };
                      updateDraftField('galleryItems', [...draftData.galleryItems, newG]);
                      showToast("New gallery surface added!");
                    }}
                    className="cms-btn-gold"
                  >
                    <Plus size={16} />
                    <span>Add Surface</span>
                  </button>
                </div>

                <datalist id="gallery-category-options">
                  <option value="Stonecrete Plaster" />
                  <option value="Stonecrete Flooring" />
                  <option value="Pebble Crete" />
                  <option value="Brick Texture" />
                  <option value="Micro Concrete" />
                  <option value="Concrete Texture" />
                  <option value="Granules Finish" />
                </datalist>

                {draftData.galleryItems.map((g, idx) => {
                  const extraImages = Array.isArray(g.images) ? g.images : [];

                  const handleMultipleGalleryUpload = async (e) => {
                    const files = Array.from(e.target.files || []);
                    e.target.value = '';
                    if (files.length === 0) return;

                    setMultiUploadingIdx(idx);
                    try {
                      const uploadedUrls = [];
                      for (const file of files) {
                        const url = await uploadImageFile(file);
                        addMedia({ name: file.name, url });
                        uploadedUrls.push(url);
                      }

                      if (uploadedUrls.length > 0) {
                        const merged = Array.from(new Set([
                          ...(g.image ? [g.image] : []),
                          ...extraImages,
                          ...uploadedUrls
                        ]));
                        if (!g.image) {
                          updateDraftField(`galleryItems.${idx}.image`, uploadedUrls[0]);
                        }
                        updateDraftField(`galleryItems.${idx}.images`, merged);
                        showToast(`Uploaded ${uploadedUrls.length} image(s) to "${g.title}"!`);
                      }
                    } catch (err) {
                      alert(err.message || 'Multi-image upload failed.');
                    } finally {
                      setMultiUploadingIdx(null);
                    }
                  };

                  return (
                    <div key={g.id || idx} className="cms-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 700, color: '#FFF' }}>#{idx + 1}. {g.title}</span>
                        <button 
                          type="button"
                          onClick={() => {
                            const updated = draftData.galleryItems.filter((_, i) => i !== idx);
                            updateDraftField('galleryItems', updated);
                            showToast("Gallery item removed");
                          }}
                          style={{ color: '#F87171', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="cms-form-group">
                        <label className="cms-label">Surface Title</label>
                        <input 
                          type="text" 
                          value={g.title || ''} 
                          onChange={(e) => updateDraftField(`galleryItems.${idx}.title`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                        <div className="cms-form-group">
                          <label className="cms-label">Category</label>
                          <input 
                            type="text" 
                            list="gallery-category-options"
                            value={g.category || ''} 
                            onChange={(e) => updateDraftField(`galleryItems.${idx}.category`, e.target.value)} 
                            className="cms-input"
                          />
                        </div>
                        <div className="cms-form-group">
                          <label className="cms-label">Location</label>
                          <input 
                            type="text" 
                            value={g.location || 'Bengaluru, Karnataka'} 
                            onChange={(e) => updateDraftField(`galleryItems.${idx}.location`, e.target.value)} 
                            className="cms-input"
                          />
                        </div>
                      </div>

                      <div className="cms-form-group">
                        <label className="cms-label">Description</label>
                        <textarea 
                          rows={2}
                          value={g.description || ''} 
                          onChange={(e) => updateDraftField(`galleryItems.${idx}.description`, e.target.value)} 
                          className="cms-input"
                        />
                      </div>

                      <ImagePicker 
                        label="Primary Cover Image" 
                        value={g.image} 
                        onChange={(val) => updateDraftField(`galleryItems.${idx}.image`, val)} 
                      />

                      {/* Multiple Additional Surface Images */}
                      <div style={{
                        marginTop: '0.5rem',
                        paddingTop: '0.85rem',
                        borderTop: '1px solid #334155',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.65rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#CBD5E1' }}>
                            Surface Photo Gallery ({extraImages.length} Additional Photos)
                          </span>
                          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                            <label
                              style={{
                                padding: '0.32rem 0.65rem',
                                borderRadius: '6px',
                                background: 'linear-gradient(135deg, var(--accent-gold) 0%, #B8860B 100%)',
                                color: '#000',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                cursor: multiUploadingIdx === idx ? 'wait' : 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.3rem',
                                opacity: multiUploadingIdx === idx ? 0.7 : 1
                              }}
                            >
                              <Upload size={13} />
                              <span>{multiUploadingIdx === idx ? 'Uploading...' : 'Upload Multiple Images'}</span>
                              <input
                                type="file"
                                multiple
                                accept="image/*"
                                disabled={multiUploadingIdx === idx}
                                onChange={handleMultipleGalleryUpload}
                                style={{ display: 'none' }}
                              />
                            </label>

                            <button
                              type="button"
                              onClick={() => {
                                const fallbackImg = g.image || "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg";
                                updateDraftField(`galleryItems.${idx}.images`, [...extraImages, fallbackImg]);
                              }}
                              style={{
                                padding: '0.32rem 0.65rem',
                                borderRadius: '6px',
                                border: '1px solid #475569',
                                background: '#0F172A',
                                color: '#E2E8F0',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.25rem'
                              }}
                            >
                              <Plus size={13} />
                              <span>Add Image Slot</span>
                            </button>
                          </div>
                        </div>

                        {extraImages.map((imgUrl, imgIdx) => (
                          <div key={imgIdx} style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
                            <div style={{ flexGrow: 1, minWidth: 0 }}>
                              <ImagePicker
                                label={`Photo #${imgIdx + 1}`}
                                value={imgUrl}
                                onChange={(val) => {
                                  const nextImgs = [...extraImages];
                                  nextImgs[imgIdx] = val;
                                  updateDraftField(`galleryItems.${idx}.images`, nextImgs);
                                }}
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const nextImgs = extraImages.filter((_, i) => i !== imgIdx);
                                updateDraftField(`galleryItems.${idx}.images`, nextImgs);
                              }}
                              style={{
                                padding: '0.6rem',
                                borderRadius: '8px',
                                border: '1px solid #334155',
                                background: '#0F172A',
                                color: '#F87171',
                                cursor: 'pointer',
                                flexShrink: 0
                              }}
                              title="Remove photo from surface"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 9: PROCESS STEPS */}
            {activeTab === 'process' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>4-Step Execution Process</h3>
                {draftData.processSteps.map((step, idx) => (
                  <div key={step.id || idx} className="cms-card">
                    <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>Step {step.stepNumber}</span>
                    <div className="cms-form-group" style={{ marginTop: '0.5rem' }}>
                      <label className="cms-label">Title</label>
                      <input 
                        type="text" 
                        value={step.title} 
                        onChange={(e) => updateDraftField(`processSteps.${idx}.title`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>
                    <div className="cms-form-group">
                      <label className="cms-label">Description</label>
                      <textarea 
                        rows={2} 
                        value={step.description} 
                        onChange={(e) => updateDraftField(`processSteps.${idx}.description`, e.target.value)} 
                        className="cms-input"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 10: ABOUT US & CLIENT SHOWCASE */}
            {activeTab === 'about' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ borderBottom: '1px solid #334155', paddingBottom: '0.75rem' }}>
                  <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.15rem', margin: 0, fontWeight: 800 }}>
                    About Us Page Management
                  </h3>
                  <p style={{ fontSize: '0.825rem', color: '#94A3B8', margin: '0.3rem 0 0 0' }}>
                    Edit the About page content, hero banner, client logos slider, and landmark project showcases.
                  </p>
                </div>

                {/* About Page Hero & Story */}
                <div className="cms-card">
                  <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>Page Header & Story</span>
                  
                  <div className="cms-form-group">
                    <label className="cms-label">Page Hero Title</label>
                    <input 
                      type="text" 
                      value={draftData.aboutPage?.heroTitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.heroTitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Page Hero Subtitle</label>
                    <textarea 
                      rows={2} 
                      value={draftData.aboutPage?.heroSubtitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.heroSubtitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Section Title</label>
                    <input 
                      type="text" 
                      value={draftData.aboutPage?.storyTitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.storyTitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Story Paragraph 1</label>
                    <textarea 
                      rows={3} 
                      value={draftData.aboutPage?.storyParagraph1 || ''} 
                      onChange={(e) => updateDraftField('aboutPage.storyParagraph1', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Story Paragraph 2</label>
                    <textarea 
                      rows={3} 
                      value={draftData.aboutPage?.storyParagraph2 || ''} 
                      onChange={(e) => updateDraftField('aboutPage.storyParagraph2', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <ImagePicker 
                    label="About Us Featured Image" 
                    value={draftData.aboutPage?.image || ''} 
                    onChange={(val) => updateDraftField('aboutPage.image', val)} 
                  />
                </div>

                {/* Vision & Mission */}
                <div className="cms-card">
                  <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>Vision & Mission Statements</span>
                  
                  <div className="cms-form-group">
                    <label className="cms-label">Vision Title</label>
                    <input 
                      type="text" 
                      value={draftData.aboutPage?.visionTitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.visionTitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Vision Description</label>
                    <textarea 
                      rows={2} 
                      value={draftData.aboutPage?.visionDesc || ''} 
                      onChange={(e) => updateDraftField('aboutPage.visionDesc', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Mission Title</label>
                    <input 
                      type="text" 
                      value={draftData.aboutPage?.missionTitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.missionTitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Mission Description</label>
                    <textarea 
                      rows={2} 
                      value={draftData.aboutPage?.missionDesc || ''} 
                      onChange={(e) => updateDraftField('aboutPage.missionDesc', e.target.value)} 
                      className="cms-input"
                    />
                  </div>
                </div>

                {/* CLIENT LOGO SLIDER MANAGEMENT */}
                <div style={{
                  background: '#0F172A',
                  border: '1px solid #334155',
                  borderRadius: '10px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                        Client Logos Slider ({(draftData.aboutPage?.clientLogos || []).length} Logos)
                      </span>
                      <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.78rem', color: '#94A3B8' }}>
                        Brand logos that scroll continuously in the interactive logo slider.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const current = draftData.aboutPage?.clientLogos || [];
                        const newLogo = {
                          id: Date.now(),
                          name: "New Client Partner",
                          logo: "/Logo.jpeg"
                        };
                        updateDraftField('aboutPage.clientLogos', [...current, newLogo]);
                        showToast("Client logo added!");
                      }}
                      className="cms-btn-gold"
                      style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                    >
                      <Plus size={14} />
                      <span>Add Logo</span>
                    </button>
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Section Heading</label>
                    <input 
                      type="text" 
                      value={draftData.aboutPage?.clientLogosTitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.clientLogosTitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Section Subtitle</label>
                    <input 
                      type="text" 
                      value={draftData.aboutPage?.clientLogosSubtitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.clientLogosSubtitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  {/* Client Logos List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {(draftData.aboutPage?.clientLogos || []).map((item, idx) => (
                      <div 
                        key={item.id || idx}
                        style={{
                          background: '#1E293B',
                          border: '1px solid #334155',
                          borderRadius: '8px',
                          padding: '0.85rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.75rem'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#CBD5E1' }}>
                            Logo #{idx + 1}: {item.name || 'Unnamed Client'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const current = draftData.aboutPage?.clientLogos || [];
                              const updated = current.filter((_, i) => i !== idx);
                              updateDraftField('aboutPage.clientLogos', updated);
                              showToast("Client logo removed");
                            }}
                            style={{ color: '#F87171', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                            title="Delete Client Logo"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>

                        <div className="cms-form-group">
                          <label className="cms-label">Client / Builder Name</label>
                          <input 
                            type="text" 
                            value={item.name || ''} 
                            onChange={(e) => updateDraftField(`aboutPage.clientLogos.${idx}.name`, e.target.value)} 
                            className="cms-input"
                            style={{ fontSize: '0.85rem' }}
                          />
                        </div>

                        <ImagePicker 
                          label="Client Logo Image" 
                          value={item.logo || ''} 
                          onChange={(val) => updateDraftField(`aboutPage.clientLogos.${idx}.logo`, val)} 
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* PROJECT SHOWCASE MANAGEMENT */}
                <div style={{
                  background: '#0F172A',
                  border: '1px solid #334155',
                  borderRadius: '10px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                        Project Showcase ({(draftData.aboutPage?.projectShowcases || []).length} Projects)
                      </span>
                      <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.78rem', color: '#94A3B8' }}>
                        Showcases with client logo, project image, location, texture category, and short description.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const current = draftData.aboutPage?.projectShowcases || [];
                        const newShowcase = {
                          id: `proj-${Date.now()}`,
                          title: "New Architectural Landmark",
                          client: "Client Developer",
                          clientLogo: "/Logo.jpeg",
                          category: "Stonecrete Plaster",
                          location: "Bengaluru, Karnataka",
                          image: "/images/7hills/Stone%20Crete%20Wall%20Plaster%20Selected/Stone%20Crete%20Wall%20Plaster%201.jpeg",
                          description: "Short project summary and surface texture application details..."
                        };
                        updateDraftField('aboutPage.projectShowcases', [...current, newShowcase]);
                        showToast("New project showcase added!");
                      }}
                      className="cms-btn-gold"
                      style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                    >
                      <Plus size={14} />
                      <span>Add Project</span>
                    </button>
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Showcase Section Title</label>
                    <input 
                      type="text" 
                      value={draftData.aboutPage?.showcaseTitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.showcaseTitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Showcase Section Subtitle</label>
                    <input 
                      type="text" 
                      value={draftData.aboutPage?.showcaseSubtitle || ''} 
                      onChange={(e) => updateDraftField('aboutPage.showcaseSubtitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  {/* Project Showcases List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {(draftData.aboutPage?.projectShowcases || []).map((proj, idx) => (
                      <div 
                        key={proj.id || idx}
                        style={{
                          background: '#1E293B',
                          border: '1px solid #334155',
                          borderRadius: '8px',
                          padding: '1rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.85rem'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                            Project #{idx + 1}: {proj.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const current = draftData.aboutPage?.projectShowcases || [];
                              const updated = current.filter((_, i) => i !== idx);
                              updateDraftField('aboutPage.projectShowcases', updated);
                              showToast("Project removed");
                            }}
                            style={{ color: '#F87171', background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}
                            title="Delete Project Showcase"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="cms-form-group">
                          <label className="cms-label">Project Title</label>
                          <input 
                            type="text" 
                            value={proj.title || ''} 
                            onChange={(e) => updateDraftField(`aboutPage.projectShowcases.${idx}.title`, e.target.value)} 
                            className="cms-input"
                          />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                          <div className="cms-form-group">
                            <label className="cms-label">Client Name</label>
                            <input 
                              type="text" 
                              value={proj.client || ''} 
                              onChange={(e) => updateDraftField(`aboutPage.projectShowcases.${idx}.client`, e.target.value)} 
                              className="cms-input"
                              placeholder="e.g. Prestige Group"
                            />
                          </div>

                          <div className="cms-form-group">
                            <label className="cms-label">Texture Finish Category</label>
                            <input 
                              type="text" 
                              value={proj.category || ''} 
                              onChange={(e) => updateDraftField(`aboutPage.projectShowcases.${idx}.category`, e.target.value)} 
                              className="cms-input"
                              placeholder="e.g. Stonecrete Plaster"
                            />
                          </div>
                        </div>

                        <div className="cms-form-group">
                          <label className="cms-label">Location</label>
                          <input 
                            type="text" 
                            value={proj.location || ''} 
                            onChange={(e) => updateDraftField(`aboutPage.projectShowcases.${idx}.location`, e.target.value)} 
                            className="cms-input"
                            placeholder="e.g. Bengaluru, Karnataka"
                          />
                        </div>

                        <ImagePicker 
                          label="Client Logo" 
                          value={proj.clientLogo || ''} 
                          onChange={(val) => updateDraftField(`aboutPage.projectShowcases.${idx}.clientLogo`, val)} 
                        />

                        <ImagePicker 
                          label="Project Photograph" 
                          value={proj.image || ''} 
                          onChange={(val) => updateDraftField(`aboutPage.projectShowcases.${idx}.image`, val)} 
                        />

                        <div className="cms-form-group">
                          <label className="cms-label">Short Description</label>
                          <textarea 
                            rows={3} 
                            value={proj.description || ''} 
                            onChange={(e) => updateDraftField(`aboutPage.projectShowcases.${idx}.description`, e.target.value)} 
                            className="cms-input"
                            placeholder="Briefly describe the project and texture work executed..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 11: CONTACT PAGE */}
            {activeTab === 'pages' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Contact Page Settings</h3>

                <div className="cms-card">
                  <div className="cms-form-group">
                    <label className="cms-label">Page Hero Title</label>
                    <input 
                      type="text" 
                      value={draftData.contactPage?.heroTitle || ''} 
                      onChange={(e) => updateDraftField('contactPage.heroTitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Page Hero Subtitle</label>
                    <textarea 
                      rows={2} 
                      value={draftData.contactPage?.heroSubtitle || ''} 
                      onChange={(e) => updateDraftField('contactPage.heroSubtitle', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Experience Center Address</label>
                    <input 
                      type="text" 
                      value={draftData.contactPage?.experienceCenterAddress || ''} 
                      onChange={(e) => updateDraftField('contactPage.experienceCenterAddress', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Working Hours</label>
                    <input 
                      type="text" 
                      value={draftData.contactPage?.experienceCenterHours || ''} 
                      onChange={(e) => updateDraftField('contactPage.experienceCenterHours', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Phone Numbers</label>
                    <input 
                      type="text" 
                      value={draftData.contactPage?.experienceCenterPhones || ''} 
                      onChange={(e) => updateDraftField('contactPage.experienceCenterPhones', e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">Email Address</label>
                    <input 
                      type="text" 
                      value={draftData.contactPage?.experienceCenterEmail || ''} 
                      onChange={(e) => updateDraftField('contactPage.experienceCenterEmail', e.target.value)} 
                      className="cms-input"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 12: SECURITY & PASSWORD SETTINGS */}
            {activeTab === 'settings' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', margin: 0 }}>Admin Login Security</h3>
                
                <form onSubmit={handleSaveCredentials} className="cms-card">
                  <div className="cms-form-group">
                    <label className="cms-label">Admin Email</label>
                    <input 
                      type="email" 
                      required 
                      value={newEmail} 
                      onChange={(e) => setNewEmail(e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <div className="cms-form-group">
                    <label className="cms-label">New Password</label>
                    <input 
                      type="password" 
                      required 
                      placeholder="Enter new password" 
                      value={newPassword} 
                      onChange={(e) => setNewPassword(e.target.value)} 
                      className="cms-input"
                    />
                  </div>

                  <button type="submit" className="cms-btn-gold" style={{ marginTop: '0.5rem' }}>
                    <Key size={16} />
                    <span>Update Credentials</span>
                  </button>
                </form>

                {/* Resend Email Configuration Info Card */}
                <div className="cms-card" style={{ marginTop: '0.5rem', borderLeft: '4px solid #DDA035' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#DDA035', marginBottom: '0.75rem' }}>
                    <Mail size={18} />
                    <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#FFF' }}>Lead Email Notifications (Resend API)</h4>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.5, margin: '0 0 1rem 0' }}>
                    Website inquiries from the homepage gold form, contact page, and quote modal are wired to send instant notification alerts directly to <strong>7hillswalltexture@gmail.com</strong> via Resend.
                  </p>
                  <div style={{ background: '#0F172A', padding: '0.85rem 1rem', borderRadius: '8px', fontSize: '0.82rem', color: '#E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div><span style={{ color: '#94A3B8' }}>Recipient:</span> <strong>7hillswalltexture@gmail.com</strong></div>
                    <div><span style={{ color: '#94A3B8' }}>API Endpoint:</span> <code>/api/send-email</code></div>
                    <div><span style={{ color: '#94A3B8' }}>Environment Variable:</span> <code>RESEND_API_KEY</code></div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* RIGHT PANEL: STICKY LIVE SPLIT-SCREEN PREVIEW PANEL */}
        <div style={{
          flexGrow: 1,
          background: '#020617',
          display: 'flex',
          flexDirection: 'column',
          position: 'sticky',
          top: '64px',
          height: 'calc(100vh - 64px)',
          overflow: 'hidden'
        }}>

          {/* PREVIEW TOOLBAR WITH VIEWPORT SWITCHER PLACED RIGHT HERE BELOW TOP CORNER */}
          <div style={{
            height: '48px',
            background: '#0F172A',
            borderBottom: '1px solid #334155',
            padding: '0 1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 700, color: '#94A3B8' }}>
              <Eye size={16} color="var(--accent-gold)" />
              <span>Live Interactive Preview Mode ({previewPath})</span>
            </div>

            {/* DEVICE VIEWPORT SWITCHER BUTTONS (Desktop, Tablet, Mobile) */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              background: '#1E293B',
              padding: '0.25rem',
              borderRadius: '8px',
              border: '1px solid #334155'
            }}>
              {[
                { id: '100%', label: 'Desktop', icon: <Monitor size={15} /> },
                { id: '768px', label: 'Tablet', icon: <Tablet size={15} /> },
                { id: '375px', label: 'Mobile', icon: <Smartphone size={15} /> }
              ].map((vp) => (
                <button
                  key={vp.id}
                  onClick={() => setViewportWidth(vp.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.3rem 0.65rem',
                    borderRadius: '6px',
                    border: 'none',
                    background: viewportWidth === vp.id ? 'var(--accent-gold)' : 'transparent',
                    color: viewportWidth === vp.id ? '#000' : '#94A3B8',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {vp.icon}
                  <span>{vp.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* IFRAME CONTAINER (Centering responsive frame) */}
          <div style={{
            flexGrow: 1,
            padding: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}>
            <div style={{
              width: '100%',
              maxWidth: viewportWidth === '100%' ? '100%' : viewportWidth,
              height: '100%',
              background: 'var(--bg-primary)',
              borderRadius: viewportWidth === '100%' ? '10px' : '20px',
              border: viewportWidth === '100%' ? '1px solid #334155' : '6px solid #334155',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              position: 'relative'
            }}>
              <iframe 
                key={previewKey}
                title="Live CMS Preview" 
                src={previewPath} 
                style={{
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  background: '#FFF'
                }}
              />
            </div>
          </div>

        </div>

      </div>

      {/* Embedded CSS for Admin Styling */}
      <style>{`
        .cms-label {
          display: block;
          font-size: 0.825rem;
          font-weight: 600;
          color: #94A3B8;
          margin-bottom: 0.35rem;
        }
        .cms-input {
          width: 100%;
          padding: 0.65rem 0.85rem;
          background: #1E293B;
          border: 1px solid #334155;
          border-radius: 8px;
          color: #F8FAFC;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s ease;
          font-family: inherit;
        }
        .cms-input:focus {
          border-color: var(--accent-gold);
        }
        .cms-card {
          background: #1E293B;
          border: 1px solid #334155;
          border-radius: 10px;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .cms-form-group {
          display: flex;
          flex-direction: column;
        }
        .cms-btn-gold {
          padding: 0.6rem 1.1rem;
          border-radius: 8px;
          border: none;
          background: linear-gradient(135deg, var(--accent-gold) 0%, #B8860B 100%);
          color: #000;
          font-weight: 700;
          font-size: 0.875rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
      `}</style>

    </div>
  );
};

export default AdminDashboard;
