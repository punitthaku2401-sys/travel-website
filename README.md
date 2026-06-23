# TravelGO — Full Stack Travel & Bike Tour Booking Website

MERN stack travel website with user auth, Razorpay payments (₹1 advance), booking dashboard, and destination guides.

**Live repo:** [github.com/punitthaku2401-sys/travel-website](https://github.com/punitthaku2401-sys/travel-website)

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 19, React Router, Tailwind CSS, Razorpay Checkout |
| Backend | Node.js, Express, MongoDB, Mongoose, JWT, Razorpay |
| Payments | ₹1 advance via Razorpay (UPI/Card) + COD option |

---

## Local Setup

### 1. Clone & install

```bash
git clone https://github.com/punitthaku2401-sys/travel-website.git
cd travel-website
npm install
cd backend && npm install && cd ..
```

### 2. Environment variables

**Backend** — copy `backend/.env.example` to `backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=rzp_test_xxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLIENT_URL=http://localhost:3000
```

**Frontend** — copy `.env.example` to `.env` in project root:

```env
REACT_APP_API_URL=http://localhost:5000
```

### 3. Run locally

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## Live Deployment (Render — Free Tier)

This repo includes `render.yaml` for deploy of **backend + frontend**.

### Step 1 — Push to GitHub
```bash
git push origin main
```

### Step 2 — Deploy on Render
1. Go to [render.com](https://render.com) → **New** → **Blueprint**
2. Connect GitHub repo `travel-website`
3. Render creates two services from `render.yaml`:
   - **travelgo-backend** (Node API)
   - **travelgo-frontend** (React static site)

### Step 3 — Set environment variables on Render

**Backend (`travelgo-backend`):**

| Variable | Value |
|----------|-------|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Any long random string |
| `RAZORPAY_KEY_ID` | Razorpay test/live key |
| `RAZORPAY_KEY_SECRET` | Razorpay secret |
| `CLIENT_URL` | Frontend URL (e.g. `https://travelgo-frontend.onrender.com`) |

**Frontend (`travelgo-frontend`):**

| Variable | Value |
|----------|-------|
| `REACT_APP_API_URL` | Backend URL (e.g. `https://travelgo-backend.onrender.com`) |

> Redeploy frontend after setting `REACT_APP_API_URL` so the build picks it up.

---

## Project Structure

```
travel-website/
├── src/                 # React frontend
├── backend/             # Express API
├── public/              # Static assets
├── render.yaml          # Live deployment config
├── PROJECT_REPORT.md    # Full project documentation
└── package.json
```

---

## API Routes

| Route | Description |
|-------|-------------|
| `POST /api/auth/signup` | Register user |
| `POST /api/auth/login` | Login (JWT) |
| `GET /api/bookings` | User bookings (auth) |
| `POST /api/bookings/create-order` | Razorpay order (₹1 advance) |
| `POST /api/bookings/verify-payment` | Verify & save booking |
| `GET /api/destinations` | List destinations |
| `GET /api/health` | Server health check |

---

## Scripts

| Command | Location | Description |
|---------|----------|-------------|
| `npm start` | root | Start React dev server |
| `npm run build` | root | Production build |
| `npm run dev` | backend | Start API with nodemon |
| `npm start` | backend | Start API (production) |

---

## Author

**Punit Thakur** — TravelGO Project
