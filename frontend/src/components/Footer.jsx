import React from 'react';
import { Camera, Instagram, Youtube, Film, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      background: '#07080b',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '4rem 0 2rem 0',
      color: '#64748b'
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: 'linear-gradient(135deg, #d4af37 0%, #e67e22 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Camera size={20} color="#0b0d12" />
              </div>
              <span className="brand-title" style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>SRI VIJAYA LAKSHMI</span>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Sri Vijaya Lakshmi Studios — Premier photography & 4K cinema studio specializing in weddings, candid portraiture, commercial films, and aerial drone coverage.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4af37', textDecoration: 'none' }}>
                <Instagram size={18} />
              </a>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4af37', textDecoration: 'none' }}>
                <Youtube size={18} />
              </a>
              <a href="#" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4af37', textDecoration: 'none' }}>
                <Film size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.2rem' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              <li><a href="#portfolio" style={{ color: '#94a3b8', textDecoration: 'none' }}>Photo & Cinema Gallery</a></li>
              <li><a href="#editor" style={{ color: '#94a3b8', textDecoration: 'none' }}>Before/After Color Editing</a></li>
              <li><a href="#calculator" style={{ color: '#94a3b8', textDecoration: 'none' }}>Packages & Price Estimator</a></li>
              <li><a href="#contact" style={{ color: '#94a3b8', textDecoration: 'none' }}>Studio Contact & Directions</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.2rem' }}>Our Specialties</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              <li>Grand Indian Wedding Films</li>
              <li>Pre-Wedding & Engagement Shoots</li>
              <li>Traditional Ritual Photography</li>
              <li>4K Commercial & Brand Ads</li>
              <li>FAA & DGCA Certified Drone Cinema</li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontSize: '0.8rem'
        }}>
          <div>
            © {new Date().getFullYear()} Sri Vijaya Lakshmi Studios. All rights reserved. Full-stack Project built with React & Node.js Express.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            Crafted with <Heart size={14} color="#ef4444" fill="#ef4444" /> for Sri Vijaya Lakshmi Photography & Cinema
          </div>
        </div>
      </div>
    </footer>
  );
}
