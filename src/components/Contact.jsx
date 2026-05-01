import { MapPin, Phone, Clock, Send, Building2, ExternalLink } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const contactInfo = [
  {
    icon: Building2,
    title: 'Agency Details',
    lines: ['Eastern Commodities Corporation', 'License No. 0036 / KAR', 'Recruiting Agency / Overseas Employment'],
  },
  {
    icon: MapPin,
    title: 'Office Address',
    lines: ['3 - D، Raja Manzil، Nursery Commercial Area، 29 Shahra-e-Faisal، Block -6 P.E.C.H.S., Karachi, 74500'],
    mapLink: 'https://maps.app.goo.gl/F6W746xvLCZzrJWN9',
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    lines: ['021-34530330', '021-34521357', '0321-5875553'],
    isPhone: true,
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Monday – Saturday', '9:00 AM – 6:00 PM (PKT)', 'Sunday: Closed'],
  },
];

const inputStyle = {
  width: '100%',
  padding: '11px 14px',
  fontSize: '0.88rem',
  color: '#0a1f2e',
  background: '#f7f4ef',
  border: '1px solid rgba(201,168,76,0.25)',
  borderRadius: 3,
  outline: 'none',
  fontFamily: "'Georgia', serif",
  transition: 'border-color 0.2s ease',
  boxSizing: 'border-box',
};

export default function Contact() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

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

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello Eastern Commodities Corporation,\n\nMy name is ${formData.name}.\nI am interested in: ${formData.subject}.\nContact number: ${formData.phone}.\nEmail: ${formData.email}.\n${formData.message ? `Message: ${formData.message}.\n` : ''}Please guide me further regarding overseas employment opportunities.`
    );
    window.location.href = `https://wa.me/923215875553?text=${msg}`;
  };

  const focusStyle = (e) => { e.target.style.borderColor = '#c9a84c'; e.target.style.background = '#fff'; };
  const blurStyle = (e) => { e.target.style.borderColor = 'rgba(201,168,76,0.25)'; e.target.style.background = '#f7f4ef'; };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        background: '#fff',
        padding: '96px 0',
        fontFamily: "'Georgia', 'Times New Roman', serif",
      }}
    >
      <style>{`
        .aos { transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .aos-left { transform: translateX(-24px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .aos-right { transform: translateX(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .aos-in, .aos-left.aos-in, .aos-right.aos-in { opacity: 1 !important; transform: none !important; }
        .info-card:hover { transform: translateY(-3px); box-shadow: 0 10px 32px rgba(10,31,46,0.09); }
        .info-card { transition: transform 0.22s ease, box-shadow 0.22s ease; }
      `}</style>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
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
            Get In Touch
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
            Contact{' '}
            <span style={{ color: '#c9a84c', fontStyle: 'italic', fontWeight: 400 }}>
              Eastern Commodities
            </span>{' '}
            Corporation
          </h2>
          <p style={{ color: '#5a6a76', fontSize: '1.02rem', lineHeight: 1.85, maxWidth: 560, margin: '0 auto' }}>
            Have a question about our services or ready to begin your overseas employment journey?
            Our consultants are available to guide you every step of the way.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 32,
            alignItems: 'start',
          }}
        >
          {/* Left — contact info cards */}
          <div className="aos-left" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {contactInfo.map((item) => (
              <div
                key={item.title}
                className="info-card"
                style={{
                  background: '#f7f4ef',
                  border: '1px solid rgba(201,168,76,0.18)',
                  borderLeft: '3px solid rgba(201,168,76,0.5)',
                  borderRadius: 4,
                  padding: '18px 20px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 4,
                    background: '#0a1f2e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <item.icon size={17} style={{ color: '#c9a84c' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h4
                    style={{
                      fontWeight: 700,
                      color: '#0a1f2e',
                      fontSize: '0.88rem',
                      marginBottom: 7,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      fontFamily: "'Courier New', monospace",
                    }}
                  >
                    {item.title}
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {item.lines.map((line, i) => (
                      item.isPhone ? (
                        <a
                          key={i}
                          href={`tel:${line.replace(/-/g, '')}`}
                          style={{
                            color: '#4a5c68',
                            fontSize: '0.87rem',
                            textDecoration: 'none',
                            transition: 'color 0.18s',
                          }}
                          onMouseEnter={e => e.currentTarget.style.color = '#c9a84c'}
                          onMouseLeave={e => e.currentTarget.style.color = '#4a5c68'}
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={i} style={{ color: '#4a5c68', fontSize: '0.87rem', margin: 0, lineHeight: 1.6 }}>
                          {line}
                        </p>
                      )
                    ))}
                  </div>
                  {item.mapLink && (
                    <a
                      href={item.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        marginTop: 10,
                        color: '#8a6820',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        fontFamily: "'Courier New', monospace",
                      }}
                    >
                      View on Map <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Quick call banner */}
            <div
              style={{
                borderRadius: 4,
                padding: '24px 22px',
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #0a1f2e 0%, #0d2b3e 100%)',
                border: '1px solid rgba(201,168,76,0.2)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: 2,
                  background: 'linear-gradient(90deg, transparent, #c9a84c 40%, #e8c97a 50%, #c9a84c 60%, transparent)',
                }}
              />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h4 style={{ fontWeight: 700, color: '#f5ead8', fontSize: '1rem', marginBottom: 6 }}>
                  Need Immediate Assistance?
                </h4>
                <p style={{ color: 'rgba(190,210,228,0.6)', fontSize: '0.84rem', marginBottom: 16, lineHeight: 1.7 }}>
                  Call us directly for urgent recruitment or visa enquiries.
                </p>
                <a
                  href="tel:02134530330"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 22px',
                    background: 'transparent',
                    color: '#e8c97a',
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    borderRadius: 3,
                    border: '1.5px solid rgba(201,168,76,0.5)',
                    textDecoration: 'none',
                    fontFamily: "'Georgia', serif",
                    transition: 'all 0.22s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(201,168,76,0.1)';
                    e.currentTarget.style.borderColor = '#c9a84c';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)';
                  }}
                >
                  <Phone size={13} /> 021-34530330
                </a>
              </div>
            </div>
          </div>

          {/* Right — contact form */}
          <div className="aos-right">
            <div
              style={{
                background: '#f7f4ef',
                border: '1px solid rgba(201,168,76,0.18)',
                borderRadius: 4,
                padding: '36px 32px',
              }}
            >
              {/* Form header */}
              <div style={{ marginBottom: 28 }}>
                <h3 style={{ fontWeight: 700, color: '#0a1f2e', fontSize: '1.2rem', marginBottom: 6 }}>
                  Send Us a Message
                </h3>
                <div style={{ width: 40, height: 1.5, background: 'rgba(201,168,76,0.5)', marginBottom: 10 }} />
                <p style={{ color: '#6b7c87', fontSize: '0.86rem', lineHeight: 1.75 }}>
                  Fill out the form below and our team will respond within 24 hours,
                  or reach us directly via WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#3d4f5c', marginBottom: 6, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Courier New', monospace" }}>
                      Full Name *
                    </label>
                    <input
                      type="text" name="name" value={formData.name}
                      onChange={handleChange} required placeholder="Your full name"
                      style={inputStyle}
                      onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#3d4f5c', marginBottom: 6, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Courier New', monospace" }}>
                      Email Address *
                    </label>
                    <input
                      type="email" name="email" value={formData.email}
                      onChange={handleChange} required placeholder="your@email.com"
                      style={inputStyle}
                      onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#3d4f5c', marginBottom: 6, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Courier New', monospace" }}>
                      Phone Number
                    </label>
                    <input
                      type="tel" name="phone" value={formData.phone}
                      onChange={handleChange} placeholder="+92 300 0000000"
                      style={inputStyle}
                      onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#3d4f5c', marginBottom: 6, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Courier New', monospace" }}>
                      Subject *
                    </label>
                    <select
                      name="subject" value={formData.subject}
                      onChange={handleChange} required
                      style={{ ...inputStyle, cursor: 'pointer' }}
                      onFocus={focusStyle} onBlur={blurStyle}
                    >
                      <option value="">Select a topic</option>
                      <option>Overseas Employment Inquiry</option>
                      <option>Visa Processing</option>
                      <option>Job Application</option>
                      <option>Employer / B2B Services</option>
                      <option>CV Submission</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#3d4f5c', marginBottom: 6, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Courier New', monospace" }}>
                    Message *
                  </label>
                  <textarea
                    name="message" value={formData.message}
                    onChange={handleChange} required rows={5}
                    placeholder="Tell us about your requirements..."
                    style={{ ...inputStyle, resize: 'none', lineHeight: 1.7 }}
                    onFocus={focusStyle} onBlur={blurStyle}
                  />
                </div>

                {/* WhatsApp submit */}
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    padding: '14px 0',
                    background: '#25D366',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    borderRadius: 3,
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: "'Georgia', serif",
                    transition: 'all 0.22s ease',
                    boxShadow: '0 4px 18px rgba(37,211,102,0.3)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = '#1ebe5d';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 28px rgba(37,211,102,0.4)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = '#25D366';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 18px rgba(37,211,102,0.3)';
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 32 32" fill="currentColor">
                    <path d="M16 .667C7.552.667.667 7.552.667 16c0 2.833.74 5.49 2.035 7.797L.667 31.333l7.74-2.01A15.267 15.267 0 0016 31.333C24.448 31.333 31.333 24.448 31.333 16S24.448.667 16 .667zm0 27.946a13.6 13.6 0 01-6.938-1.896l-.497-.294-5.152 1.338 1.375-4.998-.326-.517A13.6 13.6 0 012.388 16C2.388 8.515 8.515 2.388 16 2.388c7.485 0 13.612 6.127 13.612 13.612S23.485 28.613 16 28.613zm7.455-10.177c-.41-.205-2.422-1.194-2.797-1.33-.375-.136-.648-.205-.921.205s-1.057 1.33-1.296 1.603-.477.307-.887.102c-.41-.205-1.73-.637-3.295-2.034-1.218-1.087-2.04-2.428-2.28-2.838-.238-.41-.026-.632.179-.836.184-.184.41-.477.614-.716.205-.238.273-.41.41-.682.137-.273.068-.512-.034-.716-.102-.205-.921-2.22-1.262-3.039-.332-.8-.67-.69-.921-.703l-.784-.013c-.273 0-.716.102-1.091.512-.375.41-1.433 1.4-1.433 3.414s1.467 3.96 1.672 4.232c.205.273 2.888 4.41 6.997 6.186.978.422 1.74.673 2.335.862.981.311 1.875.267 2.58.162.787-.117 2.422-.99 2.763-1.945.34-.954.34-1.773.238-1.945-.102-.17-.375-.273-.784-.477z" />
                  </svg>
                  Send via WhatsApp
                  <Send size={14} />
                </button>

                <p style={{ textAlign: 'center', color: '#9aabb5', fontSize: '0.76rem', margin: 0, fontFamily: "'Courier New', monospace", letterSpacing: '0.04em' }}>
                  By submitting, you agree to be contacted by our team regarding your inquiry.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Map */}
        <div
          className="aos"
          style={{
            marginTop: 40,
            borderRadius: 4,
            overflow: 'hidden',
            border: '1px solid rgba(201,168,76,0.2)',
            height: 260,
            boxShadow: '0 4px 20px rgba(10,31,46,0.08)',
          }}
        >
          <iframe
            title="Eastern Commodities Corporation Location"
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3619.2!2d67.1112919!3d24.881459963416194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e0!3m2!1sen!2spk!4v1680000000000!5m2!1sen!2spk"
            width="100%"
            height="100%"
            style={{ border: 0, display: 'block' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}