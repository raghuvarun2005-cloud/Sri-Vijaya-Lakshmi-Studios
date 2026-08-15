# 📸 LensCraft Studios — Full-Stack Photography & Videography Platform

A modern, high-end, full-stack web application designed for a professional **Photography and Videography Studio**. Built with a **React + HTML5/CSS3** frontend (featuring a Dark Luxury glassmorphism design system) and a **Node.js + Express REST API** backend utilizing lightweight, fresher-friendly JSON file storage.

---

## 🌟 Key Features

### 🎨 Frontend Features (React + HTML5 + CSS3)
1. **Dark Luxury Aesthetic Design System**: Custom CSS variables, obsidian backdrop, gold `#d4af37` highlights, glassmorphism cards, and micro-interactions.
2. **Filterable Portfolio (Photo & Cinema)**: Filter by category (Wedding, Portrait, Event, Commercial, Drone Aerial) and media type (Photos vs 4K Cinema Reels).
3. **Photo Lightbox & Video Player Modals**: High-res photo zoom popup and embedded HTML5 4K video reel player with native controls.
4. **Interactive Before/After Color Grading Slider**: Drag handle allowing clients to compare RAW camera capture vs master color-graded photography.
5. **Interactive Custom Quote Estimator**: Dynamic package builder calculating price in real-time based on coverage hours, service type, and add-ons (Drone, 2nd shooter, leather album, express delivery).
6. **Online Booking System**: Multi-step booking form connected directly to backend REST API with instant booking ID generation (`BK-XXXX`).
7. **Studio Admin Portal Tab**: Dedicated management dashboard for studio owners to view revenue analytics, manage booking statuses (Pending, Confirmed, Completed), and review customer inquiries.
8. **Client Reviews & Testimonials**: Carousel highlighting couple & brand feedback with 5-star ratings.
9. **Contact & Location Details**: Working inquiry form + studio contact details.

### ⚙️ Backend Features (Node.js + Express REST API)
1. **Fresher-Friendly Architecture**: Built with standard Express controllers and asynchronous JSON file storage (`backend/data/*.json`) via Node's native `fs/promises`.
   - *Why JSON file storage?* Zero database server setup required! Data persists directly to disk in human-readable JSON format, making it effortless for a beginner/fresher to explain to interviewers or professors.
2. **REST Endpoints**:
   - `GET /api/portfolio` — Fetch photo & video items with query filters.
   - `GET /api/packages` — Fetch pricing tiers & add-on choices.
   - `POST /api/bookings` — Create a new client booking.
   - `GET /api/bookings` — Fetch all bookings for Admin panel.
   - `PATCH /api/bookings/:id` — Update booking status.
   - `POST /api/inquiries` — Submit contact inquiry message.
   - `GET /api/inquiries` — Fetch inquiries list.
   - `GET /api/stats` — Return studio metrics (total revenue, active bookings, count of inquiries).

---



## 📁 Project Directory Structure

```
lenscraft-studio/
├── package.json               # Root scripts (start concurrently)
├── README.md                  # Complete project documentation
├── backend/
│   ├── package.json           # Backend dependencies (express, cors)
│   ├── server.js              # Express REST API routes & middleware
│   ├── services/
│   │   └── storage.js         # Async JSON file read/write helper
│   └── data/
│       ├── portfolio.json     # Pre-populated photo & video gallery
│       ├── packages.json      # Pricing packages & add-ons
│       ├── bookings.json      # Client bookings storage
│       └── inquiries.json     # Customer inquiry messages
└── frontend/
    ├── package.json           # Frontend dependencies (React, Vite, Lucide)
    ├── vite.config.js         # Vite config with API proxy
    ├── index.html             # HTML entry point with Google Fonts
    └── src/
        ├── main.jsx           # React DOM root
        ├── index.css          # Dark Luxury CSS design system
        ├── App.jsx            # Main App layout & modal state
        └── components/
            ├── Navbar.jsx            # Header & mode switcher
            ├── Hero.jsx              # Banner & showreel launcher
            ├── Portfolio.jsx         # Gallery with media filters
            ├── BeforeAfterSlider.jsx # Raw vs color edit comparison
            ├── QuoteCalculator.jsx   # Package pricing & estimator
            ├── BookingModal.jsx      # Multi-step booking form
            ├── AdminDashboard.jsx    # Admin studio management
            ├── ContactSection.jsx    # Inquiry form & contact info
            └── Footer.jsx            # Footer navigation
```
