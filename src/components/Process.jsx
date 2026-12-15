import React from 'react';
import { MessageSquare, Search, Palette, Wrench, Layers, CheckCircle2 } from 'lucide-react';

const Process = ({ hideHeader = false }) => {
  const steps = [
    {
      num: 'Step 1',
      title: 'Consultation',
      description: 'We understand your requirements, preferred style and project specifications.',
      icon: <MessageSquare size={24} />
    },
    {
      num: 'Step 2',
      title: 'Surface Assessment',
      description: 'Our team evaluates the surface and recommends the appropriate preparation and finish.',
      icon: <Search size={24} />
    },
    {
      num: 'Step 3',
      title: 'Finish Selection',
      description: 'We help you select the right texture, colour and finish for your space.',
      icon: <Palette size={24} />
    },
    {
      num: 'Step 4',
      title: 'Surface Preparation',
      description: 'The surface is properly prepared before the final application.',
      icon: <Wrench size={24} />
    },
    {
      num: 'Step 5',
      title: 'Texture Application',
      description: 'Our team applies the selected texture using appropriate techniques.',
      icon: <Layers size={24} />
    },
    {
      num: 'Step 6',
      title: 'Final Inspection',
      description: 'We inspect the completed work to ensure the finish meets the required quality standards.',
      icon: <CheckCircle2 size={24} />
    }
  ];

  return (
    <section id="process" className="section" style={{ background: 'var(--bg-primary)', paddingTop: hideHeader ? '3rem' : undefined }}>
      <div className="container">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="section-header">
            <div className="badge">
              <span>Execution Excellence</span>
            </div>
            <h2 className="section-title">
              How We Work
            </h2>
            <p className="section-subtitle">
              A structured 6-step application process ensuring flawless surface adhesion, stunning aesthetics, and long-lasting durability.
            </p>
          </div>
        )}

        {/* Workflow Timeline Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          position: 'relative'
        }}>
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="card"
              style={{
                position: 'relative',
                padding: '2.25rem',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-gold)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {step.icon}
                </div>

                <span style={{
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  color: 'var(--accent-gold)',
                  background: 'var(--accent-gold-light)',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  letterSpacing: '0.05em'
                }}>
                  {step.num}
                </span>
              </div>

              <h3 style={{ fontSize: '1.3rem', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                {step.title}
              </h3>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Process;
