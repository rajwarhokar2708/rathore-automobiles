import React from 'react';
import { Check } from 'lucide-react';

export default function ConfirmationModal({ isOpen, bookingDetails, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(5px)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px'
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--charcoal-light)',
          border: '1px solid var(--orange)',
          borderRadius: '4px',
          maxWidth: '480px',
          width: '100%',
          padding: '36px',
          textAlign: 'center',
          position: 'relative',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
        }}
      >
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'rgba(34, 197, 94, 0.15)',
          color: 'var(--success)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 18px'
        }}>
          <Check size={32} />
        </div>

        <h3 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>
          Appointment Received!
        </h3>

        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
          {bookingDetails ? (
            <>
              Thank you, <strong>{bookingDetails.name}</strong>! Your request for{' '}
              <strong>{bookingDetails.service}</strong> on your <strong>{bookingDetails.car}</strong> for{' '}
              <strong>{bookingDetails.date}</strong> has been received. Our garage manager will call{' '}
              <strong>{bookingDetails.phone}</strong> within 15 minutes to confirm your slot.
            </>
          ) : (
            'Thank you! Our garage manager will call you within 15 minutes to confirm your slot and arrange pickup in Nagpur.'
          )}
        </p>

        <button
          type="button"
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={onClose}
        >
          Great, Got It
        </button>
      </div>
    </div>
  );
}
