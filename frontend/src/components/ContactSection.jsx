import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setSentSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      console.error('Inquiry submission error', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding" style={{ background: 'rgba(18, 22, 31, 0.6)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="container">
        <div className="section-header">
          <span className="tag">Get In Touch</span>
          <h2>Contact Sri Vijaya Lakshmi Studios</h2>
          <p>Planning a destination wedding, outdoor shoot, or luxury event? Send us a message or visit our flagship studio.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
          {/* Studio Contact Details */}
          <div>
            <h3 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '1.5rem' }}>Sri Vijaya Lakshmi Flagship Studio</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(212, 175, 55, 0.15)', color: '#d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', color: '#fff' }}>Studio Address</h4>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>#108 Sri Vijaya Lakshmi Complex, M.G. Road<br />Bangalore, Karnataka 560001</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(212, 175, 55, 0.15)', color: '#d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', color: '#fff' }}>Direct Phone & WhatsApp</h4>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>+91 98765 43210 / +91 80 2345 6789</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(212, 175, 55, 0.15)', color: '#d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', color: '#fff' }}>Email Inquiries</h4>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>info@srivijayalakshmistudios.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(212, 175, 55, 0.15)', color: '#d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Clock size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', color: '#fff' }}>Studio Hours</h4>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Mon - Sun: 9:00 AM - 8:30 PM (IST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            {sentSuccess ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <CheckCircle size={48} color="#22c55e" style={{ margin: '0 auto 1rem auto' }} />
                <h4 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>Message Received!</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Thank you for contacting Sri Vijaya Lakshmi Studios. We will respond within 24 hours.</p>
                <button onClick={() => setSentSuccess(false)} className="btn btn-outline btn-sm" style={{ marginTop: '1.5rem' }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h4 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1.25rem' }}>Send Inquiry Message</h4>

                <div className="form-group">
                  <label>Your Name *</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                  />
                </div>

                <div className="form-group">
                  <label>Your Email *</label>
                  <input 
                    type="email" 
                    required 
                    className="form-control"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ramesh@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Wedding Photography / Commercial Shoot Inquiry"
                  />
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea 
                    rows="4" 
                    required 
                    className="form-control"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your event date, venue, and vision..."
                  ></textarea>
                </div>

                <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={16} />
                  {submitting ? 'Sending Message...' : 'Send Inquiry Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
