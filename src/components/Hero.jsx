import React from 'react';
import { ShieldCheck, Truck, Video, Calendar, Calculator, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function Hero() {
  return (
    <section className="hero" style={{
      position: 'relative',
      padding: '110px 24px 85px',
      overflow: 'hidden',
      borderBottom: '1px solid var(--line)'
    }}>
      {/* Background pattern layer */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(circle at 80% 20%, rgba(232, 93, 37, 0.12), transparent 45%),
          repeating-linear-gradient(135deg, rgba(232,93,37,0.03) 0px, rgba(232,93,37,0.03) 2px, transparent 2px, transparent 40px)
        `,
        pointerEvents: 'none'
      }} />

      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <span className="eyebrow" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          color: 'var(--orange)',
          fontWeight: 600,
          fontSize: '0.82rem',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          marginBottom: '22px',
          background: 'rgba(232, 93, 37, 0.08)',
          padding: '6px 14px',
          borderRadius: 'var(--radius)',
          border: '1px solid rgba(232, 93, 37, 0.2)'
        }}>
          Certified Multi-Brand Car Repair &amp; Servicing in Nagpur
        </span>

        <h1 style={{
          fontSize: 'clamp(2.6rem, 5.8vw, 4.8rem)',
          lineHeight: 1.02,
          fontWeight: 700,
          maxWidth: '880px'
        }}>
          Your car deserves <em style={{ fontStyle: 'normal', color: 'var(--orange)' }}>honest</em> hands under the hood.
        </h1>

        <p className="lead" style={{
          marginTop: '24px',
          maxWidth: '620px',
          color: 'var(--muted)',
          fontSize: '1.1rem',
          lineHeight: 1.6
        }}>
          Rathore Automobiles is Nagpur's premier full-service car garage — computer diagnostics, genuine OEM parts, fair itemized pricing, and guaranteed same-day servicing.
        </p>

        <div style={{
          display: 'flex',
          gap: '20px',
          marginTop: '24px',
          flexWrap: 'wrap',
          fontSize: '0.88rem',
          color: 'var(--off-white)'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={18} color="var(--orange)" />
            <span>6-Month Service Warranty</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Truck size={18} color="var(--orange)" />
            <span>Free Doorstep Pickup &amp; Drop (Nagpur)</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Video size={18} color="var(--orange)" />
            <span>Live WhatsApp Video Updates</span>
          </div>
        </div>

        <div style={{
          display: 'flex',
          gap: '16px',
          marginTop: '36px',
          flexWrap: 'wrap'
        }}>
          <a href="#booking" className="btn-primary">
            <Calendar size={18} />
            Book a Service
          </a>
          <a href="#estimator" className="btn-secondary">
            <Calculator size={18} />
            Calculate Price
          </a>
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hi%20Rathore%20Automobiles,%20I%20need%20assistance%20for%20my%20car`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-wa"
          >
            <MessageSquare size={18} />
            WhatsApp Us
          </a>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '24px',
          marginTop: '56px',
          borderTop: '1px solid var(--line)',
          paddingTop: '32px',
          maxWidth: '960px'
        }}>
          <div>
            <div style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '2.3rem',
              fontWeight: 700,
              color: 'var(--orange)',
              lineHeight: 1
            }}>
              12+
            </div>
            <div style={{
              color: 'var(--muted)',
              fontSize: '0.82rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginTop: '6px'
            }}>
              Yrs Experience
            </div>
          </div>

          <div>
            <div style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '2.3rem',
              fontWeight: 700,
              color: 'var(--orange)',
              lineHeight: 1
            }}>
              15,000+
            </div>
            <div style={{
              color: 'var(--muted)',
              fontSize: '0.82rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginTop: '6px'
            }}>
              Cars Serviced
            </div>
          </div>

          <div>
            <div style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '2.3rem',
              fontWeight: 700,
              color: 'var(--orange)',
              lineHeight: 1
            }}>
              100%
            </div>
            <div style={{
              color: 'var(--muted)',
              fontSize: '0.82rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginTop: '6px'
            }}>
              Genuine OEM Parts
            </div>
          </div>

          <div>
            <div style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '2.3rem',
              fontWeight: 700,
              color: 'var(--orange)',
              lineHeight: 1
            }}>
              4.9 ★
            </div>
            <div style={{
              color: 'var(--muted)',
              fontSize: '0.82rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginTop: '6px'
            }}>
              Google Rating (385+)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
