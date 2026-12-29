import React from 'react';
import { ShieldCheck, Truck, Video, Calendar, Calculator, MessageSquare, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';
import { useCountUp } from '../hooks/useCountUp';

export default function Hero() {
  const years = useCountUp(12, 850);
  const cars = useCountUp(15000, 1050);
  const genuine = useCountUp(100, 900);
  const rating = useCountUp(4.9, 950, true, 1);

  return (
    <section className="hero-section">
      {/* Decorative animated layers */}
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-orb-1" aria-hidden="true">
        <div className="hero-orb-2" />
      </div>
      <div className="hero-glow-dot" aria-hidden="true" />

      <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <span className="hero-eyebrow">
          <Sparkles size={14} color="var(--coral)" />
          Certified Multi-Brand Car Repair &amp; Servicing in Nagpur
        </span>

        <h1 className="hero-title">
          Your car deserves <em>honest</em> hands under the hood.
        </h1>

        <p className="hero-lead">
          Rathore Automobiles is Nagpur's premier full-service car garage — computer diagnostics, genuine OEM parts, fair itemized pricing, and guaranteed same-day servicing.
        </p>

        <div className="hero-perks">
          <div className="hero-perk">
            <ShieldCheck size={18} color="var(--coral)" />
            <span>6-Month Service Warranty</span>
          </div>
          <div className="hero-perk">
            <Truck size={18} color="var(--coral)" />
            <span>Free Doorstep Pickup &amp; Drop (Nagpur)</span>
          </div>
          <div className="hero-perk">
            <Video size={18} color="var(--coral)" />
            <span>Live WhatsApp Video Updates</span>
          </div>
        </div>

        <div className="hero-cta-row">
          <a href="#booking" className="btn-primary">
            <Calendar size={18} />
            Book a Service
          </a>
          <a href="#estimator" className="btn-secondary-on-dark">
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

        <div className="hero-stats-grid">
          <div>
            <div className="hero-stat-value">{years}+</div>
            <div className="hero-stat-label">Yrs Experience</div>
          </div>

          <div>
            <div className="hero-stat-value">{cars.toLocaleString('en-IN')}+</div>
            <div className="hero-stat-label">Cars Serviced</div>
          </div>

          <div>
            <div className="hero-stat-value">{genuine}%</div>
            <div className="hero-stat-label">Genuine OEM Parts</div>
          </div>

          <div>
            <div className="hero-stat-value">{rating.toFixed(1)} ★</div>
            <div className="hero-stat-label">Google Rating (385+)</div>
          </div>
        </div>
      </div>
    </section>
  );
}
