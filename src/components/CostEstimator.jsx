import React, { useState } from 'react';
import { Clock, Check, ArrowRight } from 'lucide-react';
import { VEHICLE_SEGMENTS, SERVICE_PACKAGES, PRICING_MATRIX } from '../data/pricingData';
import Reveal from './Reveal';

export default function CostEstimator({ onApplyEstimate }) {
  const [selectedSegment, setSelectedSegment] = useState('hatchback');
  const [selectedService, setSelectedService] = useState('general');

  const estimateData = PRICING_MATRIX[selectedSegment]?.[selectedService] || {
    price: '₹2,499 - ₹3,499',
    time: '3 – 4 Hours',
    inclusions: []
  };

  const handleLockEstimate = () => {
    const pkg = SERVICE_PACKAGES.find(p => p.id === selectedService);
    if (onApplyEstimate && pkg) {
      onApplyEstimate(pkg.bookingKey);
    }
  };

  const activeSegLabel = VEHICLE_SEGMENTS.find(s => s.id === selectedSegment)?.name;
  const activePkgLabel = SERVICE_PACKAGES.find(p => p.id === selectedService)?.name;

  return (
    <section className="section section-cream-alt" id="estimator">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="kicker">Transparent Pricing</span>
          <h2>Calculate your estimated service cost.</h2>
          <p>
            Select your vehicle category and the service required to get an instant cost and time estimate before booking.
          </p>
        </Reveal>

        <Reveal direction="scale">
          <div className="estimator-shell">
            {/* Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div>
                <div style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: '0.96rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                  color: 'var(--forest)',
                  fontWeight: 700
                }}>
                  1. Select Vehicle Segment
                </div>

                <div className="segment-grid" role="group" aria-label="Vehicle Segment">
                  {VEHICLE_SEGMENTS.map(seg => {
                    const isActive = selectedSegment === seg.id;
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setSelectedSegment(seg.id)}
                        className={`segment-btn ${isActive ? 'active' : ''}`}
                      >
                        <strong style={{ display: 'block', fontSize: '0.92rem' }}>{seg.name}</strong>
                        <small style={{ display: 'block', fontSize: '0.73rem', marginTop: '3px', lineHeight: 1.3 }}>
                          {seg.subtitle}
                        </small>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: '0.96rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                  color: 'var(--forest)',
                  fontWeight: 700
                }}>
                  2. Select Desired Service Package
                </div>

                <div className="pkg-grid" role="radiogroup" aria-label="Service Package">
                  {SERVICE_PACKAGES.map(pkg => {
                    const isActive = selectedService === pkg.id;
                    return (
                      <label
                        key={pkg.id}
                        className={`pkg-option ${isActive ? 'active' : ''}`}
                      >
                        <input
                          type="radio"
                          name="estimatorService"
                          value={pkg.id}
                          checked={isActive}
                          onChange={() => setSelectedService(pkg.id)}
                          style={{ accentColor: 'var(--coral-deep)', width: '16px', height: '16px', flexShrink: 0 }}
                        />
                        <span style={{ fontSize: '0.9rem' }}>{pkg.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Dynamic Output Card */}
            <div className="estimate-card" aria-live="polite">
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginBottom: '12px'
                }}>
                  <span style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--muted-on-dark)',
                    fontWeight: 600
                  }}>
                    Estimated Cost Range
                  </span>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    background: 'rgba(255, 127, 80, 0.18)',
                    color: 'var(--coral)',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-pill)',
                    border: '1px solid rgba(255, 127, 80, 0.35)'
                  }}>
                    {activeSegLabel}
                  </span>
                </div>

                <div
                  key={`${selectedSegment}-${selectedService}`}
                  className="price-pop"
                >
                  <div style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: 'clamp(2.1rem, 4vw, 2.85rem)',
                    fontWeight: 700,
                    color: 'var(--coral)',
                    lineHeight: 1.05,
                    marginBottom: '8px'
                  }}>
                    {estimateData.price}
                  </div>

                  <div style={{
                    fontSize: '0.84rem',
                    color: 'var(--cream)',
                    opacity: 0.9,
                    marginBottom: '6px'
                  }}>
                    {activePkgLabel}
                  </div>

                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    fontSize: '0.85rem',
                    color: 'var(--muted-on-dark)',
                    marginBottom: '22px'
                  }}>
                    <Clock size={15} color="var(--coral)" />
                    <span>Estimated Duration: <strong style={{ color: 'var(--cream)' }}>{estimateData.time}</strong></span>
                  </div>

                  <div style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--muted-on-dark)',
                    marginBottom: '10px',
                    fontWeight: 600
                  }}>
                    What's Included:
                  </div>

                  <ul style={{
                    listStyle: 'none',
                    marginBottom: '26px',
                    borderTop: '1px solid var(--line-on-dark)',
                    paddingTop: '14px'
                  }}>
                    {estimateData.inclusions.map((inc, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          fontSize: '0.88rem',
                          color: 'var(--cream)',
                          marginBottom: '10px',
                          lineHeight: 1.45
                        }}
                      >
                        <Check size={16} color="var(--coral)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%' }}
                onClick={handleLockEstimate}
              >
                Lock In This Estimate &amp; Book <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
