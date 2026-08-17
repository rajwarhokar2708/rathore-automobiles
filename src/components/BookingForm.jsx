import React, { useState, useEffect } from 'react';
import { CalendarCheck, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function BookingForm({ preselectedService, onBookingSuccess }) {
  const tomorrowStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    car: '',
    service: 'General Servicing',
    date: tomorrowStr(),
    time: '09:00 AM - 12:00 PM',
    notes: '',
    doorstepPickup: false
  });

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onBookingSuccess) {
      onBookingSuccess(formData);
    }
  };

  const handleWhatsAppBooking = () => {
    const name = formData.name || 'Customer';
    const phone = formData.phone || 'Not provided';
    const car = formData.car || 'My Car';
    const service = formData.service;
    const date = formData.date || 'Earliest available';
    const time = formData.time;
    const notes = formData.notes;
    const pickup = formData.doorstepPickup ? 'Yes (Doorstep Pickup in Nagpur)' : 'No (I will visit garage)';

    let msg = `*New Service Booking Request - Rathore Automobiles*%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Phone:* ${encodeURIComponent(phone)}%0A` +
      `*Vehicle:* ${encodeURIComponent(car)}%0A` +
      `*Service Required:* ${encodeURIComponent(service)}%0A` +
      `*Preferred Date:* ${encodeURIComponent(date)} (${encodeURIComponent(time)})%0A` +
      `*Doorstep Pickup:* ${encodeURIComponent(pickup)}%0A`;

    if (notes) {
      msg += `*Notes/Issues:* ${encodeURIComponent(notes)}%0A`;
    }

    window.open(`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div style={{
      background: 'var(--charcoal-light)',
      border: '1px solid var(--line)',
      borderRadius: '4px',
      padding: '36px'
    }}>
      <h3 style={{ fontSize: '1.45rem', marginBottom: '6px' }}>
        Online Service Appointment
      </h3>
      <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '28px' }}>
        Quick booking • No advance payment required
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--off-white)', fontWeight: 500 }}>
              Your Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              required
              style={{
                background: 'var(--steel)',
                border: '1px solid var(--line)',
                padding: '12px 14px',
                borderRadius: 'var(--radius)',
                color: 'var(--off-white)',
                fontSize: '0.92rem',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--off-white)', fontWeight: 500 }}>
              Phone Number (WhatsApp) *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder={`e.g. ${CONTACT_INFO.phoneRaw}`}
              required
              style={{
                background: 'var(--steel)',
                border: '1px solid var(--line)',
                padding: '12px 14px',
                borderRadius: 'var(--radius)',
                color: 'var(--off-white)',
                fontSize: '0.92rem',
                outline: 'none'
              }}
            />
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--off-white)', fontWeight: 500 }}>
              Car Make &amp; Model *
            </label>
            <input
              type="text"
              name="car"
              value={formData.car}
              onChange={handleChange}
              placeholder="e.g. Hyundai Creta 2021"
              required
              style={{
                background: 'var(--steel)',
                border: '1px solid var(--line)',
                padding: '12px 14px',
                borderRadius: 'var(--radius)',
                color: 'var(--off-white)',
                fontSize: '0.92rem',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--off-white)', fontWeight: 500 }}>
              Service Required *
            </label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              style={{
                background: 'var(--steel)',
                border: '1px solid var(--line)',
                padding: '12px 14px',
                borderRadius: 'var(--radius)',
                color: 'var(--off-white)',
                fontSize: '0.92rem',
                outline: 'none'
              }}
            >
              <option value="General Servicing">Periodic Full Servicing</option>
              <option value="Engine Diagnostics">Engine Diagnostics &amp; Scan</option>
              <option value="Brake &amp; Suspension">Brakes &amp; Suspension Overhaul</option>
              <option value="AC &amp; Electrical">AC &amp; Climate Control Service</option>
              <option value="Denting &amp; Painting">Denting &amp; Painting</option>
              <option value="Pre-Purchase Inspection">Pre-Purchase Inspection</option>
              <option value="Other / Not Sure">Other / Need Inspection</option>
            </select>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--off-white)', fontWeight: 500 }}>
              Preferred Date *
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              min={new Date().toISOString().split('T')[0]}
              onChange={handleChange}
              required
              style={{
                background: 'var(--steel)',
                border: '1px solid var(--line)',
                padding: '12px 14px',
                borderRadius: 'var(--radius)',
                color: 'var(--off-white)',
                fontSize: '0.92rem',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--off-white)', fontWeight: 500 }}>
              Preferred Time Slot *
            </label>
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              style={{
                background: 'var(--steel)',
                border: '1px solid var(--line)',
                padding: '12px 14px',
                borderRadius: 'var(--radius)',
                color: 'var(--off-white)',
                fontSize: '0.92rem',
                outline: 'none'
              }}
            >
              <option value="09:00 AM - 12:00 PM">Morning (09:00 AM – 12:00 PM)</option>
              <option value="12:00 PM - 03:00 PM">Afternoon (12:00 PM – 03:00 PM)</option>
              <option value="03:00 PM - 06:00 PM">Evening (03:00 PM – 06:00 PM)</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
          <label style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--off-white)', fontWeight: 500 }}>
            Specific Issues or Symptoms (Optional)
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={2}
            placeholder="e.g. Squeaking noise while braking, AC not cooling properly..."
            style={{
              background: 'var(--steel)',
              border: '1px solid var(--line)',
              padding: '12px 14px',
              borderRadius: 'var(--radius)',
              color: 'var(--off-white)',
              fontSize: '0.92rem',
              outline: 'none'
            }}
          />
        </div>

        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          margin: '12px 0 24px',
          fontSize: '0.88rem',
          color: 'var(--muted)',
          cursor: 'pointer'
        }}>
          <input
            type="checkbox"
            name="doorstepPickup"
            checked={formData.doorstepPickup}
            onChange={handleChange}
            style={{ accentColor: 'var(--orange)', width: '16px', height: '16px' }}
          />
          <span>I would like complimentary Doorstep Pickup &amp; Drop in Nagpur</span>
        </label>

        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <button
            type="submit"
            className="btn-primary"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <CalendarCheck size={18} />
            Confirm Appointment
          </button>
          <button
            type="button"
            className="btn-outline-wa"
            onClick={handleWhatsAppBooking}
            style={{
              background: '#22c55e',
              color: '#0c2d15',
              border: 'none',
              justifyContent: 'center'
            }}
          >
            <MessageSquare size={18} />
            Book via WhatsApp
          </button>
        </div>
      </form>
    </div>
  );
}
