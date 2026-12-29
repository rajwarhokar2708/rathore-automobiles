import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { REVIEWS_DATA } from '../data/reviewsData';
import Reveal from './Reveal';

export default function Reviews() {
  return (
    <section className="section section-cream" id="reviews">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="kicker">Real Customer Feedback</span>
          <h2>Trusted by over 15,000 car owners.</h2>
          <p>
            Read what car owners in Nagpur say about our honest diagnostics, quick delivery times, and transparent pricing.
          </p>
        </Reveal>

        {/* Rating Summary Bar */}
        <Reveal>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            background: 'var(--forest)',
            color: 'var(--cream)',
            border: '1px solid var(--forest-deep)',
            padding: 'clamp(18px, 3vw, 24px) clamp(20px, 3.5vw, 30px)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '36px',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(2.2rem, 4vw, 2.75rem)',
                fontWeight: 700,
                color: 'var(--coral)',
                lineHeight: 1
              }}>
                4.9
              </div>
              <div>
                <div style={{ color: '#FBBF24', fontSize: '1.1rem', letterSpacing: '2px' }} aria-label="4.9 out of 5 stars">
                  ★★★★★
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--muted-on-dark)', marginTop: '3px' }}>
                  Based on <strong style={{ color: 'var(--cream)' }}>385+ Verified Google Reviews</strong>
                </div>
              </div>
            </div>

            <a
              href="#booking"
              className="btn-primary"
              style={{ padding: '11px 22px', fontSize: '0.82rem' }}
            >
              Experience The Difference <ArrowRight size={15} />
            </a>
          </div>
        </Reveal>

        {/* Reviews Grid */}
        <div className="reviews-grid">
          {REVIEWS_DATA.map((review, idx) => (
            <Reveal key={review.id} delay={idx * 90} style={{ height: '100%' }}>
              <article className="review-card">
                <div>
                  <div style={{ color: 'var(--star)', fontSize: '1rem', letterSpacing: '2px', marginBottom: '12px' }} aria-label={`${review.stars} out of 5 stars`}>
                    {'★'.repeat(review.stars)}
                  </div>
                  <p style={{
                    color: 'var(--ink)',
                    fontSize: '0.93rem',
                    lineHeight: 1.65,
                    marginBottom: '22px',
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
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'var(--forest)',
                    color: 'var(--coral)',
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1rem',
                    flexShrink: 0
                  }}>
                    {review.initials}
                  </div>
                  <div>
                    <div style={{
                      fontSize: '0.94rem',
                      fontWeight: 700,
                      color: 'var(--forest)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      {review.author}
                      <CheckCircle size={14} color="var(--whatsapp)" aria-label="Verified Customer" />
                    </div>
                    <small style={{ color: 'var(--muted)', fontSize: '0.79rem' }}>
                      {review.car}
                    </small>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
