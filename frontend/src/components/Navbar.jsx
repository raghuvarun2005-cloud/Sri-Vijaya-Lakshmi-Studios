import React from 'react';
import { Camera, Calendar, LayoutDashboard, Lock, ShieldCheck } from 'lucide-react';

export default function Navbar({ activeTab, onAdminClick, isAdminAuthenticated, onLockAdmin, onOpenBooking }) {
  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(11, 13, 18, 0.88)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <div 
          onClick={onAdminClick} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #d4af37 0%, #e67e22 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(212, 175, 55, 0.35)',
            flexShrink: 0
          }}>
            <Camera size={24} color="#0b0d12" />
          </div>
          <div>
            <span className="brand-title" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', letterSpacing: '0.04em', display: 'block' }}>
              SRI VIJAYA LAKSHMI
            </span>
            <span style={{ display: 'block', fontSize: '0.65rem', color: '#d4af37', textTransform: 'uppercase', letterSpacing: '0.22em', marginTop: '-3px' }}>
              PHOTOGRAPHY & CINEMA
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
          <a href="#portfolio" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, transition: 'var(--transition)' }}>
            Portfolio
          </a>
          <a href="#editor" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, transition: 'var(--transition)' }}>
            Color Grading
          </a>
          <a href="#calculator" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, transition: 'var(--transition)' }}>
            Quote Calculator
          </a>
          <a href="#contact" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, transition: 'var(--transition)' }}>
            Contact
          </a>

          {/* Mode Switcher (Client vs Protected Admin Portal) */}
          <button 
            onClick={onAdminClick}
            className="btn btn-outline btn-sm"
            style={{
              borderColor: activeTab === 'admin' ? '#d4af37' : 'rgba(255,255,255,0.15)',
              color: activeTab === 'admin' ? '#d4af37' : '#94a3b8'
            }}
          >
            {isAdminAuthenticated ? <ShieldCheck size={16} color="#d4af37" /> : <Lock size={16} />}
            {activeTab === 'client' ? 'Admin Portal' : 'Client View'}
          </button>

          {isAdminAuthenticated && (
            <button 
              onClick={onLockAdmin} 
              className="btn btn-outline btn-sm"
              style={{ borderColor: 'rgba(239, 68, 68, 0.3)', color: '#f87171' }}
              title="Lock Admin Session"
            >
              Lock Admin
            </button>
          )}

          {/* Booking CTA */}
          <button onClick={onOpenBooking} className="btn btn-primary btn-sm">
            <Calendar size={16} />
            Book Shoot
          </button>
        </div>
      </div>
    </nav>
  );
}
