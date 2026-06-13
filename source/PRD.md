# NeonWave — Product Requirements Document

## Elevator Pitch
NeonWave is a self-hosted personal music streaming web app that searches YouTube Music and streams audio, wrapped in a stunning Three.js 3D environment with glassmorphism UI.

---

## Goals

**Business goals:**
- Provide a fully self-hosted, ad-free music streaming experience with no subscription fees
- Serve as a showcase project demonstrating advanced Three.js + React integration

**User goals:**
- Search and stream any song instantly via YouTube Music
- Enjoy a visually immersive, reactive audio experience
- Control playback from a beautiful, intuitive bottom player

---

## Primary User Persona
**"The Aesthetic Dev"** — A developer or power user who self-hosts tools, values beautiful UI, and wants a personal music player that feels premium. Runs it on a local machine or home server. Not a casual user — comfortable with terminal setup.

---

## MVP Features (Priority 1 → 5)

| # | Feature | Priority |
|---|---------|----------|
| 1 | YouTube Music search via ytmusicapi | P1 |
| 2 | Audio streaming via yt-dlp (HTTP 206 proxy) | P1 |
| 3 | Three.js 3D scene with particle field + postprocessing | P2 |
| 4 | Real-time audio visualizer (liquid orb reacting to Web Audio API) | P2 |
| 5 | 3D hoverable track cards with glassmorphism | P3 |
| 6 | Glassmorphism bottom player with SVG wave progress bar | P3 |
| 7 | Zustand global state for player + analyser | P4 |
| 8 | Camera animations (intro dolly, track-change shake) | P4 |
| 9 | Docker PostgreSQL setup (wired in post-MVP) | P5 |
| 10 | Library page | P5 |

---

## Success Metrics
- Search returns results in < 2 seconds
- Audio begins streaming in < 3 seconds of clicking a track
- 60fps Three.js scene on a modern MacBook (M-series)
- Zero external auth required — works offline after setup

---

## Non-Goals / Constraints
- No user accounts or multi-user support in MVP
- No playlist persistence (post-MVP via PostgreSQL)
- No mobile responsive layout in MVP (desktop-first)
- Budget: $0 — fully free/open-source toolchain
- Must run on Apple Silicon macOS Sonoma