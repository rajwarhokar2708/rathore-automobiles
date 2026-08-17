import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, Instagram } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function ContactMap() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{
        background: 'var(--steel)',
        borderRadius: '4px',
        padding: '28px',
        border: '1px solid var(--line)'
      }}>
        <h4 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>
          Workshop Location &amp; Contact
        </h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <MapPin size={20} color="var(--orange)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                Workshop Address
              </div>
              <div style={{ fontSize: '0.95rem', color: 'var(--off-white)', marginTop: '2px' }}>
                <strong>{CONTACT_INFO.businessName}</strong><br />
                Nagpur, Maharashtra 440010
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Phone size={20} color="var(--orange)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                Phone &amp; 24/7 Breakdown Hotline
              </div>
              <div style={{ fontSize: '0.95rem', marginTop: '2px' }}>
                <a href={`tel:${CONTACT_INFO.phoneTel}`} style={{ color: 'var(--orange)', fontWeight: 600 }}>
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Instagram size={20} color="#e1306c" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                Instagram Official
              </div>
              <div style={{ fontSize: '0.95rem', marginTop: '2px' }}>
                <a
                  href={CONTACT_INFO.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#f472b6', fontWeight: 600 }}
                >
                  {CONTACT_INFO.instagramHandle} &rarr;
                </a>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Mail size={20} color="var(--orange)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                Email Inquiries
              </div>
              <div style={{ fontSize: '0.95rem', color: 'var(--off-white)', marginTop: '2px' }}>
                {CONTACT_INFO.email}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Clock size={20} color="var(--orange)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                Working Hours
              </div>
              <div style={{ fontSize: '0.95rem', color: 'var(--off-white)', marginTop: '2px' }}>
                {CONTACT_INFO.workingHours}<br />
                <small style={{ color: 'var(--muted)' }}>Sunday: Emergency Breakdown Support Only</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real Google Maps Embed for Rathore Automobiles, Nagpur */}
      <div style={{
        background: 'var(--steel)',
        borderRadius: '4px',
        overflow: 'hidden',
        border: '1px solid var(--line)',
        height: '250px',
        position: 'relative'
      }}>
        <iframe
          src={CONTACT_INFO.mapsEmbed}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Rathore Automobiles Google Map Location"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            filter: 'grayscale(80%) invert(90%) contrast(90%)'
          }}
        />
      </div>

      <a
        href={CONTACT_INFO.mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'var(--charcoal-light)',
          border: '1px solid var(--line-strong)',
          color: 'var(--off-white)',
          padding: '10px 18px',
          borderRadius: 'var(--radius)',
          fontSize: '0.85rem',
          fontWeight: 600,
          transition: 'var(--transition)',
          width: '100%',
          justifyContent: 'center'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--orange)';
          e.currentTarget.style.color = 'var(--orange)';
          e.currentTarget.style.background = 'rgba(232, 93, 37, 0.08)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--line-strong)';
          e.currentTarget.style.color = 'var(--off-white)';
          e.currentTarget.style.background = 'var(--charcoal-light)';
        }}
      >
        <Navigation size={16} />
        Open in Google Maps / Get Driving Directions &rarr;
      </a>
    </div>
  );
}
