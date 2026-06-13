# NeonWave — TODO.md
> Generated from PRD + DESIGN + TECHSTACK docs. Work one task at a time.
> Status: [ ] = todo | [x] = done | [~] = in progress

---

## PHASE 0 — Environment Setup

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-001 | Install Python via Homebrew | `python3 --version` works in terminal | 5 min |
| T-002 | Install yt-dlp via Homebrew | `yt-dlp --version` works | 5 min |
| T-003 | Install ffmpeg via Homebrew | `ffmpeg -version` works | 5 min |
| T-004 | Install Docker Desktop | Docker Desktop running, `docker --version` works | 10 min |
| T-005 | Create docker-compose.yml with PostgreSQL 15 on port 5433 | `docker compose up -d` starts postgres container | 10 min |
| T-006 | Verify postgres container running | `docker ps` shows neonwave-db running | 2 min |
| T-007 | Install ytmusicapi Python package | `pip3 show ytmusicapi` returns info | 5 min |
| T-008 | Create .gitignore at project root | Ignores node_modules, .env, __pycache__, dist | 5 min |
| T-009 | Run `git init` at NeonWave root | `.git` folder exists | 2 min |

---

## PHASE 1 — Backend

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-010 | Create backend/package.json with all dependencies listed | File exists, `npm install` completes without errors | 10 min |
| T-011 | Create backend/tsconfig.json | TypeScript compiles without errors | 5 min |
| T-012 | Create backend/.env with PORT, CORS_ORIGIN | .env file exists, values load correctly | 5 min |
| T-013 | Create backend/src/server.ts — Express app, CORS, JSON middleware, routes mounted | Server starts on port 3001, GET / returns 200 | 20 min |
| T-014 | Create backend/src/routes/searchRoutes.ts | GET /api/search?q=test routes to controller | 10 min |
| T-015 | Create backend/src/routes/streamRoutes.ts | GET /api/stream/:videoId routes to controller | 10 min |
| T-016 | Create backend/src/scripts/ytmusic_search.py | Accepts query arg, returns JSON array of tracks via ytmusicapi | 20 min |
| T-017 | Create backend/src/controllers/searchController.ts | Spawns Python subprocess, parses JSON, returns track array | 25 min |
| T-018 | Test search endpoint manually | `curl "http://localhost:3001/api/search?q=tame+impala"` returns track array | 10 min |
| T-019 | Create backend/src/controllers/streamController.ts — yt-dlp --get-url | Returns audio URL for valid videoId | 20 min |
| T-020 | Add HTTP 206 partial content proxy in streamController | Browser `<audio>` element can seek within stream | 30 min |
| T-021 | Test stream endpoint manually | `curl http://localhost:3001/api/stream/VIDEO_ID` returns audio data | 10 min |
| T-022 | Add error handling to searchController (Python fail, no results) | Returns 500 with error message on failure | 10 min |
| T-023 | Add error handling to streamController (yt-dlp fail, invalid ID) | Returns 404/500 with error message | 10 min |
| T-024 | Add request logging middleware to server.ts | Every request logged with method + path + status | 10 min |
| T-025 | Add nodemon script to backend/package.json | `npm run dev` auto-restarts on file change | 5 min |

---

## PHASE 2 — Three.js Scene Foundation

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-026 | Scaffold frontend with Vite + React template | `npm run dev` serves app at localhost:5173 | 10 min |
| T-027 | Install all frontend npm packages (three, fiber, drei, postprocessing, spring, zustand, router, lucide, tailwind) | No install errors, imports resolve | 15 min |
| T-028 | Configure tailwind.config.js with NeonWave color tokens | Tailwind classes for neon colors available | 10 min |
| T-029 | Create frontend/src/index.css with global styles + Google Fonts Inter import | Inter font loads, background #080810 applied | 10 min |
| T-030 | Create frontend/src/three/Scene.jsx — full-viewport Canvas | Black canvas fills entire viewport, no scroll | 20 min |
| T-031 | Add EffectComposer to Scene.jsx with Bloom (luminanceThreshold:0.3, intensity:1.8) | Bright objects have bloom glow | 15 min |
| T-032 | Add ChromaticAberration (offset:0.002) to EffectComposer | Subtle color fringe on bright edges | 10 min |
| T-033 | Add Vignette to EffectComposer | Dark vignette at viewport edges | 10 min |
| T-034 | Add OrbitControls to Scene — damped, maxPolarAngle:85° | User can orbit camera, no going underground | 10 min |
| T-035 | Create frontend/src/three/ParticleField.jsx — 3000 points | Particle field visible, floating in navy/purple/pink | 30 min |
| T-036 | Add Perlin noise displacement to ParticleField each frame | Particles drift organically, not in straight lines | 20 min |
| T-037 | Add two SpotLights (pink + cyan) to Scene with slow sweeping animation | Neon light beams sweep left-right across scene | 20 min |
| T-038 | Add ambient glow sphere — large, deep purple, low opacity | Soft purple ambient light visible behind everything | 15 min |
| T-039 | Implement cinematic intro camera animation — z:200 → z:60 over 3s | On page load, camera dollies in smoothly | 20 min |
| T-040 | Create orb.vert.glsl — vertex displacement shader skeleton | Shader compiles without errors | 15 min |
| T-041 | Create orb.frag.glsl — iridescent color shader skeleton | Shader compiles, shows color | 15 min |

---

## PHASE 3 — Audio Visualizer

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-042 | Create AudioVisualizer.jsx — SphereGeometry(2, 128, 128) | Sphere visible in scene center | 15 min |
| T-043 | Apply MeshPhysicalMaterial — transmission:1, roughness:0.05, metalness:0.1, iridescence:1.5 | Sphere looks like a liquid soap bubble / holographic orb | 20 min |
| T-044 | Wire orb.vert.glsl vertex shader to sphere | Shader applied to sphere geometry | 20 min |
| T-045 | Read AnalyserNode frequencyData in useFrame loop | Console.log shows changing frequency values during playback | 15 min |
| T-046 | Displace sphere vertices using frequencyData in shader | Orb surface pulses and breathes in sync with audio | 30 min |
| T-047 | Add idle breathing animation when paused | Orb gently expands/contracts with sine wave when paused | 15 min |
| T-048 | Add wireframe IcosahedronGeometry shown when no track loaded | Rotating wireframe visible before any track is selected | 15 min |
| T-049 | Add 3 orbiting TorusGeometry rings — pink/cyan/purple | Three rings orbit the orb at different speeds and tilts | 20 min |
| T-050 | Animate rings in useFrame — different rotation speeds per ring | Each ring rotates independently, looks dynamic | 10 min |

---

## PHASE 4 — 3D Track Cards

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-051 | Create TrackCard3D.jsx — PlaneGeometry mesh | Flat card plane visible in scene | 15 min |
| T-052 | Load cover art as texture via useTexture | Album art displayed on card surface | 15 min |
| T-053 | Add glass panel behind card info — MeshPhysicalMaterial transmission:0.9 | Frosted glass effect behind track title/artist | 20 min |
| T-054 | Implement 3D tilt on hover — mouse position → X/Y rotation max 15° | Card tilts toward cursor on hover | 25 min |
| T-055 | Implement Z-lift on hover — card moves forward +20 units | Card pops toward camera on hover | 10 min |
| T-056 | Add neon rim glow on hover — pointLight near card | Neon glow intensifies around card edges on hover | 15 min |
| T-057 | Add @react-spring/three spring animation to tilt/lift | Tilt and lift animate smoothly, not snapping | 15 min |
| T-058 | Layout track cards in curved arc grid (4 per row) | Cards arranged in slight cinema-screen curve | 20 min |
| T-059 | Implement camera dolly-zoom on card click | Camera moves toward clicked card before playback starts | 20 min |
| T-060 | Add Html portal inside TrackCard3D for track text info | Title, artist, duration readable on card | 15 min |

---

## PHASE 5 — Zustand Store + Web Audio API

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-061 | Create frontend/src/store/usePlayerStore.js | Store importable, no errors | 10 min |
| T-062 | Create singleton HTMLAudioElement in store | One audio element persists across component renders | 10 min |
| T-063 | Initialize AudioContext + AnalyserNode (fftSize:256) in store | audioCtx created, analyser connected | 15 min |
| T-064 | Connect audio element to AnalyserNode via createMediaElementSource | Source → analyser → destination chain established | 10 min |
| T-065 | Export analyser from store so AudioVisualizer can read it | AudioVisualizer imports analyser, reads frequencyData | 10 min |
| T-066 | Add currentTrack state (videoId, title, artist, album, coverUrl, duration) | Track info stored, accessible across components | 10 min |
| T-067 | Add isPlaying state + play/pause actions | play() and pause() control audio element + update state | 15 min |
| T-068 | Add setTrack action — sets audio.src to stream URL, calls play() | Clicking a card triggers audio playback | 15 min |
| T-069 | Add volume state + setVolume action | Volume slider changes audio.volume | 10 min |
| T-070 | Add progress state — currentTime / duration, updated via timeupdate event | Progress bar shows current playback position | 15 min |
| T-071 | Add seek action — sets audio.currentTime | Clicking progress bar seeks audio | 10 min |
| T-072 | Handle AudioContext resume on user gesture (browser autoplay policy) | Audio plays after first user click, no console errors | 15 min |

---

## PHASE 6 — React App Shell

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-073 | Create frontend/src/main.jsx — ReactDOM.createRoot, React Router BrowserRouter | App mounts without errors | 10 min |
| T-074 | Create frontend/src/App.jsx — routes: / → Home, /library → Library | Navigation between routes works | 10 min |
| T-075 | Create frontend/src/components/Layout.jsx — wraps Scene + Html overlays | Canvas fills viewport, UI overlays positioned correctly | 15 min |
| T-076 | Create frontend/src/components/Sidebar.jsx — glassmorphism panel | Sidebar visible, glassmorphism CSS applied | 20 min |
| T-077 | Add nav links to Sidebar — Home, Library, with lucide icons | Clicking links navigates to correct routes | 10 min |
| T-078 | Add neon underline slide-in animation to Sidebar links | Hover shows neon pink underline sliding from left | 15 min |
| T-079 | Mount Sidebar as Drei Html portal in Scene | Sidebar exists in 3D space, correctly positioned | 15 min |

---

## PHASE 7 — Bottom Player

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-080 | Create frontend/src/components/BottomPlayer.jsx — glassmorphism container | Player bar visible at bottom, correct glass styling | 20 min |
| T-081 | Display album art in player — small 3D frame rotating on Y axis (vinyl spin) | Album art rotates slowly like a vinyl record | 20 min |
| T-082 | Display track title + artist in player center | Shows current track info or "No track" state | 10 min |
| T-083 | Create SVG wave progress bar | Custom SVG wave animates like liquid rising | 30 min |
| T-084 | Wire progress bar to Zustand progress state | Bar fills as track plays | 15 min |
| T-085 | Make progress bar clickable for seeking | Click on bar seeks to that position | 15 min |
| T-086 | Create 3D play/pause button — cylinder mesh in scene | 3D cylinder button visible in player area | 20 min |
| T-087 | Wire play/pause button to Zustand isPlaying state | Click toggles playback, button appearance changes | 15 min |
| T-088 | Add @react-spring/three scale spring to play button — hover + press | Button scales on hover (1.08), depresses on press (0.95) | 15 min |
| T-089 | Add volume slider — custom gradient track, cyan glow | Dragging slider changes volume, visual fill matches | 20 min |
| T-090 | Add skip/previous controls (no-op in MVP, just UI) | Prev/next buttons render correctly | 10 min |

---

## PHASE 8 — Search UI + Home Page

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-091 | Create frontend/src/components/SearchBar.jsx — neon focus input | Input renders, neon pink border on focus | 15 min |
| T-092 | Add 400ms debounce to search input | API not called on every keystroke | 10 min |
| T-093 | Wire SearchBar to GET /api/search?q= | Typing triggers search, results returned | 15 min |
| T-094 | Create frontend/src/pages/Home.jsx — renders search + track grid | Home page renders without errors | 15 min |
| T-095 | Render search results as TrackCard3D meshes in scene | Cards appear in 3D grid after search | 20 min |
| T-096 | Show loading state during search | Spinner or animation shown while waiting for results | 10 min |
| T-097 | Show empty state when no results found | "No results" message shown | 10 min |
| T-098 | Create frontend/src/pages/Library.jsx — placeholder | Library page renders "Coming soon" without errors | 10 min |

---

## PHASE 9 — Polish + CSS

| ID | Task | Acceptance Criteria | Est. |
|----|------|---------------------|------|
| T-099 | Add @react-spring/web scale spring to all HTML buttons | All buttons scale on hover/press | 15 min |
| T-100 | Final visual QA — check all glassmorphism panels, neon glows, bloom | App looks correct in Chrome on macOS | 20 min |

---

## PHASE 10 — Docs

| ID | Task | Acceptance | Est. |
|----|------|------------|------|
| T-101 | Write SETUP.md — beginner terminal commands, step by step | A complete beginner can follow and get app running | 30 min |
| T-102 | Write docker-compose.yml — PostgreSQL 15 on port 5433 | `docker compose up -d` works | 10 min |
| T-103 | Final git commit with all source docs | Clean commit, all files tracked | 5 min |

---

## Backlog (Post-MVP)
- Playlist creation + persistence (PostgreSQL)
- Library page with saved tracks
- User preferences (theme, audio quality)
- Mobile responsive layout
- Offline caching via Service Worker
- CodeRabbit + GitHub Actions CI setup
- Dependabot dependency alerts