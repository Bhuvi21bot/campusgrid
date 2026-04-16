# 🎓 CampusGrid — Full Stack Student Portal

A production-grade campus platform built with **Next.js 14**, **Node.js + Express**, **MongoDB**, and **Firebase Auth**.

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14 (App Router) + React 18 + TypeScript |
| **Styling** | Tailwind CSS (dark space-green theme) |
| **Charts** | Recharts (line, bar, radar, pie) |
| **Backend** | Node.js + Express (TypeScript) |
| **Database** | MongoDB + Mongoose ODM |
| **Auth** | Firebase Auth (Google, GitHub, Email) |
| **AI** | Anthropic Claude API |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Firebase project
- Anthropic API key

### 1. Frontend Setup

```bash
cd campusgrid-next
npm install
cp .env.example .env.local
# Fill in your values in .env.local
npm run dev
```

Frontend runs at **http://localhost:3000**

### 2. Backend Setup

```bash
cd campusgrid-next/backend
npm install
cp .env.example .env
# Fill in your values in .env
npm run dev
```

Backend runs at **http://localhost:5000**

### 3. Run Both Together

```bash
cd campusgrid-next
npm run dev:all   # runs frontend + backend concurrently
```

---

## 🔑 Environment Variables

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### Backend (`.env`)
```env
PORT=5000
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb+srv://...
FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
ANTHROPIC_API_KEY=sk-ant-...
```

---

## 📁 Project Structure

```
campusgrid-next/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # Home dashboard
│   │   ├── network/page.tsx    # Student network
│   │   ├── clubs/page.tsx      # Clubs & societies
│   │   ├── opportunities/page.tsx
│   │   ├── mentors/page.tsx    # Mentor connect
│   │   ├── dashboard/page.tsx  # Academic dashboard
│   │   ├── chatbot/page.tsx    # AI chatbot
│   │   ├── layout.tsx          # Root layout
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.tsx    # App shell
│   │   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   │   └── Topbar.tsx      # Top navigation bar
│   │   └── ui/
│   │       └── index.tsx       # Shared UI components
│   ├── lib/
│   │   ├── firebase.ts         # Firebase config
│   │   ├── auth-context.tsx    # Auth provider & hook
│   │   ├── api.ts              # Axios API client
│   │   ├── mock-data.ts        # Fallback mock data
│   │   └── utils.ts            # Utilities
│   └── types/index.ts          # TypeScript types
│
└── backend/
    └── src/
        ├── index.ts            # Express server entry
        ├── models/index.ts     # MongoDB/Mongoose models
        ├── middleware/auth.ts  # Firebase auth middleware
        ├── routes/
        │   ├── students.ts
        │   ├── clubs.ts
        │   ├── opportunities.ts
        │   ├── mentors.ts
        │   ├── dashboard.ts
        │   ├── revaluation.ts
        │   └── chat.ts         # AI chat proxy
        └── mock-data.ts        # Dev fallback data
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| POST | `/api/students/:id/connect` | Send connection request |
| GET | `/api/clubs` | Get all clubs |
| POST | `/api/clubs/:id/join` | Apply to join a club |
| GET | `/api/opportunities` | Get all opportunities |
| POST | `/api/opportunities/:id/apply` | Apply to opportunity |
| GET | `/api/mentors` | Get all mentors |
| POST | `/api/mentors/:id/connect` | Connect with mentor |
| GET | `/api/dashboard/academics` | Get academic data |
| GET | `/api/revaluation` | Get revaluation requests |
| POST | `/api/revaluation` | Submit revaluation request |
| POST | `/api/chat` | AI chat proxy |

---

## 🎨 Design System

**Colors:**
- Background: `#070d12` (deep space black)
- Surface: `#0d1a24` (card background)
- Primary: `#22c55e` (green)
- Muted text: `#6b8a9e`

**Fonts:**
- Headings: **Syne** (extrabold)
- Body: **Inter**

**Animated background:** Multi-layer radial gradients (green, blue, violet)

---

## 📦 Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication → Google, GitHub, Email/Password
3. Copy config to `.env.local`
4. For backend: Download service account JSON → paste as one-line string in `FIREBASE_SERVICE_ACCOUNT`

## 🍃 MongoDB Setup

1. Create cluster at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create database user + get connection string
3. Add to backend `.env` as `MONGODB_URI`

> **Note:** The app works perfectly without MongoDB — it uses comprehensive mock data as fallback.
