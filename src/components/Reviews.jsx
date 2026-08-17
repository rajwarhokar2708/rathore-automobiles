import React from 'react';
import { CheckCircle } from 'lucide-react';
import { REVIEWS_DATA } from '../data/reviewsData';

export default function Reviews() {
  return (
    <section className="section" id="reviews" style={{ background: '#171716' }}>
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Real Customer Feedback</span>
          <h2>Trusted by over 15,000 car owners.</h2>
          <p>
            Read what car owners in Nagpur say about our honest diagnostics, quick delivery times, and transparent pricing.
          </p>
        </div>

        {/* Rating Summary Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          background: 'var(--charcoal-light)',
          border: '1px solid var(--line)',
          padding: '20px 28px',
          borderRadius: 'var(--radius)',
          marginBottom: '40px',
          flexWrap: 'wrap',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '2.4rem',
              fontWeight: 700,
              color: '#fbbf24',
              lineHeight: 1
            }}>
              4.9
            </div>
            <div>
              <div style={{ color: '#fbbf24', fontSize: '1.1rem', letterSpacing: '2px' }}>
                ★★★★★
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: '2px' }}>
                Based on <strong>385+ Verified Google Reviews</strong>
              </div>
            </div>
          </div>

          <div>
            <a
              href="#booking"
              className="btn-secondary"
              style={{ padding: '10px 20px', fontSize: '0.82rem' }}
            >
              Experience The Difference &rarr;
            </a>
          </div>
        </div>

        {/* Reviews Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {REVIEWS_DATA.map(review => (
            <div
              key={review.id}
              style={{
                background: 'var(--charcoal-light)',
                border: '1px solid var(--line)',
                padding: '28px',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'var(--transition)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--line-strong)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--line)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div>
                <div style={{ color: '#fbbf24', fontSize: '0.95rem', marginBottom: '12px' }}>
                  {'★'.repeat(review.stars)}
                </div>
                <p style={{
                  color: 'var(--off-white)',
                  fontSize: '0.92rem',
                  lineHeight: 1.6,
                  marginBottom: '20px',
                  fontStyle: 'italic'
                }}>
                  "{review.text}"
                </p>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                borderTop: '1px solid var(--line)',
                paddingTop: '16px'
              }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'var(--steel)',
                  color: 'var(--orange)',
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem'
                }}>
                  {review.initials}
                </div>
                <div>
                  <h5 style={{
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    {review.author}
                    <CheckCircle size={14} color="#38bdf8" />
                  </h5>
                  <small style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                    {review.car}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
