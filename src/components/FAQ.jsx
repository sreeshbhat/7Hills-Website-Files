import React, { useState } from 'react';
import { ChevronDown, Search, PhoneCall, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqData = [
  {
    id: 1,
    question: "What is the thickness of the Stone Crete Plaster?",
    answer: "Standard Thickness of Stone Crete Plaster is 8mm, 10mm, or 15mm depending on aggregate size. The most common running thickness for wall applications is 8mm.",
    category: "Plaster & Wall"
  },
  {
    id: 2,
    question: "What is the thickness of Stone Crete FLOORING or Pebble Stone FLOORING?",
    answer: "For Pedestrian Walkways: 15mm. For Light Vehicle Traffic: 20mm or 25mm as per requirements. For Heavy Vehicle Traffic: Stone Crete / Pebble Stone flooring is not advisable.",
    category: "Flooring"
  },
  {
    id: 3,
    question: "Do we need expansion joint Grooves?",
    answer: "Yes, expansion joint grooves are mandatory after every 2 meters. The total area of each panel should not exceed 36 to 40 square feet per panel, whether vertical or horizontal.",
    category: "Technical & Application"
  },
  {
    id: 4,
    question: "How are the grooves created on the surface?",
    answer: "You do not have to create the grooves yourself. Our specialized application team will perform precise grooving according to technical specifications.",
    category: "Technical & Application"
  },
  {
    id: 5,
    question: "How many square feet can be completed in a single day?",
    answer: "Our professional application team can execute approximately 200 Square Feet per single working day per team.",
    category: "Technical & Application"
  },
  {
    id: 6,
    question: "Can Stonecrete or texture plaster be applied during rain?",
    answer: "No. Application work can only resume after rain stops to ensure proper curing, adhesion, and surface finish.",
    category: "Technical & Application"
  },
  {
    id: 7,
    question: "Can we purchase only the raw material and apply it ourselves?",
    answer: "No. To guarantee structural bonding, aesthetic quality, and product warranty, only authorized and trained applicators are certified to apply our products.",
    category: "Ordering & Supply"
  },
  {
    id: 8,
    question: "What surface preparation is required for Stone Crete Plaster?",
    answer: "For proper bonding of Stone Crete Plaster, the base plaster surface must be rough, marked by combing with wavy lines using a wire brush or nail comb. The base must be hard and properly cured for a minimum of 5 to 6 days.",
    category: "Plaster & Wall"
  },
  {
    id: 9,
    question: "What surface preparation is required for Stone Crete or Pebble Stone FLOORING?",
    answer: "For proper bonding of Stone Crete or Pebble Stone flooring, it requires a levelled PCC (Plain Cement Concrete) flooring base marked by combing the surface with wavy lines using a wire brush or nail comb.",
    category: "Flooring"
  },
  {
    id: 10,
    question: "Will the rough texture surface attract dust over time?",
    answer: "Application of 7Hills Wall Texture sealer topcoat minimizes dust accumulation, makes the surface hydrophobic, and enables easy water cleaning.",
    category: "Durability & Care"
  },
  {
    id: 11,
    question: "What is the minimum order quantity (MOQ)?",
    answer: "For projects within Karnataka: Minimum order quantity is 3,000 Square Feet. For projects in other states across India: Minimum order quantity is 10,000 Square Feet.",
    category: "Ordering & Supply"
  },
  {
    id: 12,
    question: "What is the standard lead time for project execution?",
    answer: "Standard lead time is a minimum of 2 weeks following the receipt of the advance payment.",
    category: "Ordering & Supply"
  },
  {
    id: 13,
    question: "Do you undertake pan-India projects outside Karnataka?",
    answer: "Yes, we execute projects pan-India provided the total project work quantity meets the minimum threshold of 10,000 Square Feet.",
    category: "Ordering & Supply"
  },
  {
    id: 14,
    question: "Where can we see physical texture samples?",
    answer: "You can visit our Bangalore Experience Center with a prior appointment. For outstation clients, we provide soft copies and physical sample boxes upon request (nominal sample fee applies).",
    category: "Ordering & Supply"
  },
  {
    id: 15,
    question: "What is the expected lifespan of Stonecrete & texture finishes?",
    answer: "It is a permanent architectural finish designed to endure weather and UV exposure for decades. Periodic maintenance or topcoat re-sealing may be done after several years to refresh surface sheen.",
    category: "Durability & Care"
  }
];

import { useCMS } from '../context/CMSContext';

const categories = ["All", "Plaster & Wall", "Flooring", "Technical & Application", "Ordering & Supply", "Durability & Care"];

const FAQ = ({ onOpenQuote }) => {
  const { siteData } = useCMS();
  const [openId, setOpenId] = useState(1); // Default open 1st item
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const faqItems = siteData.faqs || [];

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = faqItems.filter(item => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section" style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">

        {/* Search & Category Filter Controls */}
        <div style={{ maxWidth: '840px', margin: '0 auto 2.5rem auto' }}>
          
          {/* Search Box */}
          <div style={{
            position: 'relative',
            marginBottom: '1.25rem'
          }}>
            <Search size={18} style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)'
            }} />
            <input 
              type="text"
              placeholder="Search questions (e.g. thickness, grooves, minimum order, rain)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.85rem 1rem 0.85rem 2.8rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                outline: 'none',
                boxShadow: 'var(--shadow-sm)',
                transition: 'border-color 0.2s ease'
              }}
            />
          </div>

          {/* Category Tabs */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            justifyContent: 'center'
          }}>
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.45rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: activeCategory === cat ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                  background: activeCategory === cat ? 'var(--accent-gold)' : 'var(--bg-surface)',
                  color: activeCategory === cat ? '#000' : 'var(--text-main)',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* FAQ Accordion List */}
        <div style={{ maxWidth: '840px', margin: '0 auto' }}>
          {filteredFaqs.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '3rem 1.5rem',
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-muted)'
            }}>
              <p style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.5rem' }}>No matching questions found</p>
              <p style={{ fontSize: '0.9rem' }}>Try searching for alternate keywords like "plaster", "flooring", "thickness", or "sample".</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div 
                    key={faq.id}
                    style={{
                      background: 'var(--bg-surface)',
                      border: isOpen ? '1px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      boxShadow: isOpen ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    <button
                      onClick={() => toggleAccordion(faq.id)}
                      style={{
                        width: '100%',
                        padding: '1.25rem 1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        textAlign: 'left',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text-main)',
                        fontSize: '1.05rem',
                        fontWeight: 700
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{
                          color: 'var(--accent-gold)',
                          fontWeight: 800,
                          fontSize: '0.9rem',
                          minWidth: '24px'
                        }}>
                          Q{faq.id}.
                        </span>
                        <span>{faq.question}</span>
                      </span>

                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: isOpen ? 'var(--accent-gold)' : 'var(--bg-primary)',
                        color: isOpen ? '#000' : 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.3s ease, background-color 0.2s ease',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        flexShrink: 0
                      }}>
                        <ChevronDown size={18} />
                      </div>
                    </button>

                    {isOpen && (
                      <div style={{
                        padding: '0 1.5rem 1.25rem 3.1rem',
                        color: 'var(--text-muted)',
                        lineHeight: 1.7,
                        fontSize: '0.95rem',
                        borderTop: '1px solid var(--border-subtle)',
                        paddingTop: '1rem'
                      }}>
                        <p>{faq.answer}</p>
                        <div style={{ marginTop: '0.75rem' }}>
                          <span style={{
                            display: 'inline-block',
                            padding: '0.2rem 0.6rem',
                            borderRadius: '4px',
                            background: 'var(--bg-primary)',
                            color: 'var(--accent-gold)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            textTransform: 'uppercase'
                          }}>
                            Category: {faq.category}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Help Box */}
          <div style={{
            marginTop: '3.5rem',
            padding: '2rem 2.5rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                <Sparkles size={16} />
                <span>Have a Specific Project Question?</span>
              </div>
              <h4 style={{ fontSize: '1.25rem', color: 'var(--text-main)', margin: 0 }}>
                Need technical assistance or custom site estimate?
              </h4>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button 
                onClick={onOpenQuote}
                className="btn btn-primary"
                style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}
              >
                <span>Request Quotation</span>
              </button>

              <Link 
                to="/contact" 
                className="btn"
                style={{
                  padding: '0.75rem 1.5rem',
                  fontSize: '0.9rem',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-main)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <PhoneCall size={16} color="var(--accent-gold)" />
                <span>Contact Experts</span>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default FAQ;
