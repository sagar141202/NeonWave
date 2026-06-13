# NeonWave — Design Document

## Visual Inspiration
- https://dribbble.com/shots/20384353-Music-Player-App (dark music player UI)
- https://dribbble.com/shots/19785896-Glassmorphism-Music-Player (glassmorphism player)
- https://dribbble.com/shots/17980437-3D-Music-Visualizer (3D audio visualizer)
- https://www.behance.net/gallery/140000000/Neon-Music-UI (neon aesthetic reference)

**Aesthetic Direction:** Deep space / synthwave / holographic. Dark backgrounds with neon pink, cyan, and purple accents. Everything glows. UI panels feel like frosted glass floating in 3D space.

---

## Design Tokens

| Token | Value |
|-------|-------|
| Background | `#080810` |
| Sidebar bg | `#0f0f1a` |
| Card bg | `#161628` |
| Accent pink | `#ff2d78` |
| Accent cyan | `#00f5ff` |
| Accent purple | `#b400ff` |
| Text primary | `#e2e8f0` |
| Text secondary | `#64748b` |
| Border | `rgba(180, 0, 255, 0.2)` |
| Glass bg | `rgba(8, 8, 20, 0.45)` |
| Font | Inter (Google Fonts) |

---

## Glassmorphism Panel CSS (apply to all UI panels)
```css
background: rgba(8, 8, 20, 0.45);
backdrop-filter: blur(32px) saturate(180%);
-webkit-backdrop-filter: blur(32px) saturate(180%);
border: 1px solid rgba(255, 255, 255, 0.07);
border-radius: 20px;
box-shadow:
  0 8px 32px rgba(0, 0, 0, 0.4),
  inset 0 1px 0 rgba(255, 255, 255, 0.06),
  0 0 0 1px rgba(180, 0, 255, 0.1);
```

---

## Component Inventory

### Layout Components
- `Layout.jsx` — Root layout wrapping the Canvas + all overlays
- `Sidebar.jsx` — Left nav (glassmorphism panel, neon hover underlines)
- `BottomPlayer.jsx` — Fixed bottom bar (liquid glass, SVG wave progress, vinyl spin)

### Search Components
- `SearchBar.jsx` — Neon-focus input, 400ms debounce, top of content area
- `TrackCard.jsx` — HTML fallback card (used inside 3D mesh as Html portal)
- `TrackCard3D.jsx` — Full 3D mesh: PlaneGeometry, tilt on hover, glow rim

### Three.js Scene Components
- `Scene.jsx` — Root `<Canvas>` + postprocessing (Bloom, ChromaticAberration, Vignette)
- `ParticleField.jsx` — 3000 drifting points, navy/purple/pink, Perlin noise displacement
- `AudioVisualizer.jsx` — Center orb: 128×128 sphere, vertex displacement via Web Audio API, orbiting rings
- Shaders: `orb.vert.glsl` (vertex displacement), `orb.frag.glsl` (iridescent color)

### Pages
- `Home.jsx` — Search results + 3D track grid
- `Library.jsx` — Placeholder for post-MVP saved tracks

---

## 3D Scene Architecture

```
<Canvas> (full viewport)
  ├── <ParticleField />         — background 3000 drifting particles
  ├── SpotLights (2x)          — neon pink + cyan volumetric sweeping beams
  ├── ambient glow sphere      — large blurred radial purple sphere
  ├── <AudioVisualizer />      — center reactive orb + 3 orbiting rings
  ├── <TrackCard3D /> (×N)     — 3D grid of track cards, curved arc layout
  └── <EffectComposer>         — Bloom + ChromaticAberration + Vignette
      ├── <Html> Sidebar       — glassmorphism left nav (Drei Html portal)
      ├── <Html> SearchBar     — search input overlay
      └── <Html> BottomPlayer  — liquid glass player bar
```

---

## Camera Behavior
| Event | Behavior |
|-------|----------|
| App load | Cinematic dolly: z:200 → z:60 over 3s with easing |
| Track click | Dolly-zoom toward clicked card before playback |
| Track change | Camera shake: Perlin noise on position, 0.5s, amplitude 0.3 |
| User scroll | Camera moves slightly forward/backward (depth parallax) |
| OrbitControls | Enabled, dampingFactor: 0.05, maxPolarAngle: 85° |

---

## Audio Visualizer — Technical Spec
- Geometry: SphereGeometry(2, 128, 128)
- Material: MeshPhysicalMaterial — transmission:1, roughness:0.05, metalness:0.1, iridescence:1.5
- Vertex displacement: custom GLSL shader reads AnalyserNode frequencyData each frame
- Idle (paused): gentle breathing sine-wave animation
- No track: wireframe IcosahedronGeometry slowly rotating
- Orbiting rings: 3× TorusGeometry, neon pink/cyan/purple, different tilt + spin speeds

---

## Micro-interactions
| Element | Interaction |
|---------|-------------|
| All buttons | `@react-spring/web` scale: 1.0 → 1.08 hover, 1.08 → 0.95 press |
| Track card | 3D tilt toward cursor (max 15°), Z lift +20, rim glow intensifies |
| Sidebar nav | Neon underline slides in from left on hover |
| Volume slider | Fills with gradient, glows cyan |
| Search input | On focus: border → neon pink glow, background lightens |
| Play button | 3D mesh cylinder, `@react-spring/three`, scales + depresses |

---

## Accessibility Targets
- WCAG AA contrast for text over glass backgrounds
- All interactive elements keyboard-focusable
- `aria-label` on icon-only buttons
- Reduced motion: disable Three.js animations if `prefers-reduced-motion`

---

## Wireframe References
- Sidebar: 240px wide, icons + labels, glassmorphism panel
- Search area: top bar spanning full content width
- Track grid: 3D curved arc, ~4 cards per row, 3D mesh cards
- Bottom player: full width, 80px height, album art left | track info center | controls right | volume right