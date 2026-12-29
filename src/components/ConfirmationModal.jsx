import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';

export default function ConfirmationModal({ isOpen, bookingDetails, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="modal-dialog" onClick={e => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation dialog"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            border: '1px solid var(--line)',
            background: 'var(--cream)',
            color: 'var(--forest)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        <div style={{
          width: '62px',
          height: '62px',
          borderRadius: '50%',
          background: 'var(--forest)',
          color: 'var(--coral)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 18px',
          boxShadow: 'var(--shadow-md)'
        }}>
          <Check size={34} strokeWidth={2.8} />
        </div>

        <h3 id="confirm-modal-title" style={{ fontSize: '1.65rem', marginBottom: '10px', color: 'var(--forest)' }}>
          Appointment Received!
        </h3>

        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginBottom: '20px', lineHeight: 1.6 }}>
          {bookingDetails ? (
            <>
              Thank you, <strong style={{ color: 'var(--forest)' }}>{bookingDetails.name}</strong>! Our garage manager will call{' '}
              <strong style={{ color: 'var(--forest)' }}>{bookingDetails.phone}</strong> within 15 minutes to confirm your slot.
            </>
          ) : (
            'Thank you! Our garage manager will call you within 15 minutes to confirm your slot and arrange pickup in Nagpur.'
          )}
        </p>

        {bookingDetails && (
          <div style={{
            background: 'var(--cream)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius)',
            padding: '14px 16px',
            textAlign: 'left',
            fontSize: '0.86rem',
            color: 'var(--ink)',
            marginBottom: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}>
            <div><strong>Vehicle:</strong> {bookingDetails.car}</div>
            <div><strong>Service:</strong> {bookingDetails.service}</div>
            <div><strong>Schedule:</strong> {bookingDetails.date} ({bookingDetails.time})</div>
            <div><strong>Doorstep Pickup:</strong> {bookingDetails.doorstepPickup ? 'Yes (Nagpur)' : 'No (Self Drop-off)'}</div>
            {bookingDetails.notes && (
              <div style={{ overflowWrap: 'anywhere' }}><strong>Notes:</strong> {bookingDetails.notes}</div>
            )}
          </div>
        )}

        <button
          type="button"
          className="btn-primary"
          style={{ width: '100%' }}
          onClick={onClose}
        >
          Great, Got It
        </button>
      </div>
    </div>
  );
}
