import React from 'react';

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

export default function WhyUs() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Why Rathore Automobiles</span>
          <h2>Straight answers, fair pricing, real accountability.</h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '50px',
          alignItems: 'start'
        }}>
          <ul style={{ listStyle: 'none' }}>
            {REASONS.map((r, i) => (
              <li
                key={r.num}
                style={{
                  display: 'flex',
                  gap: '20px',
                  padding: '24px 0',
                  borderTop: '1px solid var(--line)',
                  borderBottom: i === REASONS.length - 1 ? '1px solid var(--line)' : 'none'
                }}
              >
                <span style={{
                  fontFamily: "'Oswald', sans-serif",
                  color: 'var(--orange)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  minWidth: '28px'
                }}>
                  {r.num}
                </span>
                <div>
                  <h4 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '6px' }}>
                    {r.title}
                  </h4>
                  <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                    {r.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div style={{
            background: 'var(--steel)',
            borderRadius: '4px',
            padding: '44px',
            minHeight: '420px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid var(--line)'
          }}>
            {/* Animated rotating gear */}
            <div style={{
              position: 'absolute',
              top: '-60px',
              right: '-60px',
              width: '280px',
              height: '280px',
              border: '2px dashed rgba(242, 240, 234, 0.12)',
              borderRadius: '50%',
              animation: 'spin 45s linear infinite'
            }}>
              <div style={{
                position: 'absolute',
                inset: '35px',
                border: '2px dashed rgba(232, 93, 37, 0.2)',
                borderRadius: '50%',
                animation: 'spin 30s linear infinite reverse'
              }} />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '16px',
              position: 'relative',
              zIndex: 2
            }}>
              <div style={{
                background: 'rgba(20, 20, 19, 0.6)',
                padding: '16px',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--line)'
              }}>
                <strong style={{ display: 'block', fontFamily: "'Oswald', sans-serif", fontSize: '1.1rem', color: 'var(--orange)' }}>
                  6 Months
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                  Service &amp; Workmanship Warranty
                </span>
              </div>

              <div style={{
                background: 'rgba(20, 20, 19, 0.6)',
                padding: '16px',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--line)'
              }}>
                <strong style={{ display: 'block', fontFamily: "'Oswald', sans-serif", fontSize: '1.1rem', color: 'var(--orange)' }}>
                  24/7 Helpline
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                  On-Spot Roadside Breakdown Support
                </span>
              </div>

              <div style={{
                background: 'rgba(20, 20, 19, 0.6)',
                padding: '16px',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--line)'
              }}>
                <strong style={{ display: 'block', fontFamily: "'Oswald', sans-serif", fontSize: '1.1rem', color: 'var(--orange)' }}>
                  100% Digital
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                  Job Cards &amp; WhatsApp Estimates
                </span>
              </div>

              <div style={{
                background: 'rgba(20, 20, 19, 0.6)',
                padding: '16px',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--line)'
              }}>
                <strong style={{ display: 'block', fontFamily: "'Oswald', sans-serif", fontSize: '1.1rem', color: 'var(--orange)' }}>
                  Same-Day
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                  Return on Scheduled Servicing
                </span>
              </div>
            </div>

            <p style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.7rem',
              fontWeight: 600,
              lineHeight: 1.25,
              position: 'relative',
              zIndex: 2,
              marginTop: '32px'
            }}>
              "We fix every vehicle as if it were <span style={{ color: 'var(--orange)' }}>our own family car</span>."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
