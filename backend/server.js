const express = require('express');
const cors = require('cors');
const storage = require('./services/storage');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON body parser
app.use(cors());
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Sri Vijaya Lakshmi Studios API is operational' });
});

// --- PORTFOLIO ENDPOINTS ---
app.get('/api/portfolio', async (req, res) => {
  try {
    const portfolio = await storage.readData('portfolio.json');
    const { category, type } = req.query;

    let filtered = [...portfolio];
    if (category && category !== 'All') {
      filtered = filtered.filter(item => item.category.toLowerCase() === category.toLowerCase());
    }
    if (type && type !== 'All') {
      filtered = filtered.filter(item => item.type.toLowerCase() === type.toLowerCase());
    }

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch portfolio data' });
  }
});

app.post('/api/portfolio', async (req, res) => {
  try {
    let { title, category, type, imageUrl, embedUrl, videoUrl, description, client, location, isReel } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const portfolio = await storage.readData('portfolio.json');
    
    // Auto-detect and format YouTube & Google Drive links
    let finalEmbedUrl = embedUrl || '';
    if (videoUrl) {
      if (videoUrl.includes('youtube.com/watch?v=')) {
        const videoId = videoUrl.split('v=')[1]?.split('&')[0];
        if (videoId) finalEmbedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      } else if (videoUrl.includes('youtu.be/')) {
        const videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0];
        if (videoId) finalEmbedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      } else if (videoUrl.includes('drive.google.com/file/d/')) {
        const fileId = videoUrl.split('/d/')[1]?.split('/')[0];
        if (fileId) finalEmbedUrl = `https://drive.google.com/file/d/${fileId}/preview`;
      } else if (videoUrl.includes('drive.google.com/open?id=')) {
        const fileId = videoUrl.split('id=')[1]?.split('&')[0];
        if (fileId) finalEmbedUrl = `https://drive.google.com/file/d/${fileId}/preview`;
      }
    }

    // Auto-generate thumbnail if empty
    if (!imageUrl) {
      if (category === 'Wedding') imageUrl = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80';
      else if (category === 'Reels Edits') imageUrl = 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80';
      else if (category === 'Commercial') imageUrl = 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80';
      else imageUrl = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80';
    }

    const newItem = {
      id: `p${Date.now()}`,
      title,
      category: category || 'Reels Edits',
      type: type || 'video',
      imageUrl,
      embedUrl: finalEmbedUrl || videoUrl,
      videoUrl: videoUrl || '',
      description: description || 'Sri Vijaya Lakshmi video upload',
      client: client || 'Sri Vijaya Lakshmi Client',
      location: location || 'Bangalore Studio',
      isReel: isReel || category === 'Reels Edits',
      featured: true
    };

    portfolio.unshift(newItem);
    await storage.writeData('portfolio.json', portfolio);

    res.status(201).json({ message: 'Portfolio item added successfully', item: newItem, portfolio });
  } catch (error) {
    console.error('Failed to add portfolio item:', error);
    res.status(500).json({ error: 'Failed to add portfolio item' });
  }
});

app.delete('/api/portfolio/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let portfolio = await storage.readData('portfolio.json');
    portfolio = portfolio.filter(item => item.id !== id);
    await storage.writeData('portfolio.json', portfolio);

    res.json({ message: 'Portfolio item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete portfolio item' });
  }
});

// --- PACKAGES & CALCULATOR ENDPOINTS ---
app.get('/api/packages', async (req, res) => {
  try {
    const packagesData = await storage.readData('packages.json');
    res.json(packagesData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch packages data' });
  }
});

// --- BOOKINGS ENDPOINTS ---
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await storage.readData('bookings.json');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const { clientName, email, phone, eventType, eventDate, location, packageId, packageName, estimatedPrice, notes } = req.body;

    if (!clientName || !email || !eventType || !eventDate) {
      return res.status(400).json({ error: 'Please provide all required fields (name, email, eventType, eventDate)' });
    }

    const bookings = await storage.readData('bookings.json');
    const newBooking = {
      id: `SVL-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName,
      email,
      phone: phone || 'N/A',
      eventType,
      eventDate,
      location: location || 'To be confirmed',
      packageId: packageId || 'custom',
      packageName: packageName || 'Custom Package',
      estimatedPrice: estimatedPrice || 0,
      status: 'Pending',
      notes: notes || '',
      createdAt: new Date().toISOString()
    };

    bookings.unshift(newBooking);
    await storage.writeData('bookings.json', bookings);

    res.status(201).json({ message: 'Booking created successfully!', booking: newBooking });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save booking' });
  }
});

app.patch('/api/bookings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const bookings = await storage.readData('bookings.json');
    const bookingIndex = bookings.findIndex(b => b.id === id);

    if (bookingIndex === -1) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    bookings[bookingIndex].status = status || bookings[bookingIndex].status;
    await storage.writeData('bookings.json', bookings);

    res.json({ message: 'Booking status updated successfully', booking: bookings[bookingIndex] });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update booking' });
  }
});

// --- INQUIRIES ENDPOINTS ---
app.get('/api/inquiries', async (req, res) => {
  try {
    const inquiries = await storage.readData('inquiries.json');
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
});

app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const inquiries = await storage.readData('inquiries.json');
    const newInquiry = {
      id: `INQ-${Math.floor(100 + Math.random() * 900)}`,
      name,
      email,
      subject: subject || 'General Inquiry',
      message,
      createdAt: new Date().toISOString()
    };

    inquiries.unshift(newInquiry);
    await storage.writeData('inquiries.json', inquiries);

    res.status(201).json({ message: 'Inquiry received successfully', inquiry: newInquiry });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save inquiry' });
  }
});

// --- DASHBOARD STATS ENDPOINT ---
app.get('/api/stats', async (req, res) => {
  try {
    const bookings = await storage.readData('bookings.json');
    const inquiries = await storage.readData('inquiries.json');
    const portfolio = await storage.readData('portfolio.json');

    const totalBookings = bookings.length;
    const pendingBookings = bookings.filter(b => b.status === 'Pending').length;
    const confirmedBookings = bookings.filter(b => b.status === 'Confirmed').length;
    const totalEstimatedRevenue = bookings.reduce((sum, b) => sum + (b.estimatedPrice || 0), 0);
    const totalInquiries = inquiries.length;
    const totalVideos = portfolio.filter(p => p.type === 'video').length;

    res.json({
      totalBookings,
      pendingBookings,
      confirmedBookings,
      totalEstimatedRevenue,
      totalInquiries,
      totalVideos
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Start Express Server locally or export for Vercel Serverless
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`  Sri Vijaya Lakshmi Studios Backend API running on port ${PORT}`);
    console.log(`  Health Check: http://localhost:${PORT}/api/health`);
    console.log(`====================================================`);
  });
}

module.exports = app;
