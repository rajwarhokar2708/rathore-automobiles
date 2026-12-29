import React, { useState } from 'react';
import { Instagram, ArrowUpRight, Wrench } from 'lucide-react';
import { SHOWCASE_CATEGORIES, SHOWCASE_ITEMS } from '../data/showcaseData';
import { CONTACT_INFO } from '../data/contactInfo';
import Reveal from './Reveal';

function ShowcaseCard({ item, index }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className="showcase-card"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="showcase-img-wrap">
        {!imgFailed ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            color: 'var(--cream)',
            background: 'linear-gradient(135deg, var(--forest), var(--forest-deep))'
          }}>
            <Wrench size={32} color="var(--coral)" />
            <span style={{ fontSize: '0.8rem', opacity: 0.85, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Rathore Workshop Project
            </span>
          </div>
        )}

        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(29,49,39,0.72), transparent 52%)',
          pointerEvents: 'none'
        }} />

        <span style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          background: 'rgba(29, 49, 39, 0.9)',
          color: '#FECACA',
          border: '1px solid rgba(254, 202, 202, 0.35)',
          padding: '4px 10px',
          fontFamily: "'Oswald', sans-serif",
          fontSize: '0.73rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          borderRadius: '4px'
        }}>
          {item.beforeTag}
        </span>
        <span style={{
          position: 'absolute',
          bottom: '12px',
          right: '12px',
          background: 'rgba(255, 127, 80, 0.95)',
          color: 'var(--forest-deep)',
          fontWeight: 700,
          padding: '4px 10px',
          fontFamily: "'Oswald', sans-serif",
          fontSize: '0.73rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          borderRadius: '4px'
        }}>
          {item.afterTag}
        </span>
      </div>

      <div style={{ padding: '22px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: 'var(--forest)' }}>
          {item.title}
        </h3>
        <p style={{
          color: 'var(--muted)',
          fontSize: '0.88rem',
          lineHeight: 1.55
        }}>
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function Showcase() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems = activeFilter === 'all'
    ? SHOWCASE_ITEMS
    : SHOWCASE_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section className="section section-cream" id="showcase">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="kicker">Proven Craftsmanship</span>
          <h2>Before &amp; after workshop showcase.</h2>
          <p>
            Take a look at how we restore accident-damaged panels, aged paint finishes, and neglected engines back to showroom condition.
          </p>
        </Reveal>

        {/* Filter Tabs & Instagram CTA */}
        <Reveal style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '14px',
          marginBottom: '32px',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }} role="tablist" aria-label="Filter projects">
            {SHOWCASE_CATEGORIES.map(cat => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`filter-tab ${isActive ? 'active' : ''}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <a
            href={CONTACT_INFO.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{
              padding: '9px 16px',
              fontSize: '0.8rem',
              borderColor: 'var(--coral-deep)',
              color: 'var(--coral-deep)'
            }}
          >
            <Instagram size={16} />
            <span>Reels &amp; Stories</span>
            <ArrowUpRight size={14} />
          </a>
        </Reveal>

        {/* Gallery Grid */}
        <div className="showcase-grid" key={activeFilter}>
          {filteredItems.map((item, idx) => (
            <ShowcaseCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
