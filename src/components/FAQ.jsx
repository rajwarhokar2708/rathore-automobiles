import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../data/faqData';

export default function FAQ() {
  const [openId, setOpenId] = useState(1);

  const toggleAccordion = (id) => {
    setOpenId(prev => prev === id ? null : id);
  };

  return (
    <section className="section" id="faq">
      <div className="wrap">
        <div className="section-head center">
          <span className="kicker">Frequently Asked Questions</span>
          <h2>Got questions? We have answers.</h2>
          <p>
            Everything you need to know about our repair processes, parts warranty, and doorstep services in Nagpur.
          </p>
        </div>

        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          {FAQ_DATA.map(item => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  border: `1px solid ${isOpen ? 'var(--orange)' : 'var(--line)'}`,
                  background: 'var(--charcoal-light)',
                  marginBottom: '12px',
                  borderRadius: 'var(--radius)',
                  overflow: 'hidden',
                  transition: 'border-color 0.2s ease'
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    padding: '22px 24px',
                    color: 'var(--off-white)',
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '1.15rem',
                    letterSpacing: '0.02em',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={20}
                    color="var(--orange)"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      flexShrink: 0
                    }}
                  />
                </button>

                <div style={{
                  maxHeight: isOpen ? '300px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.35s cubic-bezier(0, 1, 0, 1)',
                  padding: isOpen ? '0 24px 22px' : '0 24px'
                }}>
                  <p style={{ color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
