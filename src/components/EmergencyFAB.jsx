import React, { useState, useEffect, useRef } from 'react';
import { Bell, Phone, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function EmergencyFAB() {
  const [isOpen, setIsOpen] = useState(false);
  const fabRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (fabRef.current && !fabRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div
      ref={fabRef}
      style={{
        position: 'fixed',
        bottom: '28px',
        right: '28px',
        zIndex: 99,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '10px'
      }}
    >
      {isOpen && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          marginBottom: '4px',
          animation: 'slideUp 0.25s ease'
        }}>
          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'var(--charcoal-light)',
              color: 'var(--off-white)',
              border: '1px solid var(--line-strong)',
              padding: '10px 18px',
              borderRadius: '30px',
              fontSize: '0.85rem',
              fontWeight: 600,
              boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--orange)';
              e.currentTarget.style.borderColor = 'var(--orange)';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'var(--charcoal-light)';
              e.currentTarget.style.borderColor = 'var(--line-strong)';
              e.currentTarget.style.color = 'var(--off-white)';
            }}
          >
            <Phone size={16} color="var(--orange)" />
            Call 24/7 Roadside Assistance ({CONTACT_INFO.phoneDisplay})
          </a>

          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hi%20Rathore%20Automobiles,%20I%20need%20urgent%20roadside%20assistance.`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'var(--charcoal-light)',
              color: 'var(--off-white)',
              border: '1px solid var(--line-strong)',
              padding: '10px 18px',
              borderRadius: '30px',
              fontSize: '0.85rem',
              fontWeight: 600,
              boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
              transition: 'var(--transition)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#22c55e';
              e.currentTarget.style.borderColor = '#22c55e';
              e.currentTarget.style.color = '#0c2d15';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'var(--charcoal-light)';
              e.currentTarget.style.borderColor = 'var(--line-strong)';
              e.currentTarget.style.color = 'var(--off-white)';
            }}
          >
            <MessageSquare size={16} color="#22c55e" />
            Quick WhatsApp Chat
          </a>
        </div>
      )}

      <button
        type="button"
        aria-label="Emergency Breakdown Support"
        onClick={() => setIsOpen(prev => !prev)}
        style={{
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          background: 'var(--orange)',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 25px var(--orange-glow)',
          transition: 'var(--transition)'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.08)';
          e.currentTarget.style.background = 'var(--orange-hover)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.background = 'var(--orange)';
        }}
      >
        <Bell size={26} />
      </button>
    </div>
  );
}
