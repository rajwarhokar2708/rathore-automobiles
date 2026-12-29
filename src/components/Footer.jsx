import React from 'react';
import { Wrench, Instagram, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a href="#" className="brand-logo" style={{ marginBottom: '16px' }}>
              <span className="brand-icon-wrap">
                <Wrench size={18} />
              </span>
              <span>
                RATHORE <span style={{ color: 'var(--coral)' }}>AUTOMOBILES</span>
              </span>
            </a>
            <p style={{ fontSize: '0.89rem', lineHeight: 1.62, marginBottom: '14px', maxWidth: '320px' }}>
              Nagpur's full-service multi-brand car repair, engine diagnostics, precision denting &amp; painting, and 24/7 breakdown assistance garage.
            </p>
            <p style={{ color: 'var(--coral)', fontWeight: 600, fontSize: '0.86rem', marginBottom: '18px' }}>
              24/7 Breakdown:{' '}
              <a href={`tel:${CONTACT_INFO.phoneTel}`} style={{ color: 'var(--coral)' }}>
                {CONTACT_INFO.phoneDisplay}
              </a>
            </p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href={CONTACT_INFO.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="btn-secondary-on-dark"
                style={{ padding: '8px 14px', fontSize: '0.8rem' }}
              >
                <Instagram size={15} color="var(--coral)" />
                <span>Instagram</span>
              </a>

              <a
                href={CONTACT_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="btn-secondary-on-dark"
                style={{ padding: '8px 14px', fontSize: '0.8rem' }}
              >
                <MapPin size={15} color="var(--coral)" />
                <span>Location</span>
              </a>
            </div>
          </div>

          <div>
            <h4 style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.05rem',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'var(--cream)',
              marginBottom: '16px'
            }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.89rem' }}>
              <li><a href="#services" className="footer-link">Our Services</a></li>
              <li><a href="#estimator" className="footer-link">Cost Calculator</a></li>
              <li><a href="#showcase" className="footer-link">Before &amp; After</a></li>
              <li><a href="#why" className="footer-link">Why Rathore</a></li>
              <li><a href="#faq" className="footer-link">FAQs</a></li>
              <li>
                <a
                  href={CONTACT_INFO.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  style={{ color: 'var(--coral)' }}
                >
                  Follow on Instagram &rarr;
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.05rem',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'var(--cream)',
              marginBottom: '16px'
            }}>
              Our Services
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.89rem' }}>
              <li><a href="#services" className="footer-link">Periodic Maintenance</a></li>
              <li><a href="#services" className="footer-link">Engine Diagnostics</a></li>
              <li><a href="#services" className="footer-link">Brakes &amp; Suspension</a></li>
              <li><a href="#services" className="footer-link">AC &amp; Climate System</a></li>
              <li><a href="#services" className="footer-link">Denting &amp; Paint Booth</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.05rem',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'var(--cream)',
              marginBottom: '16px'
            }}>
              Garage Timings
            </h4>
            <p style={{ fontSize: '0.89rem', marginBottom: '10px', lineHeight: 1.55 }}>
              <strong style={{ color: 'var(--cream)' }}>Monday – Saturday:</strong><br />
              09:00 AM – 08:00 PM
            </p>
            <p style={{ fontSize: '0.89rem', marginBottom: '16px', lineHeight: 1.55 }}>
              <strong style={{ color: 'var(--cream)' }}>Sunday:</strong><br />
              Roadside Assistance Only
            </p>
            <div style={{
              fontSize: '0.8rem',
              color: 'var(--cream)',
              background: 'rgba(243, 234, 219, 0.08)',
              border: '1px solid var(--line-on-dark)',
              padding: '8px 12px',
              borderRadius: 'var(--radius)',
              display: 'inline-block'
            }}>
              ★ 4.9 Rating • 385+ Google Reviews
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--line-on-dark)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.82rem',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          <div>© {new Date().getFullYear()} <strong style={{ color: 'var(--cream)' }}>Rathore Automobiles</strong>. All rights reserved. Nagpur, Maharashtra.</div>
          <div>Trusted Multi-Brand Car Care &amp; Diagnostics.</div>
        </div>
      </div>
    </footer>
  );
}
