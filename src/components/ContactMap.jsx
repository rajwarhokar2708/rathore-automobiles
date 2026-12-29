import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, Instagram } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function ContactMap() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{
        background: 'var(--forest)',
        color: 'var(--cream)',
        borderRadius: 'var(--radius-lg)',
        padding: 'clamp(22px, 3vw, 30px)',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--forest-deep)'
      }}>
        <h3 style={{ fontSize: '1.35rem', marginBottom: '20px', color: 'var(--cream)' }}>
          Workshop Location &amp; Contact
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <MapPin size={20} color="var(--coral)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--muted-on-dark)' }}>
                Workshop Address
              </div>
              <div style={{ fontSize: '0.94rem', color: 'var(--cream)', marginTop: '2px' }}>
                <strong>{CONTACT_INFO.businessName}</strong><br />
                Nagpur, Maharashtra 440010
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Phone size={20} color="var(--coral)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--muted-on-dark)' }}>
                Phone &amp; 24/7 Breakdown Hotline
              </div>
              <div style={{ fontSize: '0.95rem', marginTop: '2px' }}>
                <a href={`tel:${CONTACT_INFO.phoneTel}`} style={{ color: 'var(--coral)', fontWeight: 700 }}>
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Instagram size={20} color="var(--coral)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--muted-on-dark)' }}>
                Instagram Official
              </div>
              <div style={{ fontSize: '0.95rem', marginTop: '2px', overflowWrap: 'anywhere' }}>
                <a
                  href={CONTACT_INFO.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--cream)', fontWeight: 600, textDecoration: 'underline', textDecorationColor: 'var(--coral)', textUnderlineOffset: '3px' }}
                >
                  {CONTACT_INFO.instagramHandle} &rarr;
                </a>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Mail size={20} color="var(--coral)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--muted-on-dark)' }}>
                Email Inquiries
              </div>
              <div style={{ fontSize: '0.94rem', color: 'var(--cream)', marginTop: '2px', overflowWrap: 'anywhere' }}>
                <a href={`mailto:${CONTACT_INFO.email}`} style={{ color: 'var(--cream)' }}>
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Clock size={20} color="var(--coral)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--muted-on-dark)' }}>
                Working Hours
              </div>
              <div style={{ fontSize: '0.94rem', color: 'var(--cream)', marginTop: '2px' }}>
                {CONTACT_INFO.workingHours}<br />
                <small style={{ color: 'var(--muted-on-dark)' }}>Sunday: Emergency Breakdown Support Only</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real Google Maps Embed */}
      <div style={{
        background: 'var(--cream-dark)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '1px solid var(--line-strong)',
        height: '250px',
        position: 'relative',
        boxShadow: 'var(--shadow-sm)'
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
            filter: 'saturate(0.85) contrast(1.02)'
          }}
        />
      </div>

      <a
        href={CONTACT_INFO.mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary"
        style={{ width: '100%' }}
      >
        <Navigation size={16} />
        Get Driving Directions &rarr;
      </a>
    </div>
  );
}
