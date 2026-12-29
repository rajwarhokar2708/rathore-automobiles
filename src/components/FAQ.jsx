import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../data/faqData';
import Reveal from './Reveal';

export default function FAQ() {
  const [openId, setOpenId] = useState(1);

  const toggleAccordion = (id) => {
    setOpenId(prev => prev === id ? null : id);
  };

  return (
    <section className="section section-cream-alt" id="faq">
      <div className="wrap">
        <Reveal className="section-head center">
          <span className="kicker">Frequently Asked Questions</span>
          <h2>Got questions? We have answers.</h2>
          <p>
            Everything you need to know about our repair processes, parts warranty, and doorstep services in Nagpur.
          </p>
        </Reveal>

        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <Reveal key={item.id} delay={idx * 60}>
                <div className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => toggleAccordion(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span>{item.question}</span>
                    <span style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isOpen ? 'var(--coral)' : 'var(--cream)',
                      color: isOpen ? 'var(--forest-deep)' : 'var(--forest)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'var(--transition)'
                    }}>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s var(--ease-out)'
                        }}
                      />
                    </span>
                  </button>

                  <div id={panelId} className="faq-panel" role="region" aria-hidden={!isOpen}>
                    <div className="faq-panel-inner">
                      <p style={{
                        color: 'var(--muted)',
                        fontSize: '0.94rem',
                        lineHeight: 1.65,
                        padding: '0 22px 22px'
                      }}>
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
