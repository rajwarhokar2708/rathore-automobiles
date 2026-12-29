import React, { useState, useEffect, useRef } from 'react';
import { CalendarCheck, MessageSquare, AlertCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

const SERVICE_OPTIONS = [
  { value: 'General Servicing', label: 'Periodic Full Servicing' },
  { value: 'Engine Diagnostics', label: 'Engine Diagnostics & Scan' },
  { value: 'Brake & Suspension', label: 'Brakes & Suspension Overhaul' },
  { value: 'AC & Electrical', label: 'AC & Climate Control Service' },
  { value: 'Denting & Painting', label: 'Denting & Painting' },
  { value: 'Pre-Purchase Inspection', label: 'Pre-Purchase Inspection' },
  { value: 'Other / Not Sure', label: 'Other / Need Inspection' }
];

const getLocalDateString = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const normalizePhone = (raw) => raw.replace(/[^\d]/g, '');

export default function BookingForm({ preselectedService, onBookingSuccess }) {
  const formRef = useRef(null);
  const minDate = getLocalDateString(0);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    car: '',
    service: 'General Servicing',
    date: getLocalDateString(1),
    time: '09:00 AM - 12:00 PM',
    notes: '',
    doorstepPickup: false
  });

  const [errors, setErrors] = useState({});
  const [waNotice, setWaNotice] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
      setErrors(prev => {
        if (!prev.service) return prev;
        const next = { ...prev };
        delete next.service;
        return next;
      });
    }
  }, [preselectedService]);

  const validate = (data = formData) => {
    const nextErrors = {};
    const trimmedName = data.name.trim();
    const digitsPhone = normalizePhone(data.phone);
    const trimmedCar = data.car.trim();
    const validServices = SERVICE_OPTIONS.map(o => o.value);

    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    } else if (trimmedName.length > 80) {
      nextErrors.name = 'Name must be under 80 characters.';
    }

    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digitsPhone.length < 10 || digitsPhone.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number (optional +91).';
    } else if (/[a-zA-Z]/.test(data.phone)) {
      nextErrors.phone = 'Phone number should contain digits only.';
    }

    if (!trimmedCar) {
      nextErrors.car = 'Please enter your car make and model.';
    } else if (trimmedCar.length < 2) {
      nextErrors.car = 'Car make/model is too short.';
    } else if (trimmedCar.length > 80) {
      nextErrors.car = 'Car details must be under 80 characters.';
    }

    if (!validServices.includes(data.service)) {
      nextErrors.service = 'Please select a valid service package.';
    }

    if (!data.date) {
      nextErrors.date = 'Please pick a preferred service date.';
    } else if (data.date < getLocalDateString(0)) {
      nextErrors.date = 'Please choose today or a future date.';
    }

    if (data.notes.length > 500) {
      nextErrors.notes = 'Notes cannot exceed 500 characters.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setFormData(prev => ({
      ...prev,
      [name]: nextValue
    }));
    if (errors[name]) {
      setErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
    if (waNotice) setWaNotice('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setWaNotice('');
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      const firstEl = formRef.current?.querySelector(`[name="${firstKey}"]`);
      if (firstEl) firstEl.focus();
      return;
    }

    const sanitized = {
      ...formData,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      car: formData.car.trim(),
      notes: formData.notes.trim()
    };

    if (onBookingSuccess) {
      onBookingSuccess(sanitized);
    }

    // Reset form smoothly after successful booking
    setFormData({
      name: '',
      phone: '',
      car: '',
      service: preselectedService || 'General Servicing',
      date: getLocalDateString(1),
      time: '09:00 AM - 12:00 PM',
      notes: '',
      doorstepPickup: false
    });
    setErrors({});
  };

  const handleWhatsAppBooking = () => {
    // Soft validation for WhatsApp: catch clearly malformed phone/past date
    const softErrors = {};
    if (formData.phone.trim()) {
      const digits = normalizePhone(formData.phone);
      if (digits.length < 10 || digits.length > 13 || /[a-zA-Z]/.test(formData.phone)) {
        softErrors.phone = 'Enter a valid 10-digit mobile number before sending.';
      }
    }
    if (formData.date && formData.date < getLocalDateString(0)) {
      softErrors.date = 'Please choose today or a future date.';
    }
    if (Object.keys(softErrors).length > 0) {
      setErrors(prev => ({ ...prev, ...softErrors }));
      setWaNotice('Please fix the highlighted field before opening WhatsApp.');
      return;
    }

    const name = formData.name.trim() || 'Customer';
    const phone = formData.phone.trim() || 'Not provided';
    const car = formData.car.trim() || 'My Car';
    const service = formData.service;
    const date = formData.date || 'Earliest available';
    const time = formData.time;
    const notes = formData.notes.trim();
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

    window.open(`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="form-card">
      <h3 style={{ fontSize: '1.5rem', marginBottom: '6px', color: 'var(--forest)' }}>
        Online Service Appointment
      </h3>
      <p style={{ color: 'var(--muted)', fontSize: '0.92rem', marginBottom: '24px' }}>
        Quick booking • No advance payment required
      </p>

      {(errorCount > 0 || waNotice) && (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            background: 'var(--danger-bg)',
            border: '1px solid rgba(185, 56, 44, 0.35)',
            color: 'var(--danger)',
            padding: '12px 14px',
            borderRadius: 'var(--radius)',
            marginBottom: '20px',
            fontSize: '0.86rem',
            fontWeight: 500
          }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>
            {waNotice || `Please check ${errorCount} highlighted field${errorCount > 1 ? 's' : ''} below to confirm your appointment.`}
          </span>
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="booking-name" className="form-label">Your Full Name *</label>
            <input
              id="booking-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              maxLength={80}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'error-name' : undefined}
              className={`form-control ${errors.name ? 'has-error' : ''}`}
            />
            {errors.name && <span id="error-name" className="field-error" role="alert">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="booking-phone" className="form-label">Phone Number (WhatsApp) *</label>
            <input
              id="booking-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder={`e.g. ${CONTACT_INFO.phoneRaw}`}
              maxLength={18}
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-phone' : undefined}
              className={`form-control ${errors.phone ? 'has-error' : ''}`}
            />
            {errors.phone && <span id="error-phone" className="field-error" role="alert">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="booking-car" className="form-label">Car Make &amp; Model *</label>
            <input
              id="booking-car"
              type="text"
              name="car"
              value={formData.car}
              onChange={handleChange}
              placeholder="e.g. Hyundai Creta 2021"
              maxLength={80}
              aria-invalid={Boolean(errors.car)}
              aria-describedby={errors.car ? 'error-car' : undefined}
              className={`form-control ${errors.car ? 'has-error' : ''}`}
            />
            {errors.car && <span id="error-car" className="field-error" role="alert">{errors.car}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="booking-service" className="form-label">Service Required *</label>
            <select
              id="booking-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? 'error-service' : undefined}
              className={`form-control ${errors.service ? 'has-error' : ''}`}
            >
              {SERVICE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.service && <span id="error-service" className="field-error" role="alert">{errors.service}</span>}
          </div>
        </div>

        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="booking-date" className="form-label">Preferred Date *</label>
            <input
              id="booking-date"
              type="date"
              name="date"
              value={formData.date}
              min={minDate}
              onChange={handleChange}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'error-date' : undefined}
              className={`form-control ${errors.date ? 'has-error' : ''}`}
            />
            {errors.date && <span id="error-date" className="field-error" role="alert">{errors.date}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="booking-time" className="form-label">Preferred Time Slot *</label>
            <select
              id="booking-time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="form-control"
            >
              <option value="09:00 AM - 12:00 PM">Morning (9 AM – 12 PM)</option>
              <option value="12:00 PM - 03:00 PM">Afternoon (12 – 3 PM)</option>
              <option value="03:00 PM - 06:00 PM">Evening (3 – 6 PM)</option>
            </select>
          </div>
        </div>

        <div className="form-field" style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label htmlFor="booking-notes" className="form-label">Specific Issues or Symptoms (Optional)</label>
            <span style={{ fontSize: '0.73rem', color: formData.notes.length > 480 ? 'var(--danger)' : 'var(--muted)' }}>
              {formData.notes.length}/500
            </span>
          </div>
          <textarea
            id="booking-notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={2}
            maxLength={500}
            placeholder="e.g. Squeaking noise while braking, AC not cooling properly..."
            aria-invalid={Boolean(errors.notes)}
            className={`form-control ${errors.notes ? 'has-error' : ''}`}
            style={{ resize: 'vertical', minHeight: '72px' }}
          />
          {errors.notes && <span className="field-error" role="alert">{errors.notes}</span>}
        </div>

        <label style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
          margin: '12px 0 24px',
          fontSize: '0.88rem',
          color: 'var(--muted)',
          cursor: 'pointer',
          lineHeight: 1.45
        }}>
          <input
            type="checkbox"
            name="doorstepPickup"
            checked={formData.doorstepPickup}
            onChange={handleChange}
            style={{ accentColor: 'var(--forest)', width: '17px', height: '17px', marginTop: '2px', flexShrink: 0 }}
          />
          <span>I would like complimentary Doorstep Pickup &amp; Drop in Nagpur</span>
        </label>

        <div className="form-actions-row" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            type="submit"
            className="btn-primary"
            style={{ flex: 1 }}
          >
            <CalendarCheck size={18} />
            Confirm Appointment
          </button>
          <button
            type="button"
            className="btn-solid-wa"
            onClick={handleWhatsAppBooking}
            style={{ flex: 1 }}
          >
            <MessageSquare size={18} />
            Book via WhatsApp
          </button>
        </div>
      </form>
    </div>
  );
}
