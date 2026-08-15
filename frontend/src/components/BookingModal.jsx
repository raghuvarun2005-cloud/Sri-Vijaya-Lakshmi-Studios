import React, { useState } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

export default function BookingModal({ isOpen, onClose, selectedPackage }) {
  const [formData, setFormData] = useState({
    clientName: '',
    email: '',
    phone: '',
    eventType: 'Wedding Photography & Video',
    eventDate: '',
    location: '',
    notes: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const formatINR = (val) => {
    return '₹' + Number(val || 0).toLocaleString('en-IN');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const payload = {
        ...formData,
        packageName: selectedPackage?.name || 'Custom Quote Package',
        estimatedPrice: selectedPackage?.price || 125000
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to process booking');
      }

      setSuccessBooking(data.booking);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        {successBooking ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: 'rgba(34, 197, 94, 0.15)',
              border: '1px solid rgba(34, 197, 94, 0.4)',
              color: '#22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}>
              <CheckCircle size={38} />
            </div>

            <h3 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '0.5rem' }}>Booking Request Received!</h3>
            <p style={{ color: '#94a3b8', maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
              Thank you, <strong style={{ color: '#fff' }}>{successBooking.clientName}</strong>! Your shoot request ID is{' '}
              <strong style={{ color: '#d4af37' }}>{successBooking.id}</strong>. Our studio manager will reach out within 24 hours to confirm date & details.
            </p>

            <div style={{
              padding: '1rem',
              background: 'rgba(11, 13, 18, 0.6)',
              borderRadius: '10px',
              display: 'inline-block',
              textAlign: 'left',
              marginBottom: '2rem',
              fontSize: '0.9rem'
            }}>
              <div>📅 <strong>Date:</strong> {successBooking.eventDate}</div>
              <div>📍 <strong>Location:</strong> {successBooking.location}</div>
              <div>💰 <strong>Est. Price:</strong> {formatINR(successBooking.estimatedPrice)}</div>
            </div>

            <div>
              <button onClick={onClose} className="btn btn-primary">
                Return to Studio Home
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>Reserve Date</span>
              <h3 style={{ fontSize: '1.8rem', color: '#fff' }}>Book Sri Vijaya Lakshmi Studios</h3>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                Selected Package: <strong style={{ color: '#d4af37' }}>{selectedPackage?.name || 'Signature Photo & 4K Cinema'}</strong> ({formatINR(selectedPackage?.price || 125000)})
              </p>
            </div>

            {errorMsg && (
              <div style={{
                padding: '0.75rem 1rem',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                borderRadius: '8px',
                color: '#f87171',
                fontSize: '0.85rem',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <AlertCircle size={16} />
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input 
                    type="text" 
                    name="clientName"
                    required
                    value={formData.clientName}
                    onChange={handleChange}
                    placeholder="e.g. Ananya Rao" 
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="ananya@example.com" 
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label>Phone Number / WhatsApp *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210" 
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label>Shoot / Event Type *</label>
                  <select 
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="form-control"
                  >
                    <option value="Wedding Photography & Video">Wedding Photography & 4K Cinema</option>
                    <option value="Digital Wedding Invitation Album">3D Digital Wedding Invitation Album & Video</option>
                    <option value="Pre-Wedding Shoot">Pre-Wedding & Engagement Shoot</option>
                    <option value="Portrait Shoot">Fashion / Traditional Portraiture</option>
                    <option value="Commercial Film">Commercial & Jewelry Brand Film</option>
                    <option value="Event Coverage">Concert & Gala Event Coverage</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label>Event Date *</label>
                  <input 
                    type="date" 
                    name="eventDate"
                    required
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="form-group">
                  <label>Venue / City Location</label>
                  <input 
                    type="text" 
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Bangalore, Hyderabad, Goa" 
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Special Requests or Creative Vision</label>
                <textarea 
                  name="notes"
                  rows="3"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Tell us about your wedding hall, timeline, or digital invitation song preferences..." 
                  className="form-control"
                ></textarea>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" onClick={onClose} className="btn btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn btn-primary">
                  {submitting ? 'Submitting Request...' : 'Confirm & Request Booking'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
