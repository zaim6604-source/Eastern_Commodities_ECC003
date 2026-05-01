import { ArrowRight, ChevronDown, Users, Briefcase, Globe, Award } from 'lucide-react';
import { useRef } from 'react';

const stats = [
  { icon: Users, value: '10,000+', label: 'Candidates Placed' },
  { icon: Briefcase, value: '500+', label: 'Partner Companies' },
  { icon: Globe, value: '30+', label: 'Countries Served' },
  { icon: Award, value: '15+', label: 'Years Experience' },
];

export default function Hero() {
  const heroRef = useRef(null);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
    >

      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=90"
          alt="Professional team"
          className="w-full h-full object-cover object-center"
        />
        {/* Clean dark navy overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(120deg, rgba(10,31,46,0.97) 0%, rgba(10,31,46,0.93) 55%, rgba(13,43,62,0.80) 100%)',
          }}
        />
      </div>

      {/* Soft ambient glow top-left only */}
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-20">
        <div className="max-w-3xl">

          {/* License badge */}
          <div
            className="inline-flex items-center gap-2.5 mb-10"
            style={{
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid rgba(201,168,76,0.3)',
              borderRadius: 2,
              padding: '7px 16px',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse"
              style={{ background: '#c9a84c' }}
            />
            <span
              style={{
                color: 'rgba(232,201,122,0.85)',
                fontSize: 11,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                fontFamily: "'Courier New', monospace",
              }}
            >
              Licensed Overseas Employment Agency — 0036 / KAR
            </span>
          </div>

          {/* Heading */}
          <h1
            className="mb-6"
            style={{
              fontSize: 'clamp(2.8rem, 5.5vw, 4.2rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.015em',
              color: '#f5ead8',
            }}
          >
            Placing Pakistan's Talent
            <br />
            <span
              style={{
                color: '#c9a84c',
                fontStyle: 'italic',
                fontWeight: 400,
              }}
            >
              on the World Stage
            </span>
          </h1>

          {/* Thin gold divider */}
          <div
            className="mb-7"
            style={{
              width: 56,
              height: 1.5,
              background: 'rgba(201,168,76,0.5)',
              borderRadius: 1,
            }}
          />

          <p
            className="mb-10"
            style={{
              color: 'rgba(190,210,228,0.78)',
              fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)',
              lineHeight: 1.9,
              maxWidth: 560,
              letterSpacing: '0.005em',
            }}
          >
            Eastern Commodities Corporation is Pakistan's trusted overseas employment partner.
            We source skilled professionals across all trades and connect them with top employers
            in the Gulf, Europe, and East Asia — managing visas, documentation, and pre-departure
            support end to end.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">

            {/* Primary — dark navy with gold border */}
            <button
              onClick={scrollTo('jobs')}
              className="inline-flex items-center justify-center gap-2"
              style={{
                padding: '13px 30px',
                background: '#0a1f2e',
                color: '#e8c97a',
                fontWeight: 600,
                fontSize: 12,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                borderRadius: 3,
                border: '1.5px solid rgba(201,168,76,0.65)',
                cursor: 'pointer',
                fontFamily: "'Georgia', serif",
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = '#c9a84c';
                e.currentTarget.style.boxShadow = '0 6px 28px rgba(201,168,76,0.22)';
                e.currentTarget.style.background = '#0d2b3e';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(201,168,76,0.65)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.background = '#0a1f2e';
              }}
            >
              Browse Open Positions
              <ArrowRight size={15} />
            </button>

            {/* Secondary — ghost white */}
            <button
              onClick={scrollTo('about')}
              className="inline-flex items-center justify-center gap-2"
              style={{
                padding: '13px 30px',
                background: 'transparent',
                color: 'rgba(208,221,232,0.8)',
                fontWeight: 400,
                fontSize: 12,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                borderRadius: 3,
                border: '1px solid rgba(255,255,255,0.18)',
                cursor: 'pointer',
                fontFamily: "'Georgia', serif",
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
                e.currentTarget.style.color = 'rgba(208,221,232,0.8)';
              }}
            >
              About Our Agency
            </button>
          </div>
        </div>

        {/* Stats row — horizontal strip */}
        <div
          className="mt-24 flex flex-col sm:flex-row "
          style={{ borderTop: '1px solid rgba(201,168,76,0.15)', paddingTop: '2rem' }}
        >
          {stats.map(({ icon: Icon, value, label }, i) => (
            <div
              key={label}
              className="flex items-center gap-4 bg-white"
              style={{
                flex: 1,
                padding: '1rem 1.5rem',
                borderLeft: i === 0 ? 'none' : '1px solid rgba(201,168,76,0.12)',
              }}
            >
              <Icon size={20} style={{ color: 'rgba(201,168,76,0.55)', flexShrink: 0 }} />
              <div >
                <div
                  style={{
                    fontSize: '1.55rem',
                    fontWeight: 700,
                    color: '#e8c97a',
                    lineHeight: 1,
                    letterSpacing: '-0.01em',
                  }}
                  
                >
                  {value}
                </div>
                <div
                  style={{
                    color: '#000000',
                    fontSize: 10.5,
                    marginTop: 5,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    fontFamily: "'Courier New', monospace",
                  }}
                >
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5">
        <span
          style={{
            color: 'rgba(201,168,76,0.4)',
            fontSize: 9,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            fontFamily: "'Courier New', monospace",
          }}
        >
          Scroll
        </span>
        <ChevronDown size={16} style={{ color: 'rgba(201,168,76,0.4)' }} className="animate-bounce" />
      </div>
    </section>
  );
}