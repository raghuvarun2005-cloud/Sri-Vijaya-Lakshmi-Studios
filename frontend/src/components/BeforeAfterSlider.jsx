import React, { useState } from 'react';
import { Sliders, Sparkles, MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX, rect) => {
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.touches[0].clientX, rect);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  return (
    <section id="editor" className="section-padding" style={{ background: 'rgba(18, 22, 31, 0.4)' }}>
      <div className="container">
        <div className="section-header">
          <span className="tag"><Sliders size={14} style={{ display: 'inline', marginRight: '4px' }} /> Signature Color Grading</span>
          <h2>Raw vs Master Edit</h2>
          <p>Drag the interactive slider below to compare raw camera output with our custom LUT color grading & retouched photography.</p>
        </div>

        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          <div 
            style={{
              position: 'relative',
              width: '100%',
              height: '480px',
              borderRadius: '20px',
              overflow: 'hidden',
              userSelect: 'none',
              cursor: 'ew-resize',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border-glow)'
            }}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* AFTER Image (Master Edit Color Graded) */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'url("https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=90")',
              backgroundPosition: 'center',
              backgroundSize: 'cover'
            }}>
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(212, 175, 55, 0.9)',
                color: '#0b0d12',
                padding: '0.4rem 1rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.85rem',
                letterSpacing: '0.05em',
                boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
                <Sparkles size={14} />
                Sri Vijaya Lakshmi Master Edit
              </div>
            </div>

            {/* BEFORE Image (Raw Un-edited Clip Overlay) */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'url("https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=90")',
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              filter: 'grayscale(60%) contrast(85%) brightness(85%) sepia(20%)',
              clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
            }}>
              <div style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                background: 'rgba(11, 13, 18, 0.85)',
                color: '#94a3b8',
                padding: '0.4rem 1rem',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.85rem',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                RAW Camera Output
              </div>
            </div>

            {/* Vertical Split Line */}
            <div style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${sliderPosition}%`,
              width: '3px',
              background: '#d4af37',
              boxShadow: '0 0 15px rgba(212, 175, 55, 0.9)',
              transform: 'translateX(-50%)',
              zIndex: 10
            }}>
              {/* Handle Knob */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: '#d4af37',
                color: '#0b0d12',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px rgba(0,0,0,0.8)',
                cursor: 'ew-resize'
              }}>
                <MoveHorizontal size={22} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
