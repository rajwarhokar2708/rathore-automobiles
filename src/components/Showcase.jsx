import React, { useState } from 'react';
import { SHOWCASE_CATEGORIES, SHOWCASE_ITEMS } from '../data/showcaseData';

export default function Showcase() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems = activeFilter === 'all'
    ? SHOWCASE_ITEMS
    : SHOWCASE_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section className="section" id="showcase">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Proven Craftsmanship</span>
          <h2>Before &amp; after workshop showcase.</h2>
          <p>
            Take a look at how we restore accident-damaged panels, aged paint finishes, and neglected engines back to showroom condition.
          </p>
        </div>

        {/* Filter Tabs */}
        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '32px',
          flexWrap: 'wrap'
        }}>
          {SHOWCASE_CATEGORIES.map(cat => {
            const isActive = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFilter(cat.id)}
                style={{
                  background: isActive ? 'var(--orange)' : 'var(--charcoal-light)',
                  border: `1px solid ${isActive ? 'var(--orange)' : 'var(--line)'}`,
                  color: isActive ? '#fff' : 'var(--muted)',
                  padding: '8px 18px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  borderRadius: 'var(--radius)',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {filteredItems.map(item => (
            <div
              key={item.id}
              style={{
                background: 'var(--charcoal-light)',
                border: '1px solid var(--line)',
                borderRadius: '4px',
                overflow: 'hidden',
                transition: 'var(--transition)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--orange)';
                e.currentTarget.style.boxShadow = '0 10px 24px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--line)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                position: 'relative',
                height: '220px',
                background: 'var(--steel)',
                overflow: 'hidden'
              }}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <span style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '12px',
                  background: 'rgba(20, 20, 19, 0.85)',
                  color: '#f87171',
                  border: '1px solid rgba(248, 113, 113, 0.4)',
                  padding: '4px 10px',
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  borderRadius: '2px'
                }}>
                  {item.beforeTag}
                </span>
                <span style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  background: 'rgba(20, 20, 19, 0.85)',
                  color: '#4ade80',
                  border: '1px solid rgba(74, 222, 128, 0.4)',
                  padding: '4px 10px',
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: '0.75rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  borderRadius: '2px'
                }}>
                  {item.afterTag}
                </span>
              </div>

              <div style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>
                  {item.title}
                </h4>
                <p style={{
                  color: 'var(--muted)',
                  fontSize: '0.86rem',
                  lineHeight: 1.5
                }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
