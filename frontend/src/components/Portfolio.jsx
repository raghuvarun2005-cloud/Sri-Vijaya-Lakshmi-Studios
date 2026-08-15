import React, { useState, useEffect } from 'react';
import { Camera, Film, Play, Maximize2, Smartphone } from 'lucide-react';

export default function Portfolio({ onOpenPhoto, onOpenVideo }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeType, setActiveType] = useState('All');

  useEffect(() => {
    fetchPortfolio();
  }, [activeCategory, activeType]);

  const fetchPortfolio = async () => {
    setLoading(true);
    let apiItems = [];
    try {
      let url = '/api/portfolio';
      const params = new URLSearchParams();
      if (activeCategory !== 'All') params.append('category', activeCategory);
      if (activeType !== 'All') params.append('type', activeType);
      if (params.toString()) url += `?${params.toString()}`;

      const res = await fetch(url);
      if (res.ok) {
        apiItems = await res.json();
      }
    } catch (err) {
      console.warn('Backend server offline, using local fallback dataset');
    }

    // Merge fallback local items if any
    const localItems = JSON.parse(localStorage.getItem('svl_custom_portfolio') || '[]');
    let combined = [...localItems, ...apiItems];

    // Remove duplicates by id
    const seen = new Set();
    combined = combined.filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });

    if (activeCategory !== 'All') {
      combined = combined.filter(item => item.category.toLowerCase() === activeCategory.toLowerCase());
    }
    if (activeType !== 'All') {
      combined = combined.filter(item => item.type.toLowerCase() === activeType.toLowerCase());
    }

    setItems(combined);
    setLoading(false);
  };

  const categories = ['All', 'Reels Edits', 'Wedding', 'Portrait', 'Event', 'Commercial', 'Drone'];

  return (
    <section id="portfolio" className="section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="tag">Sri Vijaya Lakshmi Showcase</span>
          <h2>Photography, 4K Cinema & Reels Edits</h2>
          <p>Click any photo for high-res view or click any video card to play 4K cinema trailers & 9:16 Instagram Reels edits.</p>
        </div>

        {/* Filter Controls */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2.5rem',
          padding: '1rem 1.5rem',
          background: 'rgba(18, 22, 31, 0.6)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          {/* Categories */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.4rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: 'none',
                  transition: 'var(--transition)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: activeCategory === cat ? 'linear-gradient(135deg, #d4af37 0%, #e67e22 100%)' : 'rgba(255,255,255,0.06)',
                  color: activeCategory === cat ? '#0b0d12' : '#94a3b8'
                }}
              >
                {cat === 'Reels Edits' && <Smartphone size={14} />}
                {cat}
              </button>
            ))}
          </div>

          {/* Media Type Filter */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.3)', padding: '4px', borderRadius: '8px' }}>
            <button
              onClick={() => setActiveType('All')}
              style={{
                padding: '0.3rem 0.85rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                background: activeType === 'All' ? 'rgba(255,255,255,0.15)' : 'transparent',
                color: activeType === 'All' ? '#fff' : '#64748b'
              }}
            >
              All Media
            </button>
            <button
              onClick={() => setActiveType('photo')}
              style={{
                padding: '0.3rem 0.85rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: activeType === 'photo' ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                color: activeType === 'photo' ? '#60a5fa' : '#64748b'
              }}
            >
              <Camera size={14} />
              Photos Only
            </button>
            <button
              onClick={() => setActiveType('video')}
              style={{
                padding: '0.3rem 0.85rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: activeType === 'video' ? 'rgba(239, 68, 68, 0.2)' : 'transparent',
                color: activeType === 'video' ? '#f87171' : '#64748b'
              }}
            >
              <Film size={14} />
              Cinema & Reels
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#94a3b8' }}>
            Loading Sri Vijaya Lakshmi Gallery...
          </div>
        ) : items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
            No items found matching this category filter.
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {items.map(item => (
              <div 
                key={item.id}
                className="glass-card"
                style={{
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative'
                }}
                onClick={() => {
                  if (item.type === 'video') {
                    onOpenVideo(item);
                  } else {
                    onOpenPhoto(item);
                  }
                }}
              >
                {/* Thumbnail Container */}
                <div style={{ position: 'relative', height: item.isReel ? '280px' : '240px', overflow: 'hidden', background: '#07080b' }}>
                  <img 
                    src={item.imageUrl} 
                    alt={item.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />

                  {/* Top Badges */}
                  <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px', zIndex: 2 }}>
                    <span className={item.type === 'video' ? 'badge badge-video' : 'badge badge-photo'}>
                      {item.isReel ? <Smartphone size={12} /> : item.type === 'video' ? <Film size={12} /> : <Camera size={12} />}
                      {item.isReel ? '9:16 Reel Edit' : item.type === 'video' ? '4K Cinema' : 'Photo'}
                    </span>
                    <span className="badge badge-gold">{item.category}</span>
                  </div>

                  {/* Play Button Overlay for Video Items */}
                  {item.type === 'video' && (
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(0, 0, 0, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 2
                    }}>
                      <div style={{
                        width: item.isReel ? '54px' : '60px',
                        height: item.isReel ? '54px' : '60px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #d4af37 0%, #e67e22 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 30px rgba(212, 175, 55, 0.8)',
                        transition: 'transform 0.2s ease'
                      }}>
                        <Play size={24} color="#0b0d12" fill="#0b0d12" style={{ marginLeft: '3px' }} />
                      </div>
                    </div>
                  )}

                  {/* Lightbox Icon for Photo Items */}
                  {item.type === 'photo' && (
                    <div style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      background: 'rgba(11, 13, 18, 0.75)',
                      padding: '6px',
                      borderRadius: '50%',
                      color: '#fff',
                      backdropFilter: 'blur(4px)',
                      zIndex: 2
                    }}>
                      <Maximize2 size={16} />
                    </div>
                  )}
                </div>

                {/* Content Details */}
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '0.35rem' }}>{item.title}</h3>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.85rem' }}>
                    {item.description}
                  </p>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    color: '#64748b',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)'
                  }}>
                    <span>Client: <strong style={{ color: '#cbd5e1' }}>{item.client}</strong></span>
                    {item.type === 'video' ? (
                      <span style={{ color: '#d4af37', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <Play size={12} fill="#d4af37" /> {item.isReel ? 'Watch Reel' : 'Play Cinema'}
                      </span>
                    ) : (
                      <span>{item.location}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
