import React, { useState, useEffect, useRef } from 'react';
import { Phone, MessageSquare, Bell, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function EmergencyFAB() {
  const [isOpen, setIsOpen] = useState(false);
  const fabRef = useRef(null);

  useEffect(() => {
    const handlePointerDownOutside = (e) => {
      const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
      const clickedInside = fabRef.current && (
        fabRef.current.contains(e.target) || path.includes(fabRef.current)
      );
      if (!clickedInside) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDownOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div ref={fabRef} className="fab-wrap">
      {isOpen && (
        <div className="fab-menu" role="menu" aria-label="Emergency support options">
          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            className="fab-pill"
            role="menuitem"
          >
            <Phone size={16} color="var(--coral)" style={{ flexShrink: 0 }} />
            <span>Call 24/7 Roadside ({CONTACT_INFO.phoneDisplay})</span>
          </a>

          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=Hi%20Rathore%20Automobiles,%20I%20need%20urgent%20roadside%20assistance.`}
            target="_blank"
            rel="noopener noreferrer"
            className="fab-pill"
            role="menuitem"
          >
            <MessageSquare size={16} color="var(--whatsapp-light)" style={{ flexShrink: 0 }} />
            <span>Quick WhatsApp Chat</span>
          </a>
        </div>
      )}

      <button
        type="button"
        aria-label={isOpen ? 'Close Emergency Breakdown Support' : 'Open Emergency Breakdown Support'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(prev => !prev)}
        className="fab-btn"
      >
        {isOpen ? <X size={24} /> : <Bell size={24} />}
      </button>
    </div>
  );
}
