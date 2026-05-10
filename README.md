# 🌍 Traveloop — AI-Powered Travel Planning Platform

> *Built for Odoo x Parul University Hackathon 2026*  
> **Team**: Yash Ashok Goti (Lead), Khushi Tiwari, Vinit Vishwakarma and Satyam Patel

---

## 🚀 What is Traveloop?

Traveloop closes the **execution gap** in travel planning using the Loop model:

**Dream → AI Plan → Budget Scenarios → Agency Marketplace → Execute**

Most travel apps stop at inspiration. Traveloop takes you all the way to booking — with AI generating your itinerary and verified agencies competing for your trip.

---

## ✨ Features

- 🤖 **AI Itinerary Builder** — Describe your trip in natural language, get a full day-wise plan in seconds
- ⚖️ **3-Scenario Budgeting** — Backpacker / Balanced / Splurge toggles with instant cost recalculation
- 🏢 **Agency Marketplace** — Send your AI itinerary to verified agencies and receive itemized quotes
- 🔗 **Public Trip Sharing** — Share trips via unique link, no login required for viewers
- 📊 **Budget Analytics** — Pie charts and bar charts breaking down spend by category

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React (CRA) + Tailwind CSS + Recharts |
| Backend | Node.js + Express |
| Database | PostgreSQL (7 tables) |
| AI | Anthropic Claude (claude-3-5-sonnet) |
| Auth | JWT + bcrypt |

---

## 📦 Project Structure

```
Traveloop/
├── client/          # React frontend
│   └── src/
│       ├── pages/   # 9 page components
│       ├── context/ # AuthContext
│       └── api/     # Axios instance
└── server/          # Express backend
    ├── controllers/ # Auth, Trips, Itinerary, Agencies
    ├── routes/      # API routes
    ├── middleware/  # JWT auth
    └── schema.sql   # PostgreSQL schema
```

---

## ⚙️ Setup & Run

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Anthropic API Key

### 1. Database Setup
```bash
psql -U postgres -c "CREATE DATABASE traveloop;"
psql -U postgres -d traveloop -f server/schema.sql
```

### 2. Backend
```bash
cd server
cp .env.example .env   # Fill in your credentials
npm install
node index.js
```

### 3. Frontend
```bash
cd client
npm install
npm start
```

App runs at `http://localhost:3000`

---

## 🔑 Environment Variables

Create `server/.env`:
```
PORT=5000
DATABASE_URL=postgresql://postgres:PASSWORD@localhost:5432/traveloop
DB_HOST=localhost
DB_PORT=5432
DB_NAME=traveloop
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret
ANTHROPIC_API_KEY=sk-ant-api03-...
CLIENT_URL=http://localhost:3000
```

---

## 🎯 Demo Flow

1. Sign up / Login
2. Click **"Start Planning"**
3. Enter budget, travelers, days
4. Describe your dream trip
5. AI generates full itinerary with 3 budget scenarios
6. Save trip → View budget breakdown charts
7. Click **"Find Agency"** → Send itinerary → Get instant quote
8. Share trip via public link

---

*This isn't a hackathon submission. It's a seed-stage startup pitch dressed as one.*
