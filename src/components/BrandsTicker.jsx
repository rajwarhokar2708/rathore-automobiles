import React from 'react';

const BRANDS = [
  'MARUTI SUZUKI',
  'HYUNDAI',
  'TATA MOTORS',
  'MAHINDRA',
  'TOYOTA',
  'HONDA',
  'KIA',
  'VOLKSWAGEN',
  'SKODA',
  'MG MOTOR',
  'BMW',
  'MERCEDES-BENZ',
  'AUDI'
];

export default function BrandsTicker() {
  return (
    <section style={{
      padding: '40px 0',
      background: 'var(--charcoal-light)',
      borderBottom: '1px solid var(--line)',
      overflow: 'hidden'
    }}>
      <div style={{
        textAlign: 'center',
        color: 'var(--muted)',
        fontSize: '0.78rem',
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        marginBottom: '24px'
      }}>
        Specialized Maintenance For All Leading Car Makers
      </div>

      <div style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
      }}>
        <div style={{
          display: 'flex',
          gap: '24px',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          padding: '0 20px'
        }}>
          {BRANDS.map((brand, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--line)',
                padding: '8px 18px',
                borderRadius: 'var(--radius)',
                fontFamily: "'Oswald', sans-serif",
                fontSize: '0.95rem',
                letterSpacing: '0.08em',
                color: 'var(--muted)',
                transition: 'var(--transition)',
                cursor: 'default'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--off-white)';
                e.currentTarget.style.borderColor = 'var(--orange)';
                e.currentTarget.style.background = 'rgba(232, 93, 37, 0.08)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--muted)';
                e.currentTarget.style.borderColor = 'var(--line)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
