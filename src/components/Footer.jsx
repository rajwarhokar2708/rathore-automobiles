import React from 'react';
import { Wrench, Instagram, MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function Footer() {
  return (
    <footer style={{
      background: '#0e0e0d',
      borderTop: '1px solid var(--line)',
      padding: '60px 24px 30px',
      color: 'var(--muted)'
    }}>
      <div className="wrap">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '48px'
        }}>
          <div>
            <a href="#" className="brand" style={{
              marginBottom: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.35rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--off-white)'
            }}>
              <Wrench size={22} color="var(--orange)" />
              RATHORE <span style={{ color: 'var(--orange)' }}>AUTOMOBILES</span>
            </a>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '16px' }}>
              Nagpur's full-service multi-brand car repair, engine diagnostics, precision denting &amp; painting, and 24/7 breakdown assistance garage.
            </p>
            <p style={{ color: 'var(--orange)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '16px' }}>
              24/7 Breakdown: {CONTACT_INFO.phoneDisplay}
            </p>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <a
                href={CONTACT_INFO.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(225, 48, 108, 0.1)',
                  border: '1px solid rgba(225, 48, 108, 0.3)',
                  color: '#f472b6',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  transition: 'var(--transition)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#e1306c';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(225, 48, 108, 0.1)';
                  e.currentTarget.style.color = '#f472b6';
                }}
              >
                <Instagram size={16} />
                <span>Instagram</span>
              </a>

              <a
                href={CONTACT_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid var(--line)',
                  color: 'var(--off-white)',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  transition: 'var(--transition)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'var(--orange)';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.borderColor = 'var(--orange)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                  e.currentTarget.style.color = 'var(--off-white)';
                  e.currentTarget.style.borderColor = 'var(--line)';
                }}
              >
                <MapPin size={16} />
                <span>Location</span>
              </a>
            </div>
          </div>

          <div>
            <h5 style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.05rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--off-white)',
              marginBottom: '18px'
            }}>
              Quick Links
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <li><a href="#services" style={{ transition: 'color 0.2s' }}>Our Services</a></li>
              <li><a href="#estimator" style={{ transition: 'color 0.2s' }}>Cost Calculator</a></li>
              <li><a href="#showcase" style={{ transition: 'color 0.2s' }}>Before &amp; After</a></li>
              <li><a href="#why" style={{ transition: 'color 0.2s' }}>Why Rathore</a></li>
              <li><a href="#faq" style={{ transition: 'color 0.2s' }}>FAQs</a></li>
              <li>
                <a
                  href={CONTACT_INFO.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#f472b6' }}
                >
                  Follow on Instagram &rarr;
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h5 style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.05rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--off-white)',
              marginBottom: '18px'
            }}>
              Our Services
            </h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <li><a href="#services">Periodic Maintenance</a></li>
              <li><a href="#services">Engine Diagnostics</a></li>
              <li><a href="#services">Brakes &amp; Suspension</a></li>
              <li><a href="#services">AC &amp; Climate System</a></li>
              <li><a href="#services">Denting &amp; Paint Booth</a></li>
            </ul>
          </div>

          <div>
            <h5 style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.05rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--off-white)',
              marginBottom: '18px'
            }}>
              Garage Timings
            </h5>
            <p style={{ fontSize: '0.88rem', marginBottom: '8px' }}>
              <strong>Monday – Saturday:</strong><br />
              09:00 AM – 08:00 PM
            </p>
            <p style={{ fontSize: '0.88rem', marginBottom: '16px' }}>
              <strong>Sunday:</strong><br />
              Roadside Assistance Only
            </p>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
              ⭐ 4.9 Rating based on 385+ Verified Google Reviews
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--line)',
          paddingTop: '28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.82rem',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>© {new Date().getFullYear()} <strong>Rathore Automobiles</strong>. All rights reserved. Nagpur, Maharashtra.</div>
          <div>Built with Vite + React. High performance &amp; transparency.</div>
        </div>
      </div>
    </footer>
  );
}
