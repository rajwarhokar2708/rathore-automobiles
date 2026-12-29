import React from 'react';
import Reveal from './Reveal';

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
    <section className="section section-forest" id="process">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="kicker">Transparent Workflow</span>
          <h2>From drop-off to drive-out in 4 clear steps.</h2>
        </Reveal>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 90}>
              <div className="process-row">
                <div className="process-num">{item.step}</div>
                <h3 style={{ fontWeight: 700, fontSize: '1.22rem', color: 'var(--cream)' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--muted-on-dark)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
