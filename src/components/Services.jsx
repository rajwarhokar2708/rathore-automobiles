import React from 'react';
import { Wrench, Cpu, Disc, Wind, Sparkles, ClipboardCheck } from 'lucide-react';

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
    <section className="section" id="services">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Workshop Capabilities</span>
          <h2>Repair &amp; servicing, done right the first time.</h2>
          <p>
            From routine scheduled service to complex electrical troubleshooting, every job is logged, diagnosed, and performed with genuine parts.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1px',
          background: 'var(--line)',
          border: '1px solid var(--line)'
        }}>
          {SERVICES_LIST.map(service => {
            const Icon = service.icon;
            return (
              <div
                key={service.code}
                style={{
                  background: 'var(--charcoal)',
                  padding: '34px 28px',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'var(--transition)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#191918';
                  e.currentTarget.style.boxShadow = 'inset 0 0 0 1px var(--orange)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--charcoal)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '18px'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      background: 'rgba(232, 93, 37, 0.1)',
                      border: '1px solid rgba(232, 93, 37, 0.25)',
                      borderRadius: 'var(--radius)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--orange)'
                    }}>
                      <Icon size={20} />
                    </div>
                    <span style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: '0.8rem',
                      color: 'var(--muted)',
                      letterSpacing: '0.1em'
                    }}>
                      {service.code}
                    </span>
                  </div>

                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    marginBottom: '10px'
                  }}>
                    {service.title}
                  </h3>

                  <p style={{
                    color: 'var(--muted)',
                    fontSize: '0.92rem',
                    lineHeight: 1.5,
                    marginBottom: '20px'
                  }}>
                    {service.description}
                  </p>
                </div>

                <div style={{
                  borderTop: '1px solid var(--line)',
                  paddingTop: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <span style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--orange)',
                    fontWeight: 600
                  }}>
                    {service.tag}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.bookingKey)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--off-white)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--orange)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--off-white)'}
                  >
                    Book Service &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
