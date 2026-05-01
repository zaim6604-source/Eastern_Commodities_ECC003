import { Phone, MapPin, ArrowRight } from 'lucide-react';

const footerLinks = {
  'Quick Links': [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Our Services', href: '#services' },
    { label: 'Contact Us', href: '#contact' },
  ],
  'Our Services': [
    { label: 'Overseas Placements', href: '#services' },
    { label: 'Visa & Documentation', href: '#services' },
    { label: 'Talent Acquisition', href: '#services' },
    { label: 'Employer Solutions', href: '#services' },
    { label: 'CV Submission', href: '#contact' },
  ],
  'Key Destinations': [
    { label: 'Saudi Arabia', href: '#jobs' },
    { label: 'United Arab Emirates', href: '#jobs' },
    { label: 'Qatar', href: '#jobs' },
    { label: 'Kuwait', href: '#jobs' },
    { label: 'Bahrain & Oman', href: '#jobs' },
  ],
};

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      style={{
        background: '#06121c',
        fontFamily: "'Georgia', 'Times New Roman', serif",
        color: 'rgba(170,192,210,0.65)',
      }}
    >
      {/* Gold top accent line */}
      <div
        style={{
          height: 2,
          background: 'linear-gradient(90deg, transparent, #c9a84c 25%, #e8c97a 50%, #c9a84c 75%, transparent)',
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px 48px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 40,
          }}
        >
          {/* Brand column */}
          <div style={{ gridColumn: 'span 2', minWidth: 220 }}>
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 20, textDecoration: 'none' }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  border: '1.5px solid rgba(201,168,76,0.6)',
                  borderRadius: 4,
                  background: 'rgba(201,168,76,0.07)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  flexShrink: 0,
                }}
              >
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 1, background: 'rgba(201,168,76,0.3)' }} />
                <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: 'rgba(201,168,76,0.3)' }} />
                <div style={{ width: 12, height: 12, background: 'linear-gradient(135deg, #c9a84c, #e8c97a)', transform: 'rotate(45deg)', borderRadius: 2, position: 'relative', zIndex: 1 }} />
              </div>
              <div>
                <span
                  style={{
                    display: 'block',
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#e8c97a',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    lineHeight: 1.3,
                  }}
                >
                  Eastern Commodities
                </span>
                <span
                  style={{
                    display: 'block',
                    fontSize: 9,
                    color: '#7a9bb5',
                    letterSpacing: '0.38em',
                    textTransform: 'uppercase',
                    fontFamily: "'Courier New', monospace",
                  }}
                >
                  Corporation
                </span>
              </div>
            </a>

            <p
              style={{
                fontSize: '0.85rem',
                lineHeight: 1.85,
                color: 'rgba(170,192,210,0.55)',
                maxWidth: 280,
                marginBottom: 22,
              }}
            >
              Pakistan's trusted overseas employment corporation — connecting skilled professionals
              with leading international employers since 2009.
            </p>

            {/* Address */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
              <MapPin size={14} style={{ color: 'rgba(201,168,76,0.6)', flexShrink: 0, marginTop: 3 }} />
              <p style={{ fontSize: '0.8rem', color: 'rgba(170,192,210,0.5)', lineHeight: 1.7, margin: 0 }}>
                Raja Manzil, 29/3-D, Block-6, Nursery,<br />
                PECHS, Karachi East, Sindh
              </p>
            </div>

            {/* Phone */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <Phone size={14} style={{ color: 'rgba(201,168,76,0.6)', flexShrink: 0 }} />
              <a
                href="tel:02134530330"
                style={{
                  fontSize: '0.8rem',
                  color: 'rgba(170,192,210,0.5)',
                  textDecoration: 'none',
                  transition: 'color 0.18s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#c9a84c'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(170,192,210,0.5)'}
              >
                021-34530330 / 021-34521357 / 0321-5875553
              </a>
            </div>

            {/* License badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                background: 'rgba(201,168,76,0.07)',
                border: '1px solid rgba(201,168,76,0.25)',
                borderRadius: 2,
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80' }} />
              <span
                style={{
                  fontSize: 10,
                  color: 'rgba(232,201,122,0.75)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  fontFamily: "'Courier New', monospace",
                }}
              >
                Govt. Licensed — 0036 / KAR
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4
                style={{
                  color: '#e8c97a',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginBottom: 20,
                  fontFamily: "'Courier New', monospace",
                }}
              >
                {title}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: '0.84rem',
                        color: 'rgba(170,192,210,0.55)',
                        textDecoration: 'none',
                        transition: 'color 0.18s, gap 0.18s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.color = '#e8c97a';
                        e.currentTarget.style.gap = '10px';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.color = 'rgba(170,192,210,0.55)';
                        e.currentTarget.style.gap = '6px';
                      }}
                    >
                      <ArrowRight size={11} style={{ color: 'rgba(201,168,76,0.5)', flexShrink: 0 }} />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '1px solid rgba(201,168,76,0.1)',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <p
            style={{
              fontSize: '0.76rem',
              color: 'rgba(170,192,210,0.35)',
              margin: 0,
              fontFamily: "'Courier New', monospace",
              letterSpacing: '0.04em',
            }}
          >
            © {new Date().getFullYear()} Eastern Commodities Corporation. All rights reserved. | License No. 0036 / KAR
          </p>
          <p
            style={{
              fontSize: '0.76rem',
              color: 'rgba(170,192,210,0.35)',
              margin: 0,
              fontFamily: "'Courier New', monospace",
              letterSpacing: '0.04em',
            }}
          >
            Overseas Employment & Recruitment Solutions — Karachi, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}