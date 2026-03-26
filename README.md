# Skill Scout AI — AI-Powered Skill Gap Analyzer

> Upload your resume or paste your skills. Get instant AI-powered skill gap analysis with personalized learning paths for your dream tech role.

---

## Features

- **150+ Industry Skills** tracked across 9 technology domains
- **8 Target Roles** — Full-Stack Dev, Frontend, Backend, Data Scientist, AI/ML Engineer, DevOps, Mobile Dev, Cybersecurity Analyst
- **Cosine Similarity Scoring** — Overall industry match + Role-specific fit
- **Skill Strength Assessment** — Beginner / Intermediate / Advanced estimation
- **Personalized Learning Paths** — 35+ curated courses from Coursera, Udemy, fast.ai & more
- **AI Suggestions** — Context-aware improvement tips
- **100% Client-Side** — No data leaves your browser

---

## Prerequisites

Make sure you have these installed on your machine:

- **Node.js** — v18 or higher → [Download](https://nodejs.org/)
- **npm** — v9 or higher (comes with Node.js)

To verify, open a terminal and run:

```bash
node -v
npm -v
```

---

## How to Run

### 1. Clone / Extract the project

If you downloaded as a ZIP, extract it. Then open a terminal in the project folder:

```bash
cd skill-scout-ai-main
```

### 2. Install dependencies

```bash
npm install
```

This will download all required packages (~240 MB). Wait for it to finish.

### 3. Start the development server

```bash
npm run dev
```

### 4. Open in browser

Once you see the message:

```
VITE v5.4.19  ready in 250 ms

➜  Local:   http://localhost:8080/
➜  Network: http://192.168.x.x:8080/
```

Open **http://localhost:8080/** in your browser.

---

## Project Structure

```
skill-scout-ai-main/
├── public/               # Static assets (favicon, robots.txt)
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── FileUploadZone.tsx
│   │   ├── MatchScoreRing.tsx
│   │   ├── SkillResultsPanel.tsx
│   │   └── ui/           # shadcn/ui component library (49 components)
│   ├── hooks/            # Custom React hooks
│   ├── lib/
│   │   ├── skillAnalyzer.ts   # Core AI analysis engine
│   │   └── utils.ts
│   ├── pages/
│   │   ├── Landing.tsx   # Landing page (/)
│   │   ├── Analyze.tsx   # Analyzer page (/analyze)
│   │   └── NotFound.tsx  # 404 page
│   ├── App.tsx           # Root component with routing
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles & Tailwind config
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 8080 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test` | Run unit tests with Vitest |
| `npm run lint` | Run ESLint checks |

---

## Tech Stack

| Technology | Version |
|-----------|---------|
| React | 18.3.1 |
| TypeScript | 5.8.3 |
| Vite | 5.4.19 |
| Tailwind CSS | 3.4.17 |
| shadcn/ui | Latest |
| React Router | 6.30.1 |
| Lucide Icons | 0.462.0 |

---

## Notes

- **No backend required** — everything runs in the browser
- **No API keys needed** — no external services
- **No database** — all data is in-memory
- **Privacy safe** — your resume never leaves your machine
