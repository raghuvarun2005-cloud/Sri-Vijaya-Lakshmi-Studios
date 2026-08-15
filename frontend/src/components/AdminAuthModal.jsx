import React, { useState } from 'react';
import { ShieldCheck, Lock, X, KeyRound, AlertCircle } from 'lucide-react';

export default function AdminAuthModal({ isOpen, onClose, onSuccess }) {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Secret Admin Passcode: 7777
  const ADMIN_PASSCODE = '7777';

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (passcode.trim() === ADMIN_PASSCODE) {
      onSuccess();
      setPasscode('');
    } else {
      setErrorMsg('Invalid Security Passcode. Access restricted to authorized studio managers.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '420px', padding: '2rem', textAlign: 'center' }}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'rgba(212, 175, 55, 0.15)',
          border: '1px solid var(--border-glow)',
          color: '#d4af37',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem auto',
          boxShadow: '0 0 25px rgba(212, 175, 55, 0.3)'
        }}>
          <Lock size={30} />
        </div>

        <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>Restricted Access</span>
        <h3 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '0.35rem' }}>Admin Portal Security</h3>
        <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '1.5rem' }}>
          Enter your 4-digit studio security PIN to access management console.
        </p>

        {errorMsg && (
          <div style={{
            padding: '0.65rem 0.85rem',
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            borderRadius: '8px',
            color: '#f87171',
            fontSize: '0.8rem',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            textAlign: 'left'
          }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1.75rem' }}>
            <label style={{ textAlign: 'left', display: 'block', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
              Admin Security PIN
            </label>
            <div style={{ position: 'relative' }}>
              <input 
                type="password"
                required
                maxLength={8}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••"
                className="form-control"
                style={{
                  textAlign: 'center',
                  fontSize: '1.4rem',
                  letterSpacing: '0.3em',
                  fontFamily: 'monospace',
                  padding: '0.75rem 1rem'
                }}
                autoFocus
              />
              <KeyRound size={18} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="button" onClick={onClose} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              <ShieldCheck size={16} /> Unlock
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
