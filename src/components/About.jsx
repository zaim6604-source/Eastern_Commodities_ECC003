import { CheckCircle2, Target, Eye, Heart } from 'lucide-react';
import { useEffect, useRef } from 'react';

const highlights = [
  'Government Licensed Overseas Employment Agency — No. 0035 / KAR',
  'Specialized placements across Gulf, Europe & East Asia',
  'End-to-end recruitment, visa processing & documentation',
  'Transparent, ethical, and candidate-first approach',
  'Dedicated post-placement support & welfare follow-up',
  'Trusted network of 500+ international partner employers',
];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To connect Pakistan\'s skilled workforce with world-class employers globally — with integrity, precision, and a commitment to life-changing outcomes.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'To be South Asia\'s most respected overseas employment corporation, recognized for transforming careers and uplifting families through dignified work abroad.',
  },
  {
    icon: Heart,
    title: 'Our Values',
    description:
      'Transparency, respect, and accountability guide every placement. Every candidate is a person with aspirations — never just a file on a desk.',
  },
];

export default function About() {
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
      id="about"
      ref={sectionRef}
      style={{
        background: '#f7f4ef',
        padding: '96px 0',
        fontFamily: "'Georgia', 'Times New Roman', serif",
      }}
    >
      <style>{`
        .aos { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .aos-right { transform: translateX(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .aos-in, .aos-left.aos-in, .aos-right.aos-in { opacity: 1; transform: none; }
        .val-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(10,31,46,0.1); }
        .val-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
      `}</style>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

        {/* Section header */}
        <div className="aos text-center" style={{ marginBottom: 64 }}>
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(201,168,76,0.12)',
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
            Who We Are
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
            Pakistan's Premier{' '}
            <span style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 400 }}>
              Overseas Employment
            </span>{' '}
            Corporation
          </h2>
          <p
            style={{
              color: '#5a6a76',
              fontSize: '1.05rem',
              lineHeight: 1.85,
              maxWidth: 620,
              margin: '0 auto',
            }}
          >
            With over 15 years of trusted service, Eastern Commodities Corporation has opened
            international doors for thousands of skilled Pakistani professionals — and continues
            to do so with the same care and rigour it was founded on.
          </p>
        </div>

        {/* Two-column: image + content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 64,
            alignItems: 'center',
            marginBottom: 72,
          }}
        >
          {/* Image block */}
          <div className="w-full" style={{ position: 'relative' }}>
            <div
              style={{
                borderRadius: 6,
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 24px 64px rgba(10,31,46,0.18)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=90"
                alt="Professional team meeting"
                className="w-full h-96 lg:h-[520px] object-cover"
              />
              {/* Dark navy bottom fade */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10,31,46,0.75) 0%, transparent 55%)',
                }}
              />
            </div>

            {/* Decorative corner accent */}
            <div
              style={{
                position: 'absolute',
                bottom: -16,
                right: -16,
                width: 80,
                height: 80,
                border: '2px solid rgba(201,168,76,0.25)',
                borderRadius: 4,
                zIndex: -1,
              }}
            />
          </div>

          {/* Text content */}
          <div className="aos-right">
            <h3
              style={{
                fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)',
                fontWeight: 700,
                color: '#0a1f2e',
                lineHeight: 1.25,
                marginBottom: 20,
                letterSpacing: '-0.01em',
              }}
            >
              Trusted by Thousands of Candidates &{' '}
              <span style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 400 }}>
                Employers Worldwide
              </span>
            </h3>

            {/* Gold rule */}
            <div style={{ width: 48, height: 1.5, background: 'rgba(201,168,76,0.5)', marginBottom: 22 }} />

            <p style={{ color: '#5a6a76', lineHeight: 1.9, marginBottom: 18, fontSize: '0.98rem' }}>
              Founded with one conviction — that Pakistan's workforce deserves access to dignified,
              well-compensated international employment — Eastern Commodities Corporation has grown
              into a full-service overseas recruitment consultancy operating from Karachi with
              global reach across the Gulf, Europe, and East Asia.
            </p>
            <p style={{ color: '#5a6a76', lineHeight: 1.9, marginBottom: 28, fontSize: '0.98rem' }}>
              Our experienced recruitment team handles everything from candidate screening and
              skills verification to employer liaison, visa processing, and pre-departure
              orientation — so both our candidates and partner companies can move with confidence.
            </p>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
              {highlights.map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 2,
                      background: 'rgba(201,168,76,0.12)',
                      border: '1px solid rgba(201,168,76,0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <div style={{ width: 6, height: 6, borderRadius: 1, background: '#c9a84c' }} />
                  </div>
                  <span style={{ color: '#3d4f5c', fontSize: '0.9rem', lineHeight: 1.6 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Value cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 20,
          }}
        >
          {values.map((item, i) => (
            <div
              key={item.title}
              className="aos val-card"
              style={{
                background: '#fff',
                border: '1px solid rgba(201,168,76,0.18)',
                borderTop: '3px solid rgba(201,168,76,0.5)',
                borderRadius: 4,
                padding: '32px 28px',
                transitionDelay: `${i * 120}ms`,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 4,
                  background: 'rgba(10,31,46,0.05)',
                  border: '1px solid rgba(10,31,46,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <item.icon size={20} style={{ color: '#0a1f2e' }} />
              </div>
              <h4
                style={{
                  fontWeight: 700,
                  color: '#0a1f2e',
                  fontSize: '1.05rem',
                  marginBottom: 12,
                  letterSpacing: '0.01em',
                }}
              >
                {item.title}
              </h4>
              <p style={{ color: '#6b7c87', fontSize: '0.88rem', lineHeight: 1.8, margin: 0 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}