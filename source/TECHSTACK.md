# NeonWave — Tech Stack Document

## Overview
Self-hosted music streaming app. Backend proxies YouTube Music search + audio streams. Frontend is a full 3D Three.js experience built on React.

---

## Backend

| Layer | Choice | Reason |
|-------|--------|--------|
| Runtime | Node.js v25 | Already installed on dev machine |
| Framework | Express.js | Lightweight, easy HTTP 206 streaming |
| Language | TypeScript | Type safety, better DX |
| Search | ytmusicapi (Python) | Best no-auth YT Music search library |
| Audio extraction | yt-dlp (Homebrew) | Most maintained yt-dlp fork, audio URL extraction |
| Transcoding | ffmpeg (Homebrew) | Audio format handling |
| Python bridge | Node.js `child_process.spawn` | Subprocess call to Python script |
| Streaming | HTTP 206 Partial Content | Native browser audio seeking support |

### Backend Dependencies
```json
{
  "express": "latest",
  "typescript": "latest",
  "ts-node": "latest",
  "nodemon": "latest",
  "@types/express": "latest",
  "@types/node": "latest",
  "cors": "latest",
  "dotenv": "latest"
}
```

### Python Dependencies
```
ytmusicapi
```
Install: `pip3 install ytmusicapi`

---

## Frontend

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | React 18 | Ecosystem, React Three Fiber compatibility |
| Build tool | Vite | Fast HMR, ESM-first |
| Language | JavaScript (JSX) | Faster MVP iteration |
| Styling | Tailwind CSS | Utility-first, works with glassmorphism |
| State | Zustand | Minimal, no boilerplate, persists audio instance |
| Routing | React Router v6 | Standard SPA routing |
| 3D Engine | Three.js + React Three Fiber | Industry standard 3D for React |
| 3D Helpers | Drei | Html portals, OrbitControls, useTexture, etc. |
| Postprocessing | @react-three/postprocessing | Bloom, ChromaticAberration, Vignette |
| Animation | @react-spring/three + @react-spring/web | Physics springs for 3D + DOM |
| Icons | lucide-react | Clean, consistent icon set |

### Frontend npm Install Commands
```bash
# Core
npm create vite@latest frontend -- --template react
cd frontend

# Three.js ecosystem
npm install three @react-three/fiber @react-three/drei
npm install @react-three/postprocessing
npm install @react-spring/three @react-spring/web

# App
npm install zustand react-router-dom lucide-react

# Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## Audio Pipeline

```
User types query
  → 400ms debounce
  → GET /api/search?q=query
  → Express searchController
  → spawn Python: ytmusic_search.py
  → ytmusicapi (no-auth mode)
  → returns JSON: [{ videoId, title, artist, album, duration, coverUrl }]
  → Frontend renders TrackCard3D meshes

User clicks track
  → Camera dolly-zoom toward card
  → GET /api/stream/:videoId
  → Express streamController
  → yt-dlp --get-url (extract best audio URL)
  → Express proxies with HTTP 206 + Range header forwarding
  → Zustand: audio.src = streamUrl, audio.play()
  → Web Audio API AnalyserNode receives signal
  → AudioVisualizer reads frequencyData every frame
```

---

## Web Audio API Setup
```javascript
// In usePlayerStore.js — initialized once
const audioCtx = new (window.AudioContext || window.webkitAudioContext)()
const analyser = audioCtx.createAnalyser()
analyser.fftSize = 256
const source = audioCtx.createMediaElementSource(audioInstance)
source.connect(analyser)
analyser.connect(audioCtx.destination)
// analyser exported → AudioVisualizer.jsx reads frequencyData each frame
```

---

## Infrastructure

| Concern | Tool |
|---------|------|
| Database (post-MVP) | PostgreSQL 15 via Docker on port 5433 |
| Container | Docker + docker-compose |
| Dev process mgmt | nodemon (backend), Vite dev server (frontend) |
| Environment vars | dotenv (.env in backend/) |

---

## Dev Tools

| Tool | Purpose |
|------|---------|
| ESLint | Code linting |
| Prettier | Code formatting |
| TypeScript | Backend type safety |
| nodemon | Backend auto-reload on file change |
| Vite HMR | Frontend instant hot reload |

---

## CI/CD (Post-MVP)
- GitHub Actions for lint + build checks on PRs
- No deployment automation in MVP (self-hosted, run locally)
- CodeRabbit for automated PR code review

---

## Security & Quality (Post-MVP)
- Dependabot for dependency alerts
- Snyk for vulnerability scanning
- Rate limiting on /api/stream to prevent abuse
- CORS restricted to localhost in MVP

---

## System Requirements
- macOS Sonoma, Apple Silicon (M-series)
- Node.js v25
- Homebrew
- Python 3 (installed via Homebrew)
- Docker Desktop
- 8GB+ RAM recommended (Three.js + yt-dlp + Node)

---

## Deployment Policy (MVP)
Run locally only:
```
Terminal 1: cd backend && npm run dev
Terminal 2: cd frontend && npm run dev
Browser: http://localhost:5173
```