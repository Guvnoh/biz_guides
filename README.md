# BizGuides

**Start Small. Win Big.** — A Nigerian business education platform that provides actionable, step-by-step guides for aspiring entrepreneurs.

Empower users with premium business roadmaps — from Indomie wholesale to mini importation — monetized via Paystack with a free preview, paid full-content model.

---

## Features

- **Premium Business Guides** — Each guide has free overview content and paid full content (supplier lists, negotiation scripts, calculators, templates)
- **Paystack Payments** — Unlock full guides via Nigeria's leading payment gateway
- **Community Q&A Forum** — Users ask questions and reply about specific businesses
- **Onboarding Flow** — New users select business interests and receive a free guide
- **Rating System** — Rate guides 1–5 stars
- **Admin Dashboard** — Create, edit, and delete guides
- **Phone + Email Auth** — OTP-based signup with JWT session management
- **Responsive Design** — Mobile-first with bottom tab navigation on small screens

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite 5, React Router v6 |
| **Backend** | Node.js, Express 4, TypeScript |
| **Database** | MongoDB + Mongoose ODM (MongoDB Atlas) |
| **Auth** | JWT, bcryptjs |
| **Payments** | Paystack Inline |
| **Fonts** | Sora (headings), Inter (body) |

---

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB instance (local or Atlas)
- Paystack test/live keys

### Installation

```bash
# Clone the repo
git clone https://github.com/<your-username>/bizguides.git
cd bizguides

# Install all dependencies
npm install
npm install --prefix client
npm install --prefix server

# Set up environment variables
```

### Environment Variables

**`server/.env`**

```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/bizguides
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
PORT=5000
```

**`client/.env`**

```env
VITE_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Seed Database & Run

```bash
npm run seed      # Populate MongoDB with guides, Q&A data, and admin user
npm run dev       # Start both client (Vite :5173) and server (Express :5000)
```

The client proxies `/api` requests to the server, so all API calls work seamlessly in development.

**Default admin login:** `admin@bizguides.ng` / `admin123`

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start client & server concurrently in dev mode |
| `npm run dev:client` | Start Vite dev server only |
| `npm run dev:server` | Start Express server only (with hot reload via tsx) |
| `npm run build:client` | Build client for production |
| `npm run build:server` | Compile server TypeScript to `dist/` |
| `npm run seed` | Seed MongoDB with initial data and admin user |

---

## API Overview

Base URL: `http://localhost:5000/api`

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/send-otp` | — | Send OTP for registration |
| POST | `/auth/signup` | — | Register new user (name, phone, password, OTP) |
| POST | `/auth/login` | — | Login, returns JWT |
| GET | `/auth/me` | Token | Get current user profile |
| POST | `/auth/onboard` | Token | Select business interests, get free guide |
| POST | `/auth/change-password` | Token | Change password |

### Guides
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/guides` | — | List all guides (free content only) |
| GET | `/guides/:id` | Optional | Get guide; full content included if unlocked |
| POST | `/guides` | Admin | Create guide |
| PUT | `/guides/:id` | Admin | Update guide |
| DELETE | `/guides/:id` | Admin | Delete guide |
| POST | `/guides/:id/unlock` | Token | Unlock guide after Paystack payment |
| POST | `/guides/:id/rate` | — | Rate guide (1–5) |

### Q&A
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/qa` | — | List all Q&A items |
| POST | `/qa` | — | Submit question |
| POST | `/qa/:id/reply` | — | Reply to question |
| DELETE | `/qa/:qaId` | Admin | Delete question |
| DELETE | `/qa/:qaId/reply/:index` | Admin | Delete reply |

---

## Project Structure

```
bizguides/
├── package.json               # Root orchestrator (concurrently for dev)
├── client/                    # React SPA
│   ├── src/
│   │   ├── App.tsx            # Router + layout
│   │   ├── api.ts             # API client
│   │   ├── index.css          # Global styles
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Route-level page components
│   │   └── data/              # Static fallback data
│   └── .env                   # VITE_PAYSTACK_PUBLIC_KEY
└── server/                    # Express API
    ├── src/
    │   ├── index.ts           # App bootstrap + MongoDB connection
    │   ├── seed.ts            # Database seeder
    │   ├── middleware.ts      # JWT auth middleware
    │   ├── models/            # Mongoose schemas
    │   └── routes/            # Auth, Guides, Q&A routes
    └── .env                   # MONGO_URI, PAYSTACK_SECRET_KEY, PORT
```

---

## License

MIT
