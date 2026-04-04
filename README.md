# AI Travel Planner

An AI-powered travel planning web app that helps users create and manage trip itineraries, collaborate through trip sharing, and receive AI-generated travel recommendations.

---

## Tech Stack

- **Vite + React** — functional components and hooks
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **React Router** for client-side routing
- **Firebase** (Auth + Firestore) — service shell only; initialized when env vars are present
- **DM Sans** loaded via `index.html`

---

## Features

### Feature 1 — Initial Scaffold ✅

Complete project foundation with no auth logic, Firestore reads/writes, or forms.

**Delivered:**

1. **Vite + React project** with ESLint configured
2. **Tailwind CSS v4** setup with a custom `brand` color palette and DM Sans font loaded in `index.html`
3. **Route tree** at `src/routes/AppRoutes.jsx` with path constants in `src/routes/paths.js`
   - Public: `/login`, `/signup`, `/share/:shareId`
   - Protected: `/dashboard`, `/trips/:tripId`, `/create-trip`, `/profile`
4. **Three layouts:**
   - `MainLayout` — sticky navbar + responsive sidebar (drawer on mobile, fixed rail on `lg+`)
   - `AuthLayout` — minimal header for login/signup pages
   - `SharedTripLayout` — minimal public header for shared trips
5. **Reusable components:** `PageContainer`, `PageHeader` in `src/components/common/`
6. **Placeholder pages** for all routes (heading + route name only, no logic)
7. **Firebase service layer** at `src/services/firebase/config.js`
   - Initializes only when `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID`, and `VITE_FIREBASE_APP_ID` are set
   - Exports `auth` and `db`; logs a clear console message if config is missing
   - Barrel export via `src/services/firebase/index.js`
8. **AI service placeholder** at `src/services/ai/index.js`
9. **Empty feature folders** with `.gitkeep`: `components/auth`, `dashboard`, `trip`, `itinerary`, `budget`, `chat`; `context/`, `hooks/`, `utils/`
10. **`.env.example`** with all required Firebase keys documented
11. **`.gitignore`** entry for `.env`

### Feature 2 — Authentication _(coming soon)_

Login and Signup forms with Firebase Email/Password and Google sign-in.

### Feature 3 — User Profile _(coming soon)_

Profile page with travel preferences and account settings.

### Feature 4 — Dashboard _(coming soon)_

Trip list display with status indicators and quick actions.

### Feature 5 — Create Trip _(coming soon)_

Trip creation form with destination, dates, interests, budget, and party size inputs.

### Feature 6 — Budget Tracker _(coming soon)_

Per-trip budget tracking and expense breakdown.

### Feature 7 — Trip Details _(coming soon)_

Full itinerary viewing with day-by-day breakdown.

### Feature 8 — AI Itinerary Generation _(coming soon)_

AI-generated itineraries based on trip inputs and user preferences.

### Feature 12 — Trip Chat Assistant _(coming soon)_

Trip-scoped AI chat for real-time travel Q&A.

### Feature 13 — Shared Trip View _(coming soon)_

Public shareable trip page for collaborators without an account.

---

## Project Structure

```
src/
├── components/
│   ├── auth/              # Feature 2
│   ├── budget/            # Feature 6
│   ├── chat/              # Feature 12
│   ├── common/            # PageContainer, PageHeader
│   ├── dashboard/         # Feature 4
│   ├── itinerary/         # Feature 8
│   ├── layout/            # MainLayout, AuthLayout, SharedTripLayout, Navbar, Sidebar
│   └── trip/              # Features 5 & 7
├── context/               # Global state (coming soon)
├── hooks/                 # Custom React hooks (coming soon)
├── pages/                 # One placeholder page per route
├── routes/                # AppRoutes.jsx, paths.js
├── services/
│   ├── firebase/          # config.js + index.js
│   └── ai/                # index.js (stub)
└── utils/                 # Shared utilities (coming soon)
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with Firestore enabled

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your Firebase credentials:

```bash
cp .env.example .env
```

Required:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
```

Optional:

```
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```
