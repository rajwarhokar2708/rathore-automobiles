import React from 'react';

const STEPS = [
  {
    step: '01',
    title: 'Drop-Off or Doorstep Pickup',
    description: 'Drive in or request a valet pickup anywhere in Nagpur. We generate a digital intake checklist and record initial vehicle conditions.'
  },
  {
    step: '02',
    title: 'Digital Inspection & Estimate',
    description: 'Our technicians conduct diagnostic scans and share a transparent WhatsApp cost estimate with high-res photos/videos.'
  },
  {
    step: '03',
    title: 'Precision Repair with OEM Parts',
    description: 'Once approved, work begins with torque-spec accuracy, genuine replacement filters, and synthetic fluids.'
  },
  {
    step: '04',
    title: 'Road Test, Wash & Handover',
    description: 'A rigorous final road quality check followed by a complimentary exterior wash before keys and invoice are delivered.'
  }
];

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Transparent Workflow</span>
          <h2>From drop-off to drive-out in 4 clear steps.</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {STEPS.map((item, idx) => (
            <div
              key={item.step}
              style={{
                display: 'grid',
                gridTemplateColumns: '80px 1.2fr 1.8fr',
                gap: '24px',
                padding: '28px 0',
                borderTop: '1px solid var(--line)',
                borderBottom: idx === STEPS.length - 1 ? '1px solid var(--line)' : 'none',
                alignItems: 'center',
                transition: 'background 0.2s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.015)';
                const stepEl = e.currentTarget.querySelector('.process-num');
                if (stepEl) stepEl.style.color = 'var(--orange)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                const stepEl = e.currentTarget.querySelector('.process-num');
                if (stepEl) stepEl.style.color = 'var(--steel-hover)';
              }}
            >
              <div
                className="process-num"
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: '2.2rem',
                  fontWeight: 700,
                  color: 'var(--steel-hover)',
                  transition: 'color 0.2s ease'
                }}
              >
                {item.step}
              </div>
              <h4 style={{ fontWeight: 600, fontSize: '1.15rem' }}>
                {item.title}
              </h4>
              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
