import React from 'react';
import { Wrench, Cpu, Disc, Wind, Sparkles, ClipboardCheck, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const SERVICES_LIST = [
  {
    code: 'RA-01',
    title: 'General Periodic Service',
    description: 'Engine oil flush & replacement, OEM oil & air filter swap, coolant top-up, 40-point full chassis & underbody inspection.',
    tag: 'Scheduled',
    bookingKey: 'General Servicing',
    icon: Wrench
  },
  {
    code: 'RA-02',
    title: 'Computer Diagnostics',
    description: 'OBD-II scanner fault code reading, ECU mapping check, misfire detection, live sensor telemetry, and zero-guesswork repairs.',
    tag: 'Diagnostic',
    bookingKey: 'Engine Diagnostics',
    icon: Cpu
  },
  {
    code: 'RA-03',
    title: 'Brakes & Suspension',
    description: 'Brake pad/disc replacement, caliper servicing, fluid bleeding, shock absorber replacement, and wheel alignment calibration.',
    tag: 'Safety Critical',
    bookingKey: 'Brake & Suspension',
    icon: Disc
  },
  {
    code: 'RA-04',
    title: 'AC & Climate Control',
    description: 'Refrigerant gas refill (R134a/R1234yf), condenser cleaning, cooling coil leak detection, and cabin anti-bacterial fogging.',
    tag: 'Climate',
    bookingKey: 'AC & Electrical',
    icon: Wind
  },
  {
    code: 'RA-05',
    title: 'Denting & Painting',
    description: 'Dust-free heated paint booth finish, computerized color matching, panel repair, scratch removal, and 3-year paint warranty.',
    tag: 'Bodywork',
    bookingKey: 'Denting & Painting',
    icon: Sparkles
  },
  {
    code: 'RA-06',
    title: 'Pre-Purchase Evaluation',
    description: 'Buying a used car in Nagpur? Comprehensive 120-point mechanical, structural, electrical, and accidental history assessment.',
    tag: 'Advisory',
    bookingKey: 'Pre-Purchase Inspection',
    icon: ClipboardCheck
  }
];

export default function Services({ onSelectService }) {
  return (
    <section className="section section-cream" id="services">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="kicker">Workshop Capabilities</span>
          <h2>Repair &amp; servicing, done right the first time.</h2>
          <p>
            From routine scheduled service to complex electrical troubleshooting, every job is logged, diagnosed, and performed with genuine parts.
          </p>
        </Reveal>

        <div className="services-grid">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.code} delay={idx * 70} style={{ height: '100%' }}>
                <article className="service-card">
                  <div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '20px'
                    }}>
                      <div className="service-icon-box">
                        <Icon size={22} />
                      </div>
                      <span style={{
                        fontFamily: "'Oswald', sans-serif",
                        fontSize: '0.82rem',
                        color: 'var(--muted)',
                        letterSpacing: '0.1em',
                        background: 'var(--cream)',
                        border: '1px solid var(--line)',
                        padding: '3px 9px',
                        borderRadius: 'var(--radius-pill)'
                      }}>
                        {service.code}
                      </span>
                    </div>

                    <h3 style={{
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      marginBottom: '10px',
                      color: 'var(--forest)'
                    }}>
                      {service.title}
                    </h3>

                    <p style={{
                      color: 'var(--muted)',
                      fontSize: '0.92rem',
                      lineHeight: 1.58,
                      marginBottom: '22px'
                    }}>
                      {service.description}
                    </p>
                  </div>

                  <div style={{
                    borderTop: '1px solid var(--line)',
                    paddingTop: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    flexWrap: 'wrap'
                  }}>
                    <span style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--coral-deep)',
                      fontWeight: 700,
                      background: 'var(--coral-soft)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-pill)'
                    }}>
                      {service.tag}
                    </span>

                    <button
                      type="button"
                      className="service-book-btn"
                      onClick={() => onSelectService(service.bookingKey)}
                    >
                      Book Service <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
