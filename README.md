# ECEA — NIT Andhra Pradesh (Public Web Platform)

Official public-facing web application for the **Electronics and Communication Engineering Association (ECEA)**, Department of Electronics and Communication Engineering, **National Institute of Technology, Andhra Pradesh**.

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and the **Firebase Modular SDK**, this application delivers an institutional, responsive experience with real-time Firebase integration and persistent Light/Dark theming.

---

## Key Features

- **Institutional Branding & Navigation:** Two-tier header featuring NIT Andhra Pradesh & ECEA branding, click-controlled desktop dropdown menus, Font Awesome & Lucide iconography, and a responsive full-height mobile drawer.
- **Complete Light & Dark Theme System:** Defaults to Light Mode with user-selectable Light / Dark / System theme persistence via `localStorage` and flash-free initialization.
- **Themed Dynamic Backgrounds & Route Transitions:** Gentle aurora/bokeh backdrop in Light Mode, constellation network in Dark Mode, and an animated ECEA logo transition loader for page changes.
- **Realtime Firebase Integration:** Live subscriptions to Firebase Realtime Database for upcoming/past events, event registrations, announcements, recent portal updates, faculty directory, faculty advisors, association members, projects, gallery albums, The ECE Herald newsletters, lab component inventory, component requests, forms, resources, and suggestions.
- **Interactive Media Viewers:** Smart Google Drive/Storage media fallback loader, paginated newsletter reader (`20` issues per page) with inline preview modal, and a keyboard/touch-friendly full-screen Gallery Lightbox.
- **Validated Forms & Lab Workflows:** Client-side schema validation powered by `React Hook Form` and `Zod` for Event Registrations, Lab Component Requests, and Suggestions.
- **Mobile-First Layouts:** Responsive grids, overflow-safe cards, and mobile-friendly card views for Lab Component Inventory (`ID`, `Name`, `Total Stock`, `Issued`, `Available`, `Status`).
- **Legacy URL Compatibility:** Automatic clean redirects from legacy `*.html` URLs to modern React Router paths.

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | React 19, TypeScript (~5.8), Vite 6 |
| **Styling & UI** | Tailwind CSS v4, Radix UI (`Dialog`, `Slot`), `class-variance-authority`, `clsx`, `tailwind-merge` |
| **Animations** | Framer Motion 12 (with `prefers-reduced-motion` support) |
| **Routing** | React Router v7 (lazy-loaded route chunks) |
| **Forms & Validation** | React Hook Form, `@hookform/resolvers`, Zod |
| **Icons & Typography** | Lucide React, Font Awesome Free, Inter, Manrope, Orbitron |
| **Backend Services** | Firebase Modular SDK v11 (Realtime Database) |

---

## Public Routes

| Category | Routes |
| :--- | :--- |
| **Home** | `/` |
| **Services** | `/components`, `/components/request`, `/suggestions`, `/events/register` |
| **Resources** | `/downloads`, `/forms`, `/resources`, `/gallery`, `/notifications` |
| **People & Projects** | `/faculty`, `/projects` |
| **Association** | `/about/association`, `/association`, `/faculty-advisors` |
| **The ECE Herald** | `/about/herald`, `/herald/team`, `/herald/newsletters` |
| **Events** | `/events`, `/events/register` |
| **About** | `/about/institute`, `/about/department`, `/about/association`, `/about/herald`, `/developer` |
| **Fallback** | `*` (Custom animated 404 page) |

---

## Project Structure

```text
web/
├── public/
│   └── assets/                  # Institutional logos, banners, and default visuals
├── scripts/
│   └── prepare-hosting.mjs      # Staging helper for combining dist/ with local portal hosting
├── src/
│   ├── components/
│   │   ├── common/              # Motion primitives, SmartMediaImage, modals, loaders, empty states
│   │   ├── layout/              # Footer & page chrome
│   │   ├── navigation/          # Navbar, mobile drawer, ThemeToggle
│   │   └── ui/                  # Reusable UI primitives (Button, Badge, Card, Dialog, Input, etc.)
│   ├── contexts/                # ThemeContext provider
│   ├── hooks/                   # Realtime database hooks (useRtdb) and SEO metadata (usePageMeta)
│   ├── layouts/                 # PublicLayout shell
│   ├── pages/                   # Feature-grouped lazy-loaded page modules
│   ├── routes/                  # AppRoutes + legacy .html redirects
│   ├── services/firebase/       # Firebase app initialization & Realtime Database service layer
│   ├── styles/                  # Tailwind v4 global theme CSS & typography tokens
│   ├── types/                   # TypeScript interfaces for RTDB entities
│   ├── utils/                   # Date, Drive URL normalization, and sorting helpers
│   ├── App.tsx
│   └── main.tsx
├── .env.example                 # Firebase environment variable template
├── .gitignore                   # Excludes node_modules, dist, logs, and .env secrets
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18`
- **npm** `>= 9`

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Firebase project configuration:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Required variables in `.env`:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

> **Security Note:** `.env` and `.env.*` (except `.env.example`) are listed in `.gitignore` so your Firebase configuration keys are never committed to GitHub. Never store Firebase Admin SDK service-account private keys in the frontend repository.

### 3. Run Development Server

```bash
npm run dev
```

Vite starts the local dev server (default: `http://localhost:5173`).

### 4. Type-Check & Build for Production

```bash
npm run build
```

Outputs optimized static assets to `dist/` (`tsc -b && vite build`).

### 5. Preview Production Build Locally

```bash
npm run preview
```

---

## Firebase Hosting Staging Note

`npm run deploy:prepare` executes `npm run build && node scripts/prepare-hosting.mjs`. That helper script is intended for local combined deployment where the separate institutional administrative portal exists in a sibling `../public/portal` folder; it is not required for standalone development or building of this React frontend.

---

## Author

**SHAIK LALSA**  
Creator & Portal Developer  
B.Tech in Electronics & Communication Engineering (2023–2027)  
National Institute of Technology, Andhra Pradesh  
- LinkedIn: [in.linkedin.com/in/lalsashaik](https://in.linkedin.com/in/lalsashaik)  
- Twitter: [@lalsashaik](https://twitter.com/lalsashaik)  
- Email: `623174@nitandhra.ac.in`
