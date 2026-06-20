# TRAVELGO — Full Stack Travel & Bike Tour Booking Website
## Project Report (A to Z Documentation)

---

**Project Name:** TravelGO  
**Project Type:** Full Stack Web Application  
**Domain:** Travel & Adventure Tourism (Bike Tours & Mountain Trips)  
**Architecture:** MERN Stack (MongoDB, Express.js, React.js, Node.js)  
**Version:** Frontend v0.1.0 | Backend v1.0.0  

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Objectives](#2-objectives)
3. [Technology Stack](#3-technology-stack)
4. [System Architecture](#4-system-architecture)
5. [Project Folder Structure](#5-project-folder-structure)
6. [Frontend Modules](#6-frontend-modules)
7. [Backend Modules](#7-backend-modules)
8. [Database Design](#8-database-design)
9. [API Endpoints](#9-api-endpoints)
10. [Authentication & Security](#10-authentication--security)
11. [Payment Integration](#11-payment-integration)
12. [Key Features](#12-key-features)
13. [Environment Variables](#13-environment-variables)
14. [Installation & Setup](#14-installation--setup)
15. [How to Run the Project](#15-how-to-run-the-project)
16. [Testing & Validation](#16-testing--validation)
17. [Limitations & Future Scope](#17-limitations--future-scope)
18. [Conclusion](#18-conclusion)

---

## 1. Introduction

**TravelGO** is a modern, full-stack travel booking website focused on **bike tours and mountain adventure trips** across India. The platform allows users to explore destinations like Leh Ladakh, Spiti Valley, Manali, Zanskar Valley, and more. Users can register, log in, book bike tours, make online payments, manage bookings from a personal dashboard, and contact support.

The project is divided into two main parts:
- **Frontend** — React.js single-page application (SPA) with responsive UI
- **Backend** — Node.js + Express.js REST API with MongoDB database

---

## 2. Objectives

| # | Objective |
|---|-----------|
| 1 | Build a user-friendly travel website for bike tour bookings |
| 2 | Implement secure user registration and login using JWT |
| 3 | Provide destination browsing, gallery, and global search |
| 4 | Enable online booking with Razorpay payment gateway |
| 5 | Allow users to view, track, and cancel bookings via Dashboard |
| 6 | Store user, booking, contact, gallery, and destination data in MongoDB |
| 7 | Make the website responsive and SEO-friendly using Tailwind CSS |

---

## 3. Technology Stack

### 3.1 Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React.js** | 19.2.4 | UI library for building interactive components |
| **React DOM** | 19.2.4 | Renders React components in the browser |
| **React Router DOM** | 7.18.0 | Client-side routing (SPA navigation) |
| **Tailwind CSS** | 3.4.13 | Utility-first CSS framework for styling |
| **PostCSS** | 8.5.8 | CSS processing tool |
| **Autoprefixer** | 10.4.27 | Adds vendor prefixes to CSS |
| **React Icons** | 5.6.0 | Icon library for UI elements |
| **Create React App (react-scripts)** | 5.0.1 | Project scaffolding and build tool |
| **Web Vitals** | 2.1.4 | Performance measurement |
| **dotenv** | 17.4.2 | Environment variable support |

### 3.2 Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | — | JavaScript runtime for server |
| **Express.js** | 4.19.2 | Web framework for REST API |
| **MongoDB** | — | NoSQL database (via Mongoose ODM) |
| **Mongoose** | 8.5.1 | MongoDB object modeling |
| **JSON Web Token (jsonwebtoken)** | 9.0.3 | Authentication token generation |
| **bcryptjs** | 3.0.3 | Password hashing |
| **CORS** | 2.8.5 | Cross-Origin Resource Sharing |
| **Multer** | 1.4.5 | File upload handling (gallery images) |
| **Razorpay** | 2.9.6 | Payment gateway integration |
| **dotenv** | 16.4.5 | Environment configuration |
| **Nodemon** | 3.1.14 | Auto-restart server during development |

### 3.3 External Services & APIs

| Service | Usage |
|---------|-------|
| **MongoDB Atlas / Local MongoDB** | Database hosting |
| **Razorpay Payment Gateway** | UPI / Card online payments |
| **Unsplash / External URLs** | Destination & gallery images |
| **Google DNS (8.8.8.8, 1.1.1.1)** | Reliable DNS for MongoDB connection |

### 3.4 Development Tools

| Tool | Purpose |
|------|---------|
| **Git & GitHub** | Version control and code hosting |
| **VS Code / Cursor IDE** | Code editor |
| **npm** | Package manager |
| **Jest + React Testing Library** | Frontend unit testing (configured) |

---

## 4. System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                      │
│  React SPA  │  Tailwind CSS  │  React Router  │  AuthContext │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP / REST (fetch API)
                           │ Authorization: Bearer JWT
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND SERVER (Node.js)                   │
│  Express.js  │  CORS  │  JSON Parser  │  Static Uploads     │
├─────────────────────────────────────────────────────────────┤
│  Routes:  /api/auth  /api/bookings  /api/destinations       │
│           /api/gallery  /api/search  /api/contact           │
├─────────────────────────────────────────────────────────────┤
│  Controllers  │  Middleware (JWT Auth)  │  Models (Mongoose) │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    MongoDB Database                          │
│  Collections: users, bookings, destinations, gallery,       │
│               contacts                                       │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              Razorpay Payment Gateway (External)             │
│  Order Creation → Payment → Signature Verification           │
└─────────────────────────────────────────────────────────────┘
```

**Data Flow (Booking with Payment):**
1. User fills booking form on `/booknow`
2. Frontend sends request to create Razorpay order (`POST /api/bookings/create-order`)
3. Razorpay checkout popup opens for UPI/Card payment
4. After payment, frontend sends verification data (`POST /api/bookings/verify-payment`)
5. Backend verifies HMAC signature and saves booking in MongoDB
6. User sees confirmation and can view booking in Dashboard

---

## 5. Project Folder Structure

```
travel-website/
├── public/                    # Static assets
│   ├── index.html             # Main HTML template (SEO meta tags)
│   ├── manifest.json          # PWA manifest
│   └── robots.txt             # Search engine rules
│
├── src/                       # Frontend source code
│   ├── App.jsx                # Main app with routes
│   ├── index.js               # React entry point
│   ├── index.css              # Global styles (Tailwind imports)
│   ├── components/
│   │   ├── Navbar.js          # Navigation bar
│   │   ├── Footer.js          # Footer section
│   │   ├── Seo.js             # Dynamic SEO meta tags
│   │   └── ProtectedRoute.js  # Auth guard for private pages
│   ├── context/
│   │   └── AuthContext.js     # Global auth state (JWT + localStorage)
│   └── pages/
│       ├── Home.js            # Landing page + search
│       ├── About.js           # About TravelGO
│       ├── Destinations.js    # Destination listing
│       ├── Gallery.js         # Photo gallery
│       ├── Blog.js            # Travel blog
│       ├── Contact.js         # Contact form
│       ├── HelpDesk.js        # Support / FAQ
│       ├── Login.js           # User login
│       ├── Signup.js          # User registration
│       ├── BookNow.js         # Booking + payment form
│       ├── Dashboard.js       # User booking dashboard
│       └── BookingDetails.js  # Single booking view
│
├── backend/                   # Backend source code
│   ├── server.js              # Express server entry point
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── bookingController.js
│   │   ├── contactController.js
│   │   ├── destinationController.js
│   │   ├── galleryController.js
│   │   └── searchController.js
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification
│   ├── models/
│   │   ├── User.js
│   │   ├── Booking.js
│   │   ├── Contact.js
│   │   ├── Destination.js
│   │   └── Gallery.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── destinationRoutes.js
│   │   ├── galleryRoutes.js
│   │   └── searchRoutes.js
│   ├── data/
│   │   └── fallbackDestinations.js  # Offline fallback data
│   └── uploads/               # Uploaded gallery images
│
├── package.json               # Frontend dependencies
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
└── README.md                  # Project readme
```

---

## 6. Frontend Modules

### 6.1 Pages & Routes

| Route | Page | Access | Description |
|-------|------|--------|-------------|
| `/` | Home | Public | Hero section, search bar, top destinations |
| `/about` | About | Public | Company / project information |
| `/destinations` | Destinations | Public | Browse all travel destinations |
| `/gallery` | Gallery | Public | Travel photo gallery |
| `/blog` | Blog | Public | Travel articles and tips |
| `/contact` | Contact | Public | Contact form (saves to DB) |
| `/helpdesk` | HelpDesk | Public | Customer support / help |
| `/login` | Login | Public | User login |
| `/signup` | Signup | Public | New user registration |
| `/booknow` | BookNow | **Protected** | Booking form + Razorpay payment |
| `/dashboard` | Dashboard | **Protected** | View & cancel bookings |
| `/booking-details/:id` | BookingDetails | **Protected** | Single booking details |

### 6.2 Reusable Components

| Component | File | Function |
|-----------|------|----------|
| **Navbar** | `Navbar.js` | Fixed navigation, scroll effect, mobile menu |
| **Footer** | `Footer.js` | Site footer with links |
| **Seo** | `Seo.js` | Dynamic title, meta description, Open Graph, Twitter cards |
| **ProtectedRoute** | `ProtectedRoute.js` | Redirects unauthenticated users to `/login` |

### 6.3 State Management

| Module | File | Details |
|--------|------|---------|
| **AuthContext** | `AuthContext.js` | Manages `token`, `user`, `login()`, `signup()`, `logout()` |
| **Session Storage** | localStorage | Keys: `travelgo_token`, `travelgo_user` |

### 6.4 Styling Approach

- **Tailwind CSS** utility classes for responsive design
- **Background images** from Unsplash and external URLs
- **Color theme:** Emerald green + orange accents
- **Responsive breakpoints:** Mobile-first with `md:` and `lg:` variants
- **Effects:** Backdrop blur, gradients, glassmorphism cards

---

## 7. Backend Modules

### 7.1 Server Configuration (`server.js`)

- Loads environment variables from `.env`
- Connects to MongoDB via `connectDB()`
- Enables CORS for frontend communication
- Parses JSON request bodies
- Serves static files from `/uploads`
- Auto-increments port if default port (5000) is busy

### 7.2 Controllers

| Controller | Responsibilities |
|------------|-----------------|
| **authController** | Signup, login, get user profile |
| **bookingController** | Create booking, list bookings, Razorpay order, payment verify, cancel booking |
| **destinationController** | Get destinations, seed default data, fallback mode |
| **galleryController** | Get gallery, upload image, seed sample gallery |
| **searchController** | Global search across gallery, bookings, destinations |
| **contactController** | Save contact form submissions |

### 7.3 Middleware

| Middleware | File | Purpose |
|------------|------|---------|
| **verifyAuthToken** | `authMiddleware.js` | Validates JWT from `Authorization: Bearer <token>` header |

### 7.4 Fallback Mode

If MongoDB is not connected, the backend continues running and serves **fallback destination data** from `fallbackDestinations.js` so the frontend still works locally.

---

## 8. Database Design

### 8.1 User Collection

| Field | Type | Description |
|-------|------|-------------|
| fullName | String | User's full name |
| email | String | Unique email address |
| password | String | Hashed with bcrypt (salt rounds: 10) |
| createdAt / updatedAt | Date | Auto timestamps |

### 8.2 Booking Collection

| Field | Type | Description |
|-------|------|-------------|
| user | ObjectId (ref: User) | Booking owner |
| fullName | String | Traveler name |
| email | String | Contact email |
| phone | String | Phone number |
| destination | String | Selected destination |
| startDate | String | Trip start date |
| endDate | String | Trip end date |
| bikeType | String | e.g. Royal Enfield Classic 350 |
| travelers | Number | Number of travelers (min: 1) |
| specialRequest | String | Optional notes |
| paymentMethod | Enum | `upi`, `card`, `cod` |
| paymentStatus | Enum | `paid`, `pending` |
| transactionId | String | Razorpay payment ID |
| status | Enum | `booked`, `cancelled` |
| createdAt / updatedAt | Date | Auto timestamps |

### 8.3 Destination Collection

| Field | Type | Description |
|-------|------|-------------|
| name | String | Destination name |
| image | String | Image URL |
| description | String | Short description |
| region | String | State/region |
| tags | Array[String] | Search tags |

**Sample Destinations:** Leh Ladakh, Spiti Valley, Manali To Sarchu, Zanskar Valley, Khardung La, Goa Coastal Ride, and more.

### 8.4 Gallery Collection

| Field | Type | Description |
|-------|------|-------------|
| title | String | Image title |
| image | String | Image URL or file path |

### 8.5 Contact Collection

| Field | Type | Description |
|-------|------|-------------|
| name | String | Sender name |
| email | String | Sender email |
| message | String | Message content |

---

## 9. API Endpoints

### 9.1 Authentication — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/signup` | No | Register new user |
| POST | `/login` | No | Login and receive JWT |
| GET | `/profile` | Yes | Get logged-in user profile |

### 9.2 Bookings — `/api/bookings` (All routes require JWT)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all bookings for logged-in user |
| GET | `/:id` | Get single booking by ID |
| POST | `/` | Create booking (COD / direct) |
| POST | `/create-order` | Create Razorpay payment order |
| POST | `/verify-payment` | Verify payment & save booking |
| DELETE | `/:id` | Cancel a booking |

### 9.3 Destinations — `/api/destinations`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | List destinations (`?limit=12`) |
| POST | `/seed` | Seed default destinations |

### 9.4 Gallery — `/api/gallery`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all gallery items |
| POST | `/upload` | Upload gallery image |
| POST | `/seed` | Seed sample gallery data |

### 9.5 Search — `/api/search`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/?q=keyword` | Search gallery, bookings, destinations |

### 9.6 Contact — `/api/contact`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/` | Submit contact form |

---

## 10. Authentication & Security

| Feature | Implementation |
|---------|---------------|
| **Password Hashing** | bcryptjs with salt (10 rounds) before saving to DB |
| **JWT Token** | Signed with `JWT_SECRET`, expires in 7 days |
| **Protected Routes (Frontend)** | `ProtectedRoute` component checks `isAuthenticated` |
| **Protected Routes (Backend)** | `verifyAuthToken` middleware on booking routes |
| **Session Persistence** | JWT + user object stored in `localStorage` |
| **Authorization Header** | `Bearer <token>` sent with API requests |
| **Payment Verification** | HMAC SHA256 signature check using Razorpay secret |

---

## 11. Payment Integration

**Gateway:** Razorpay

| Step | Description |
|------|-------------|
| 1 | User selects payment method: UPI, Card, or COD |
| 2 | For UPI/Card: Backend creates Razorpay order |
| 3 | Razorpay checkout script loads on frontend |
| 4 | User completes payment in Razorpay popup |
| 5 | Backend verifies `razorpay_signature` using HMAC |
| 6 | Booking saved with `paymentStatus: paid` and `transactionId` |
| 7 | For COD: Booking saved directly with `paymentStatus: pending` |

**Required Keys:**
- Backend: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
- Frontend: `REACT_APP_RAZORPAY_KEY_ID`

---

## 12. Key Features

### 12.1 User Features
- User registration and login
- Browse destinations with images and descriptions
- Global search (destinations, gallery)
- Book bike tours with date, bike type, and traveler count
- Online payment via Razorpay (UPI / Card)
- Cash on Delivery (COD) option
- Personal dashboard to view all bookings
- Cancel bookings
- View individual booking details
- Contact form submission
- Help desk support page
- Travel blog and photo gallery

### 12.2 Technical Features
- Single Page Application (SPA) with React Router
- RESTful API architecture
- JWT-based authentication
- MongoDB with Mongoose ODM
- Responsive mobile-friendly UI (Tailwind CSS)
- SEO optimization (meta tags, Open Graph, Twitter cards)
- Fallback data when MongoDB is unavailable
- File upload support for gallery (Multer)
- Auto port detection for backend server

---

## 13. Environment Variables

### Frontend (`.env` in root)

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### Backend (`backend/.env`)

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_here
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

---

## 14. Installation & Setup

### Prerequisites
- Node.js (v16 or above recommended)
- npm
- MongoDB (local or MongoDB Atlas account)
- Razorpay test/live API keys (for payments)

### Step 1 — Clone Repository
```bash
git clone <repository-url>
cd travel-website
```

### Step 2 — Install Frontend Dependencies
```bash
npm install
```

### Step 3 — Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 4 — Configure Environment
- Copy `backend/.env.example` to `backend/.env`
- Add MongoDB URI, JWT secret, and Razorpay keys
- Create root `.env` with `REACT_APP_API_URL` and `REACT_APP_RAZORPAY_KEY_ID`

---

## 15. How to Run the Project

### Start Backend Server
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000` (or next available port)

### Start Frontend
```bash
# From project root
npm start
```
App opens at `http://localhost:3000`

### Production Build
```bash
npm run build
```
Creates optimized build in `/build` folder

---

## 16. Testing & Validation

| Test | Status / Tool |
|------|---------------|
| Frontend build | `npm run build` — verified successful |
| Backend server start | `node server.js` — connects to MongoDB |
| Unit tests (configured) | Jest + React Testing Library |
| Manual testing | Login, signup, booking, payment, dashboard |

---

## 17. Limitations & Future Scope

### Current Limitations
- Admin panel not implemented
- No email notification on booking/contact
- Blog content is static (not from database)
- Some image assets use external URLs
- No password reset / forgot password feature

### Future Enhancements
- Admin dashboard for managing bookings and users
- Email/SMS notifications (Nodemailer / Twilio)
- Dynamic blog CMS
- Reviews and ratings for destinations
- Real-time chat support
- Google Maps integration for routes
- Multi-language support (Hindi/English)
- Deploy on cloud (Vercel + Render/Railway)

---

## 18. Conclusion

**TravelGO** is a complete full-stack travel booking web application built using the **MERN stack**. It demonstrates real-world concepts including user authentication (JWT), REST API design, MongoDB database modeling, payment gateway integration (Razorpay), responsive UI design (React + Tailwind CSS), and protected routes for secure user actions.

The project successfully covers the entire flow from **user registration → destination exploration → booking → online payment → dashboard management**, making it suitable for academic submission, portfolio showcase, and further production development.

---

**Prepared for:** Project Report / Viva / Documentation  
**Project:** TravelGO — Bike Tours & Mountain Trips Website  
**Stack:** React.js + Node.js + Express.js + MongoDB + Razorpay + Tailwind CSS  

---

*End of Report*
