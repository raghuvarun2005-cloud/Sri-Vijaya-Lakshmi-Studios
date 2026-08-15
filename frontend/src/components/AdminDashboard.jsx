import React, { useState, useEffect } from 'react';
import { Calendar, MessageSquare, Clock, RefreshCw, Video, Plus, CheckCircle, Trash2, Smartphone } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings', 'inquiries', 'add_video'

  // New Video Form State
  const [newVideo, setNewVideo] = useState({
    title: '',
    category: 'Reels Edits',
    videoUrl: '',
    embedUrl: '',
    imageUrl: '',
    description: '',
    client: 'Sri Vijaya Lakshmi Client',
    isReel: true
  });
  const [addingVideo, setAddingVideo] = useState(false);
  const [videoSuccessMsg, setVideoSuccessMsg] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, bookingsRes, inquiriesRes, portfolioRes] = await Promise.all([
        fetch('/api/stats'),
        fetch('/api/bookings'),
        fetch('/api/inquiries'),
        fetch('/api/portfolio')
      ]);

      const statsData = await statsRes.json();
      const bookingsData = await bookingsRes.json();
      const inquiriesData = await inquiriesRes.json();
      const portfolioData = await portfolioRes.json();

      setStats(statsData);
      setBookings(bookingsData);
      setInquiries(inquiriesData);
      setPortfolio(portfolioData);
    } catch (err) {
      console.error('Failed to load admin dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Failed to update booking status', err);
    }
  };

  const handleAddVideo = async (e) => {
    e.preventDefault();
    setAddingVideo(true);
    setVideoSuccessMsg('');

    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newVideo)
      });

      const data = await res.json();

      if (res.ok) {
        setVideoSuccessMsg('✨ Video / Drive file added to portfolio successfully!');
        if (data.portfolio) setPortfolio(data.portfolio);
        setNewVideo({
          title: '',
          category: 'Reels Edits',
          videoUrl: '',
          embedUrl: '',
          imageUrl: '',
          description: '',
          client: 'Sri Vijaya Lakshmi Client',
          isReel: true
        });
        fetchDashboardData();
      } else {
        alert(data.error || 'Failed to add video to portfolio.');
      }
    } catch (err) {
      console.error('Failed to add video', err);
      alert('Error connecting to backend server. Make sure the server is running with `npm start`.');
    } finally {
      setAddingVideo(false);
    }
  };

  const handleDeletePortfolio = async (id) => {
    if (!window.confirm('Delete this item from portfolio?')) return;
    try {
      const res = await fetch(`/api/portfolio/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchDashboardData();
      }
    } catch (err) {
      console.error('Failed to delete item', err);
    }
  };

  const formatINR = (val) => {
    return '₹' + Number(val || 0).toLocaleString('en-IN');
  };

  return (
    <section className="section-padding" style={{ minHeight: '80vh' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', gap: '1rem' }}>
          <div>
            <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>Management Console</span>
            <h2 style={{ fontSize: '2.2rem', color: '#fff' }}>Sri Vijaya Lakshmi Admin Dashboard</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>Manage shoot bookings, add videos/drive reels, and review customer inquiries.</p>
          </div>

          <button onClick={fetchDashboardData} className="btn btn-outline btn-sm">
            <RefreshCw size={16} />
            Refresh Data
          </button>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.25rem',
          marginBottom: '3.5rem'
        }}>
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(212, 175, 55, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4af37' }}>
              <Calendar size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Bookings</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>{stats?.totalBookings || 0}</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(34, 197, 94, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22c55e' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>₹</span>
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Est. Revenue</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#22c55e' }}>{formatINR(stats?.totalEstimatedRevenue)}</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f87171' }}>
              <Video size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Gallery Videos</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f87171' }}>{stats?.totalVideos || 0}</div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa' }}>
              <MessageSquare size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>Client Inquiries</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#60a5fa' }}>{stats?.totalInquiries || 0}</div>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('bookings')}
            style={{
              padding: '0.8rem 1.5rem',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'bookings' ? '2px solid #d4af37' : '2px solid transparent',
              color: activeTab === 'bookings' ? '#d4af37' : '#94a3b8',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            Shoot Bookings ({bookings.length})
          </button>

          <button
            onClick={() => setActiveTab('add_video')}
            style={{
              padding: '0.8rem 1.5rem',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'add_video' ? '2px solid #d4af37' : '2px solid transparent',
              color: activeTab === 'add_video' ? '#d4af37' : '#94a3b8',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Plus size={16} /> Add Video / Drive File
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            style={{
              padding: '0.8rem 1.5rem',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'inquiries' ? '2px solid #d4af37' : '2px solid transparent',
              color: activeTab === 'inquiries' ? '#d4af37' : '#94a3b8',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            Contact Inquiries ({inquiries.length})
          </button>
        </div>

        {/* Bookings View */}
        {activeTab === 'bookings' && (
          <div className="glass-card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
              <thead>
                <tr style={{ background: 'rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8', fontSize: '0.85rem' }}>
                  <th style={{ padding: '1rem' }}>ID & Client</th>
                  <th style={{ padding: '1rem' }}>Event Details</th>
                  <th style={{ padding: '1rem' }}>Date & Location</th>
                  <th style={{ padding: '1rem' }}>Est. Revenue</th>
                  <th style={{ padding: '1rem' }}>Status Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.9rem' }}>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ fontWeight: 700, color: '#d4af37' }}>{b.id}</div>
                      <div style={{ color: '#fff', fontWeight: 600 }}>{b.clientName}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{b.email} | {b.phone}</div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ color: '#fff' }}>{b.eventType}</div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{b.packageName}</div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ color: '#cbd5e1' }}>📅 {b.eventDate}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>📍 {b.location}</div>
                    </td>
                    <td style={{ padding: '1rem', fontWeight: 700, color: '#22c55e' }}>
                      {formatINR(b.estimatedPrice)}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <select 
                        value={b.status}
                        onChange={(e) => handleStatusChange(b.id, e.target.value)}
                        style={{
                          padding: '0.4rem 0.75rem',
                          borderRadius: '6px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          background: b.status === 'Confirmed' ? 'rgba(34, 197, 94, 0.2)' : b.status === 'Pending' ? 'rgba(234, 179, 8, 0.2)' : 'rgba(100, 116, 139, 0.2)',
                          color: b.status === 'Confirmed' ? '#4ade80' : b.status === 'Pending' ? '#fde047' : '#94a3b8',
                          border: '1px solid rgba(255,255,255,0.1)',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add Video / Drive File View */}
        {activeTab === 'add_video' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Video color="#d4af37" /> Add Video / Drive File to Gallery
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                Paste YouTube video link, Google Drive link, or video file URL below.
              </p>

              {videoSuccessMsg && (
                <div style={{ padding: '0.75rem 1rem', background: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(34, 197, 94, 0.3)', borderRadius: '8px', color: '#4ade80', fontSize: '0.85rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle size={16} /> {videoSuccessMsg}
                </div>
              )}

              <form onSubmit={handleAddVideo}>
                <div className="form-group">
                  <label>Video Title *</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={newVideo.title}
                    onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                    placeholder="e.g. Traditional Wedding Reel"
                  />
                </div>

                <div className="form-group">
                  <label>Category *</label>
                  <select 
                    className="form-control"
                    value={newVideo.category}
                    onChange={(e) => setNewVideo({ ...newVideo, category: e.target.value, isReel: e.target.value === 'Reels Edits' })}
                  >
                    <option value="Reels Edits">Reels Edits (9:16 Vertical Reel)</option>
                    <option value="Wedding">Wedding Cinema</option>
                    <option value="Commercial">Commercial Film</option>
                    <option value="Drone">Drone Aerial</option>
                    <option value="Portrait">Portrait Shoot</option>
                    <option value="Event">Event Gala</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Video Link / Drive URL / Local File *</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control"
                    value={newVideo.videoUrl}
                    onChange={(e) => setNewVideo({ ...newVideo, videoUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=... OR Google Drive video link"
                  />
                </div>

                <div className="form-group">
                  <label>Cover Photo Thumbnail URL (Optional)</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={newVideo.imageUrl}
                    onChange={(e) => setNewVideo({ ...newVideo, imageUrl: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div className="form-group">
                  <label>Description & Reel Style</label>
                  <textarea 
                    rows="3" 
                    className="form-control"
                    value={newVideo.description}
                    onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })}
                    placeholder="Beat-synced candid cuts with custom color grade..."
                  ></textarea>
                </div>

                <button type="submit" disabled={addingVideo} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Plus size={16} />
                  {addingVideo ? 'Adding to Gallery...' : 'Add Video to Portfolio'}
                </button>
              </form>
            </div>

            {/* Current Portfolio Videos List */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '1rem' }}>Active Gallery Videos ({portfolio.filter(p => p.type === 'video').length})</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: '500px', overflowY: 'auto' }}>
                {portfolio.filter(p => p.type === 'video').map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: 'rgba(11,13,18,0.6)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img src={item.imageUrl} alt={item.title} style={{ width: '48px', height: '48px', borderRadius: '6px', objectFit: 'cover' }} />
                      <div>
                        <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>{item.title}</div>
                        <div style={{ color: '#d4af37', fontSize: '0.75rem' }}>{item.category}</div>
                      </div>
                    </div>

                    <button onClick={() => handleDeletePortfolio(item.id)} className="btn btn-outline btn-sm" style={{ borderColor: 'rgba(239,68,68,0.3)', color: '#f87171', padding: '0.35rem 0.6rem' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Inquiries View */}
        {activeTab === 'inquiries' && (
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            {inquiries.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>No customer inquiries yet.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {inquiries.map(inq => (
                  <div key={inq.id} style={{ padding: '1.25rem', background: 'rgba(11,13,18,0.6)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 700, color: '#d4af37' }}>{inq.name} ({inq.email})</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{new Date(inq.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '0.35rem' }}>{inq.subject}</div>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>{inq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
