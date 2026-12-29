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
  // Duplicate once for seamless infinite CSS marquee loop
  const trackItems = [...BRANDS, ...BRANDS];

  return (
    <section className="ticker-section" aria-label="Supported Car Brands">
      <div style={{
        textAlign: 'center',
        color: 'var(--muted)',
        fontSize: '0.76rem',
        fontWeight: 700,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        marginBottom: '20px',
        padding: '0 16px'
      }}>
        Specialized Maintenance For All Leading Car Makers
      </div>

      <div className="ticker-viewport">
        <div className="ticker-track">
          {trackItems.map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="brand-pill"
              aria-hidden={idx >= BRANDS.length ? 'true' : undefined}
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
