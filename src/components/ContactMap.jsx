import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

const GOOGLE_MAPS_EMBED = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.579624536647!2d79.06525757602334!3d21.131986380544525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c086282c44eb%3A0xf0232309968c0d68!2sRathore%20Automobiles!5e0!3m2!1sen!2sin!4v1718000000000!5m2!1sen!2sin";
const GOOGLE_MAPS_LINK = "https://www.google.com/maps/place/Rathore+Automobiles/@21.1351351,79.0670756,14z/data=!4m6!3m5!1s0x3bd4c086282c44eb:0xf0232309968c0d68!8m2!3d21.1319864!4d79.0678325!16s%2Fg%2F1hm3lgsnn";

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
                <strong>Rathore Automobiles</strong><br />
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
                <a href="tel:+919876543210" style={{ color: 'var(--orange)', fontWeight: 600 }}>
                  +91 98765 43210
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
                contact@rathoreautomobiles.com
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
                Monday – Saturday: 9:00 AM – 8:00 PM<br />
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
          src={GOOGLE_MAPS_EMBED}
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
        href={GOOGLE_MAPS_LINK}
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
