import { Plane, FileText, Users2, Building2, ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';

const services = [
  {
    icon: Plane,
    title: 'Overseas Placements',
    shortDesc: 'Placing skilled Pakistani professionals with reputable employers across the Gulf, Europe, and East Asia.',
    features: [
      'Gulf region — UAE, Saudi Arabia, Qatar, Kuwait, Oman',
      'European employment & skilled worker visas',
      'East Asia & Far East opportunities',
      'Skilled, semi-skilled & labour programs',
      'Pre-departure orientation & cultural briefing',
    ],
    badge: 'Most Sought',
    accentChar: '01',
  },
  {
    icon: FileText,
    title: 'Visa & Documentation',
    shortDesc: 'Complete visa coordination and documentation management — handled with accuracy and speed.',
    features: [
      'Work visa application & embassy coordination',
      'Document attestation & verification',
      'Medical & GAMCA examination support',
      'NADRA & OEC documentation guidance',
      'Demand letter & contract processing',
    ],
    badge: 'Fast Track',
    accentChar: '02',
  },
  {
    icon: Users2,
    title: 'Talent Acquisition',
    shortDesc: 'Rigorous candidate screening and selection to ensure only the most qualified professionals are presented.',
    features: [
      'Job profiling & detailed candidate screening',
      'Trade testing & skills assessment',
      'Background & reference verification',
      'Interview scheduling & coordination',
      'Shortlisting & final selection support',
    ],
    badge: 'Comprehensive',
    accentChar: '03',
  },
  {
    icon: Building2,
    title: 'Employer Solutions',
    shortDesc: 'Dedicated B2B workforce solutions for international companies requiring reliable, vetted talent.',
    features: [
      'Bulk hiring campaigns & mobilisation drives',
      'Customised workforce planning & strategy',
      'On-site interview & trade test facilitation',
      'Manpower supply agreements & contracts',
      'Post-placement follow-up & support',
    ],
    badge: 'B2B',
    accentChar: '04',
  },
];

function ServiceCard({ service, index }) {
  return (
    <div
      className="aos"
      style={{
        background: '#fff',
        border: '1px solid rgba(201,168,76,0.15)',
        borderTop: '3px solid rgba(201,168,76,0.45)',
        borderRadius: 4,
        padding: '32px 28px 26px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        transitionDelay: `${index * 110}ms`,
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        boxShadow: '0 2px 16px rgba(10,31,46,0.05)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 16px 48px rgba(10,31,46,0.12)';
        e.currentTarget.style.borderTopColor = '#c9a84c';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 16px rgba(10,31,46,0.05)';
        e.currentTarget.style.borderTopColor = 'rgba(201,168,76,0.45)';
      }}
    >
      {/* Large muted number watermark */}
      <span
        style={{
          position: 'absolute',
          top: 12,
          right: 20,
          fontSize: 56,
          fontWeight: 700,
          color: 'rgba(201,168,76,0.07)',
          lineHeight: 1,
          fontFamily: "'Courier New', monospace",
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {service.accentChar}
      </span>

      {/* Icon + badge row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 4,
            background: '#0a1f2e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <service.icon size={20} style={{ color: '#c9a84c' }} />
        </div>
        <span
          style={{
            fontSize: 9.5,
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            padding: '4px 11px',
            background: 'rgba(201,168,76,0.1)',
            border: '1px solid rgba(201,168,76,0.3)',
            color: '#8a6820',
            borderRadius: 2,
            fontFamily: "'Courier New', monospace",
          }}
        >
          {service.badge}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontSize: '1.12rem',
          fontWeight: 700,
          color: '#0a1f2e',
          letterSpacing: '0.01em',
          marginBottom: 10,
          fontFamily: "'Georgia', serif",
        }}
      >
        {service.title}
      </h3>

      {/* Thin gold divider */}
      <div style={{ width: 36, height: 1.5, background: 'rgba(201,168,76,0.45)', marginBottom: 14, borderRadius: 1 }} />

      {/* Description */}
      <p
        style={{
          color: '#6b7c87',
          fontSize: '0.86rem',
          lineHeight: 1.8,
          marginBottom: 20,
          fontFamily: "'Georgia', serif",
        }}
      >
        {service.shortDesc}
      </p>

      {/* Feature list */}
      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 9, flex: 1 }}>
        {service.features.map((feature) => (
          <li key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 1,
                background: 'rgba(201,168,76,0.1)',
                border: '1px solid rgba(201,168,76,0.38)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: 3,
              }}
            >
              <div style={{ width: 5, height: 5, borderRadius: 1, background: '#c9a84c' }} />
            </div>
            <span style={{ color: '#4a5c68', fontSize: '0.8rem', lineHeight: 1.65, fontFamily: "'Georgia', serif" }}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

     
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.aos').forEach((el) => el.classList.add('aos-in'));
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        background: '#f7f4ef',
        padding: '96px 0',
        fontFamily: "'Georgia', 'Times New Roman', serif",
      }}
      className='-mt-24'
    >
      <style>{`
        .aos { opacity: 0; transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .aos-in { opacity: 1 !important; transform: none !important; }
      `}</style>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

        {/* Section header */}
        <div className="aos" style={{ textAlign: 'center', marginBottom: 60 }}>
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.35)',
              color: '#8a6820',
              fontSize: 10.5,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              padding: '6px 18px',
              borderRadius: 2,
              marginBottom: 20,
              fontFamily: "'Courier New', monospace",
            }}
          >
            What We Offer
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
              fontWeight: 700,
              color: '#0a1f2e',
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              marginBottom: 18,
            }}
          >
            Full-Spectrum{' '}
            <span style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 400 }}>
              Recruitment & Employment
            </span>{' '}
            Services
          </h2>
          <p
            style={{
              color: '#5a6a76',
              fontSize: '1.02rem',
              lineHeight: 1.85,
              maxWidth: 580,
              margin: '0 auto',
            }}
          >
            From candidate sourcing and skills verification to visa processing and post-placement
            welfare — Eastern Commodities Corporation manages every stage of the international
            employment journey.
          </p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 22,
            marginBottom: 56,
          }}
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* CTA Banner */}
        <div
          className="aos"
          style={{
            borderRadius: 4,
            padding: '56px 48px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #0a1f2e 0%, #0d2b3e 60%, #0f3550 100%)',
            border: '1px solid rgba(201,168,76,0.2)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: 2,
              background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #e8c97a 50%, #c9a84c 70%, transparent)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '50%', right: '-8%',
              width: 300, height: 300,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p
              style={{
                color: 'rgba(201,168,76,0.65)',
                fontSize: 10.5,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                fontFamily: "'Courier New', monospace",
                marginBottom: 16,
              }}
            >
              Start Your Journey
            </p>
            <h3
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
                fontWeight: 700,
                color: '#f5ead8',
                marginBottom: 14,
                letterSpacing: '-0.01em',
              }}
            >
              Ready to Work Abroad?
            </h3>
            <p
              style={{
                color: 'rgba(190,210,228,0.62)',
                fontSize: '0.97rem',
                lineHeight: 1.8,
                maxWidth: 500,
                margin: '0 auto 32px',
              }}
            >
              Speak with our recruitment consultants today and take the first step toward
              a rewarding international career with Eastern Commodities Corporation.
            </p>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '13px 32px',
                background: 'transparent',
                color: '#e8c97a',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                borderRadius: 3,
                border: '1.5px solid rgba(201,168,76,0.55)',
                textDecoration: 'none',
                fontFamily: "'Georgia', serif",
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(201,168,76,0.1)';
                e.currentTarget.style.borderColor = '#c9a84c';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(201,168,76,0.18)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(201,168,76,0.55)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Get in Touch with Us
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}