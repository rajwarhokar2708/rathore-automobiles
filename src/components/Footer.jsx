import React from 'react';
import { Wrench } from 'lucide-react';

const GOOGLE_MAPS_LINK = "https://www.google.com/maps/place/Rathore+Automobiles/@21.1351351,79.0670756,14z/data=!4m6!3m5!1s0x3bd4c086282c44eb:0xf0232309968c0d68!8m2!3d21.1319864!4d79.0678325!16s%2Fg%2F1hm3lgsnn";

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
            <p style={{ color: 'var(--orange)', fontWeight: 600, fontSize: '0.85rem' }}>
              24/7 Breakdown: +91 98765 43210
            </p>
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
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--orange)' }}
                >
                  Google Maps Location &rarr;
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
