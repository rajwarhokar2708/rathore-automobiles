import React from 'react';
import Reveal from './Reveal';

const REASONS = [
  {
    num: '01',
    title: 'No Surprise Invoices',
    text: 'You approve exact costs before we turn a single wrench. Any additional requirement during inspection is sent via video proof for your go-ahead.'
  },
  {
    num: '02',
    title: 'Experienced Certified Technicians',
    text: 'Our mechanics bring 12+ years of hands-on expertise across diesel engines, turbochargers, DSG/automatic gearboxes, and automotive electronics.'
  },
  {
    num: '03',
    title: '100% Genuine OEM / OES Spares',
    text: 'We source parts strictly from authorized distributors (Bosch, Denso, Valeo, Brembo, OEM) — backed by manufacturer warranty.'
  },
  {
    num: '04',
    title: 'Free Doorstep Pickup & Drop in Nagpur',
    text: 'Too busy to visit the garage? We will safely pick up your vehicle from your home or office across Nagpur and deliver it back post-service.'
  }
];

const HIGHLIGHTS = [
  { title: '6 Months', desc: 'Service & Workmanship Warranty' },
  { title: '24/7 Helpline', desc: 'On-Spot Roadside Breakdown Support' },
  { title: '100% Digital', desc: 'Job Cards & WhatsApp Estimates' },
  { title: 'Same-Day', desc: 'Return on Scheduled Servicing' }
];

export default function WhyUs() {
  return (
    <section className="section section-cream-alt" id="why">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="kicker">Why Rathore Automobiles</span>
          <h2>Straight answers, fair pricing, real accountability.</h2>
        </Reveal>

        <div className="why-grid">
          <ul style={{ listStyle: 'none' }}>
            {REASONS.map((r, i) => (
              <Reveal
                as="li"
                key={r.num}
                delay={i * 80}
                direction="left"
                style={{
                  display: 'flex',
                  gap: '20px',
                  padding: '24px 0',
                  borderTop: '1px solid var(--line-strong)',
                  borderBottom: i === REASONS.length - 1 ? '1px solid var(--line-strong)' : 'none'
                }}
              >
                <span style={{
                  fontFamily: "'Oswald', sans-serif",
                  color: 'var(--coral-deep)',
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  minWidth: '30px'
                }}>
                  {r.num}
                </span>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: '6px', color: 'var(--forest)' }}>
                    {r.title}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.93rem', lineHeight: 1.58 }}>
                    {r.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal direction="right" delay={120}>
            <div className="why-visual-card">
              {/* Animated concentric orbital rings */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '-68px',
                  right: '-68px',
                  width: '280px',
                  height: '280px',
                  border: '2px dashed rgba(243, 234, 219, 0.16)',
                  borderRadius: '50%',
                  animation: 'spinSlow 45s linear infinite',
                  pointerEvents: 'none'
                }}
              >
                <div style={{
                  position: 'absolute',
                  inset: '36px',
                  border: '2px dashed rgba(255, 127, 80, 0.38)',
                  borderRadius: '50%',
                  animation: 'spinSlow 30s linear infinite reverse'
                }} />
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '14px',
                position: 'relative',
                zIndex: 2
              }}>
                {HIGHLIGHTS.map(h => (
                  <div key={h.title} className="why-stat-tile">
                    <strong style={{
                      display: 'block',
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: '1.15rem',
                      color: 'var(--coral)',
                      letterSpacing: '0.03em'
                    }}>
                      {h.title}
                    </strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--muted-on-dark)', lineHeight: 1.4, display: 'block', marginTop: '4px' }}>
                      {h.desc}
                    </span>
                  </div>
                ))}
              </div>

              <p style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(1.35rem, 2.6vw, 1.75rem)',
                fontWeight: 600,
                lineHeight: 1.25,
                position: 'relative',
                zIndex: 2,
                marginTop: '34px',
                color: 'var(--cream)'
              }}>
                "We fix every vehicle as if it were <span style={{ color: 'var(--coral)' }}>our own family car</span>."
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
