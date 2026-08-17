import React, { useState } from 'react';
import { Clock, Check } from 'lucide-react';
import { VEHICLE_SEGMENTS, SERVICE_PACKAGES, PRICING_MATRIX } from '../data/pricingData';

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

  return (
    <section className="section" id="estimator" style={{ background: '#171716' }}>
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Transparent Pricing</span>
          <h2>Calculate your estimated service cost.</h2>
          <p>
            Select your vehicle category and the service required to get an instant cost and time estimate before booking.
          </p>
        </div>

        <div style={{
          background: 'var(--charcoal-light)',
          border: '1px solid var(--line)',
          borderRadius: '4px',
          padding: 'clamp(24px, 4vw, 40px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px'
        }}>
          {/* Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div>
              <label style={{
                display: 'block',
                fontFamily: "'Oswald', sans-serif",
                fontSize: '0.95rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '10px',
                color: 'var(--off-white)'
              }}>
                1. Select Vehicle Segment
              </label>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '10px'
              }}>
                {VEHICLE_SEGMENTS.map(seg => {
                  const isActive = selectedSegment === seg.id;
                  return (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setSelectedSegment(seg.id)}
                      style={{
                        background: isActive ? 'rgba(232, 93, 37, 0.15)' : 'var(--steel)',
                        border: `1px solid ${isActive ? 'var(--orange)' : 'var(--line)'}`,
                        boxShadow: isActive ? '0 0 12px rgba(232, 93, 37, 0.2)' : 'none',
                        color: 'var(--off-white)',
                        padding: '12px 14px',
                        borderRadius: 'var(--radius)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'var(--transition)'
                      }}
                    >
                      <strong style={{ display: 'block', fontSize: '0.92rem' }}>{seg.name}</strong>
                      <small style={{ display: 'block', fontSize: '0.72rem', color: 'var(--muted)', marginTop: '2px' }}>
                        {seg.subtitle}
                      </small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontFamily: "'Oswald', sans-serif",
                fontSize: '0.95rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '10px',
                color: 'var(--off-white)'
              }}>
                2. Select Desired Service Package
              </label>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '10px'
              }}>
                {SERVICE_PACKAGES.map(pkg => {
                  const isActive = selectedService === pkg.id;
                  return (
                    <label
                      key={pkg.id}
                      onClick={() => setSelectedService(pkg.id)}
                      style={{
                        background: isActive ? 'rgba(232, 93, 37, 0.15)' : 'var(--steel)',
                        border: `1px solid ${isActive ? 'var(--orange)' : 'var(--line)'}`,
                        borderRadius: 'var(--radius)',
                        padding: '12px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        transition: 'var(--transition)'
                      }}
                    >
                      <input
                        type="radio"
                        name="reactEstimatorService"
                        value={pkg.id}
                        checked={isActive}
                        onChange={() => setSelectedService(pkg.id)}
                        style={{ accentColor: 'var(--orange)' }}
                      />
                      <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                        {pkg.name}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dynamic Output Card */}
          <div style={{
            background: 'var(--steel)',
            border: '1px solid var(--line-strong)',
            borderRadius: 'var(--radius)',
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: 'var(--orange)'
            }} />

            <div>
              <div style={{
                fontSize: '0.8rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                marginBottom: '6px'
              }}>
                Estimated Cost Range
              </div>

              <div style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '2.8rem',
                fontWeight: 700,
                color: 'var(--orange)',
                lineHeight: 1,
                marginBottom: '6px'
              }}>
                {estimateData.price}
              </div>

              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.85rem',
                color: 'var(--muted)',
                marginBottom: '24px'
              }}>
                <Clock size={16} />
                <span>Estimated Duration: <strong>{estimateData.time}</strong></span>
              </div>

              <div style={{
                fontSize: '0.8rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                marginTop: '16px',
                marginBottom: '10px'
              }}>
                What's Included:
              </div>

              <ul style={{
                listStyle: 'none',
                marginBottom: '28px',
                borderTop: '1px solid var(--line)',
                paddingTop: '16px'
              }}>
                {estimateData.inclusions.map((inc, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.88rem',
                      color: 'var(--off-white)',
                      marginBottom: '10px'
                    }}
                  >
                    <Check size={16} color="var(--success)" style={{ flexShrink: 0 }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={handleLockEstimate}
            >
              Lock In This Estimate &amp; Book &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
