import React, { useState, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import QuoteCalculator from './components/QuoteCalculator';
import BookingModal from './components/BookingModal';
import AdminDashboard from './components/AdminDashboard';
import AdminAuthModal from './components/AdminAuthModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { X, Camera, Film, Star, Volume2, VolumeX, Lock, Unlock } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('client'); // 'client' or 'admin'
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Admin Security Auth State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminAuthModalOpen, setAdminAuthModalOpen] = useState(false);

  // Modals for Photo Lightbox & Video Player
  const [photoModalItem, setPhotoModalItem] = useState(null);
  const [videoModalItem, setVideoModalItem] = useState(null);

  // Background Ambient Music Player
  const [bgMusicPlaying, setBgMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleBgMusic = () => {
    if (audioRef.current) {
      if (bgMusicPlaying) {
        audioRef.current.pause();
        setBgMusicPlaying(false);
      } else {
        audioRef.current.play().then(() => {
          setBgMusicPlaying(true);
        }).catch(err => {
          console.warn('Audio play blocked by browser policy', err);
        });
      }
    }
  };

  const handleAdminClick = () => {
    if (activeTab === 'admin') {
      // Switching back to client view
      setActiveTab('client');
    } else {
      if (isAdminAuthenticated) {
        setActiveTab('admin');
      } else {
        setAdminAuthModalOpen(true);
      }
    }
  };

  const handleAdminAuthSuccess = () => {
    setIsAdminAuthenticated(true);
    setAdminAuthModalOpen(false);
    setActiveTab('admin');
  };

  const handleLockAdmin = () => {
    setIsAdminAuthenticated(false);
    setActiveTab('client');
  };

  const handleOpenBooking = (pkgName = 'Signature Photo & 4K Cinema', price = 125000, pkgId = 'signature-combo') => {
    setSelectedPackage({ name: pkgName, price, id: pkgId });
    setBookingModalOpen(true);
  };

  const handlePlayReel = (item) => {
    if (audioRef.current && bgMusicPlaying) {
      audioRef.current.pause();
      setBgMusicPlaying(false);
    }

    if (typeof item === 'string' || !item) {
      setVideoModalItem({
        title: 'Sri Vijaya Lakshmi Luxury Brand Cinema Reel',
        embedUrl: 'https://www.youtube.com/embed/oz8mtuCDp80?autoplay=1&mute=0&enablejsapi=1&rel=0',
        client: 'Sri Vijaya Gems Commercial',
        description: 'Ultra-HD 4K 60fps luxury commercial film produced for heritage jewelry and grand celebrations.'
      });
    } else {
      let finalEmbedUrl = item.embedUrl || '';
      if (finalEmbedUrl && !finalEmbedUrl.includes('mute=0')) {
        finalEmbedUrl += finalEmbedUrl.includes('?') ? '&mute=0' : '?mute=0';
      }
      setVideoModalItem({
        ...item,
        embedUrl: finalEmbedUrl
      });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-dark)' }}>
      {/* Background Audio Element */}
      <audio 
        ref={audioRef}
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" 
        loop 
        preload="auto"
      />

      {/* Floating Studio Music Toggle Button */}
      <div style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 99,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <button 
          onClick={toggleBgMusic}
          className="btn"
          style={{
            background: bgMusicPlaying ? 'linear-gradient(135deg, #d4af37 0%, #e67e22 100%)' : 'rgba(18, 22, 31, 0.85)',
            color: bgMusicPlaying ? '#0b0d12' : '#d4af37',
            border: '1px solid var(--border-glow)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.6)',
            padding: '0.65rem 1.1rem',
            borderRadius: '30px',
            fontSize: '0.85rem',
            fontWeight: 700
          }}
        >
          {bgMusicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          <span>{bgMusicPlaying ? 'Studio Music: ON 🎵' : 'Play Studio Music 🎵'}</span>
        </button>
      </div>

      {/* Sticky Navigation */}
      <Navbar 
        activeTab={activeTab} 
        onAdminClick={handleAdminClick}
        isAdminAuthenticated={isAdminAuthenticated}
        onLockAdmin={handleLockAdmin}
        onOpenBooking={() => handleOpenBooking()} 
      />

      {/* Main View Renderer */}
      <main style={{ flex: 1 }}>
        {activeTab === 'admin' && isAdminAuthenticated ? (
          <AdminDashboard onLockAdmin={handleLockAdmin} />
        ) : (
          <>
            <Hero 
              onOpenBooking={() => handleOpenBooking()} 
              onPlayReel={handlePlayReel} 
            />

            <Portfolio 
              onOpenPhoto={(item) => setPhotoModalItem(item)}
              onOpenVideo={(item) => handlePlayReel(item)}
            />

            <BeforeAfterSlider />

            <QuoteCalculator 
              onSelectPackageQuote={(name, price, id) => handleOpenBooking(name, price, id)}
            />

            {/* Testimonials Section */}
            <section className="section-padding" style={{ background: 'rgba(18, 22, 31, 0.4)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="container">
                <div className="section-header">
                  <span className="tag">Client Testimonials</span>
                  <h2>Love From Our Couples & Clients</h2>
                  <p>Read what couples and brands say about Sri Vijaya Lakshmi Studios.</p>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '1.75rem'
                }}>
                  <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', gap: '4px', color: '#d4af37', marginBottom: '1rem' }}>
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#d4af37" />)}
                    </div>
                    <p style={{ fontStyle: 'italic', color: '#cbd5e1', marginBottom: '1.25rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
                      "Sri Vijaya Lakshmi Studios made our wedding day unforgettable! The 4K drone footage of our sunset mandap ceremony was breathtaking."
                    </p>
                    <div style={{ fontWeight: 700, color: '#fff' }}>Ananya & Vikram</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Palace Grounds Wedding, Bengaluru</div>
                  </div>

                  <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', gap: '4px', color: '#d4af37', marginBottom: '1rem' }}>
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#d4af37" />)}
                    </div>
                    <p style={{ fontStyle: 'italic', color: '#cbd5e1', marginBottom: '1.25rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
                      "We hired Sri Vijaya Lakshmi Studios for our jewelry commercial brand film. Their team captured the gold shine & diamond clarity perfectly."
                    </p>
                    <div style={{ fontWeight: 700, color: '#fff' }}>Rajesh Kumar</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Sri Vijaya Gems</div>
                  </div>

                  <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', gap: '4px', color: '#d4af37', marginBottom: '1rem' }}>
                      {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#d4af37" />)}
                    </div>
                    <p style={{ fontStyle: 'italic', color: '#cbd5e1', marginBottom: '1.25rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
                      "The color grading quality is supreme! The interactive quote estimator helped us budget easily in Indian Rupees."
                    </p>
                    <div style={{ fontWeight: 700, color: '#fff' }}>Kavya & Siddharth</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Pre-Wedding Shoot, Cubbon Park</div>
                  </div>
                </div>
              </div>
            </section>

            <ContactSection />
          </>
        )}
      </main>

      <Footer />

      {/* Admin Passcode Modal */}
      <AdminAuthModal 
        isOpen={adminAuthModalOpen}
        onClose={() => setAdminAuthModalOpen(false)}
        onSuccess={handleAdminAuthSuccess}
      />

      {/* Booking Form Modal */}
      <BookingModal 
        isOpen={bookingModalOpen} 
        onClose={() => setBookingModalOpen(false)}
        selectedPackage={selectedPackage}
      />

      {/* Photo Lightbox Modal */}
      {photoModalItem && (
        <div className="modal-overlay" onClick={() => setPhotoModalItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '900px', background: '#07080b', border: '1px solid var(--border-glow)' }}>
            <button className="modal-close" onClick={() => setPhotoModalItem(null)}>
              <X size={20} />
            </button>
            <div style={{ borderRadius: '12px', overflow: 'hidden', marginBottom: '1rem' }}>
              <img src={photoModalItem.imageUrl} alt={photoModalItem.title} style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', display: 'block' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ color: '#fff', fontSize: '1.4rem' }}>{photoModalItem.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{photoModalItem.description}</p>
              </div>
              <button onClick={() => { setPhotoModalItem(null); handleOpenBooking(); }} className="btn btn-primary btn-sm">
                Book Similar Shoot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Reel Cinema Player Modal */}
      {videoModalItem && (
        <div className="modal-overlay" onClick={() => setVideoModalItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '960px', background: '#07080b', border: '1px solid var(--border-glow)', padding: '1.5rem' }}>
            <button className="modal-close" onClick={() => setVideoModalItem(null)}>
              <X size={20} />
            </button>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(212, 175, 55, 0.1)',
              border: '1px solid var(--border-glow)',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              marginBottom: '0.75rem',
              fontSize: '0.85rem',
              color: '#d4af37'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Volume2 size={16} />
                <span>Audio Enabled — Click volume icon inside player if sound is muted by browser</span>
              </div>
              <span className="badge badge-gold">4K Audio & Cinema</span>
            </div>

            <div style={{
              position: 'relative',
              width: '100%',
              paddingTop: '56.25%', // 16:9 Aspect Ratio
              borderRadius: '12px',
              overflow: 'hidden',
              background: '#000',
              marginBottom: '1.25rem',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              {videoModalItem.embedUrl ? (
                <iframe 
                  key={videoModalItem.embedUrl}
                  src={videoModalItem.embedUrl}
                  title={videoModalItem.title}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    border: 'none'
                  }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; autoplay *; audio *"
                  allowFullScreen
                />
              ) : (
                <video 
                  key={videoModalItem.videoUrl}
                  controls 
                  autoPlay 
                  playsInline
                  preload="auto"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain'
                  }} 
                >
                  <source src={videoModalItem.videoUrl} type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <div>
                <span className="badge badge-video" style={{ marginBottom: '0.25rem' }}>4K Cinema Reel</span>
                <h3 style={{ color: '#fff', fontSize: '1.4rem' }}>{videoModalItem.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{videoModalItem.description}</p>
              </div>
              <button onClick={() => { setVideoModalItem(null); handleOpenBooking(); }} className="btn btn-primary">
                <Camera size={16} />
                Book Video Shoot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
