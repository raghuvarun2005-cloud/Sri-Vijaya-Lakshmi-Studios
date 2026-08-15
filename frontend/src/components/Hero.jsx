import React from 'react';
import { Camera, Play, Sparkles, ChevronRight } from 'lucide-react';

export default function Hero({ onOpenBooking, onPlayReel }) {
  return (
    <section style={{
      position: 'relative',
      minHeight: '88vh',
      display: 'flex',
      alignItems: 'center',
      padding: '4rem 0',
      background: 'linear-gradient(180deg, rgba(11, 13, 18, 0.45) 0%, #0b0d12 100%), url("https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2000&q=85") center/cover no-repeat',
      borderBottom: 'none'
    }}>
      {/* Dark overlay with vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at center, rgba(11, 13, 18, 0.65) 0%, rgba(11, 13, 18, 0.95) 100%)',
        zIndex: 1
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '850px' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: '999px',
            background: 'rgba(212, 175, 55, 0.14)',
            border: '1px solid rgba(212, 175, 55, 0.35)',
            color: '#d4af37',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '1.5rem',
            backdropFilter: 'blur(8px)'
          }}>
            <Sparkles size={16} />
            <span>Sri Vijaya Lakshmi Studios — Luxury Photography & 4K Cinema</span>
          </div>

          {/* Heading */}
          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '1.25rem',
            color: '#fff'
          }}>
            Capturing <span className="gradient-text">Royal Celebrations</span> & Timeless Cinema
          </h1>

          {/* Subheading */}
          <p style={{
            fontSize: '1.15rem',
            color: '#94a3b8',
            maxWidth: '680px',
            marginBottom: '2.5rem',
            lineHeight: 1.7
          }}>
            Welcome to <strong>Sri Vijaya Lakshmi Studios</strong>. Specializing in grand wedding films, candid photography, traditional rituals, high-fashion portraits, and licensed drone aerial videography.
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '3.5rem' }}>
            <button onClick={onOpenBooking} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1rem' }}>
              <Camera size={20} />
              Book Your Shoot
            </button>

            <button 
              onClick={() => onPlayReel("https://www.youtube.com/embed/oz8mtuCDp80?autoplay=1&rel=0")} 
              className="btn btn-outline" 
              style={{ padding: '1rem 1.75rem', fontSize: '1rem' }}
            >
              <Play size={18} fill="#d4af37" color="#d4af37" />
              Watch Studio Cinema Reel
            </button>

            <a href="#calculator" className="btn btn-outline" style={{ padding: '1rem 1.5rem', fontSize: '1rem' }}>
              Instant Price Calculator
              <ChevronRight size={18} />
            </a>
          </div>

          {/* Stats Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1.5rem',
            paddingTop: '2rem'
          }}>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#d4af37', fontFamily: 'var(--font-serif)' }}>600+</div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Grand Weddings Shot</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#d4af37', fontFamily: 'var(--font-serif)' }}>4K / 8K</div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>RAW Cinema Gear</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#d4af37', fontFamily: 'var(--font-serif)' }}>100%</div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Client Satisfaction</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#d4af37', fontFamily: 'var(--font-serif)' }}>FAA & DGCA</div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Certified Drone Pilots</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
