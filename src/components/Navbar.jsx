import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['home', 'about', 'services', 'jobs', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  };

  return (
    <header
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 shadow-2xl'
          : 'py-5'
      }`}
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: scrolled
          ? 'linear-gradient(135deg, #0a1f2e 0%, #0f2d42 100%)'
          : 'linear-gradient(135deg, rgba(10,31,46,0.92) 0%, rgba(15,45,66,0.92) 100%)',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.3)' : '1px solid rgba(201,168,76,0.15)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #c9a84c 30%, #e8c97a 50%, #c9a84c 70%, transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group"
            style={{ textDecoration: 'none' }}
          >
            {/* Logo mark — geometric diamond grid */}
            <div
              className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              style={{
                width: 44,
                height: 44,
                border: '1.5px solid rgba(201,168,76,0.7)',
                borderRadius: 4,
                background: 'rgba(201,168,76,0.07)',
              }}
            >
              {/* Grid lines */}
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 1, background: 'rgba(201,168,76,0.3)' }} />
              <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: 'rgba(201,168,76,0.3)' }} />
              {/* Center diamond */}
              <div
                style={{
                  width: 14,
                  height: 14,
                  background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                  transform: 'rotate(45deg)',
                  borderRadius: 2,
                }}
              />
            </div>

            <div className="leading-tight">
              <span
                className="block transition-colors duration-300"
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: '#e8c97a',
                  textTransform: 'uppercase',
                }}
              >
                Eastern Commodities
              </span>
              <span
                className="block transition-colors duration-300"
                style={{
                  fontSize: 9,
                  fontWeight: 400,
                  letterSpacing: '0.38em',
                  color: '#7a9bb5',
                  textTransform: 'uppercase',
                  fontFamily: "'Courier New', monospace",
                }}
              >
                Corporation
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative group"
                  style={{
                    padding: '8px 16px',
                    borderRadius: 3,
                    fontSize: 11,
                    fontWeight: isActive ? 600 : 400,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    color: isActive ? '#e8c97a' : 'rgba(208,221,232,0.85)',
                    transition: 'color 0.25s, background 0.25s',
                    background: isActive ? 'rgba(201,168,76,0.08)' : 'transparent',
                    border: isActive ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.color = '#e8c97a';
                      e.currentTarget.style.background = 'rgba(201,168,76,0.06)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'rgba(208,221,232,0.85)';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {link.label}
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 4,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 16,
                        height: 1.5,
                        background: '#c9a84c',
                        borderRadius: 2,
                      }}
                    />
                  )}
                </a>
              );
            })}

            {/* CTA Button */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="ml-4 transition-all duration-300"
              style={{
                padding: '9px 22px',
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: '#0a1f2e',
                background: 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 50%, #c9a84c 100%)',
                backgroundSize: '200% auto',
                borderRadius: 3,
                border: 'none',
                boxShadow: '0 2px 16px rgba(201,168,76,0.25)',
                transition: 'box-shadow 0.25s, background-position 0.4s, transform 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(201,168,76,0.45)';
                e.currentTarget.style.backgroundPosition = 'right center';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 2px 16px rgba(201,168,76,0.25)';
                e.currentTarget.style.backgroundPosition = 'left center';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Enquire Now
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 transition-colors duration-300"
            style={{
              color: '#e8c97a',
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 4,
            }}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden transition-all duration-300 overflow-hidden"
        style={{ maxHeight: isOpen ? 420 : 0, opacity: isOpen ? 1 : 0 }}
      >
        <div
          className="mx-4 mt-3 overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, #0a1f2e 0%, #0d2b3e 100%)',
            border: '1px solid rgba(201,168,76,0.25)',
            borderRadius: 6,
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          }}
        >
          {/* Decorative top border */}
          <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
          <nav className="flex flex-col p-4 gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    padding: '11px 16px',
                    borderRadius: 3,
                    fontSize: 11,
                    fontWeight: isActive ? 600 : 400,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    color: isActive ? '#e8c97a' : 'rgba(208,221,232,0.8)',
                    background: isActive ? 'rgba(201,168,76,0.1)' : 'transparent',
                    borderLeft: isActive ? '2px solid #c9a84c' : '2px solid transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-3"
              style={{
                padding: '12px 16px',
                background: 'linear-gradient(135deg, #c9a84c, #e8c97a)',
                color: '#0a1f2e',
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: 3,
                textAlign: 'center',
                display: 'block',
              }}
            >
              Enquire Now
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}