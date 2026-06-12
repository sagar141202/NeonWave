# Development Tasks: NeonWave MVP

| Task ID | Title | Description & Acceptance Criteria | Dependencies | Status |
|---|---|---|---|---|
| **T-001** | Global Styling & UI Shell | Configure Tailwind, `index.css`, and the base dark mode layout. *Acceptance: Full-screen black/dark-blue viewport with no scrollbars.* | None | TODO |
| **T-002** | Three.js Scene Init | Set up WebGL context, PerspectiveCamera, Scene, and basic lighting. *Acceptance: Black canvas renders without console errors; handles window resize.* | T-001 | TODO |
| **T-003** | 3D Geometry Generation | Create the central core sphere and the circular array of 64 neon cubes. *Acceptance: Static neon geometry is visible in the scene.* | T-002 | TODO |
| **T-004** | Web Audio API Pipeline | Initialize AudioContext, AnalyserNode, and microphone permission request. *Acceptance: Browser prompts for mic access; frequency data array populates in console.* | None | TODO |
| **T-005** | Audio-Visual Binding | Connect the AnalyserNode frequency data to the scale/position of the 3D meshes inside `requestAnimationFrame`. *Acceptance: Geometries react in real-time to audio.* | T-003, T-004 | TODO |
| **T-006** | File Upload Engine | Implement local MP3 file reader and ArrayBuffer decoding. *Acceptance: User can upload a track and it visualizes replacing mic input.* | T-004, T-005 | TODO |
| **T-007** | Glassmorphism HUD | Build the floating UI panels for track metrics and input controls. *Acceptance: Tailwind UI overlays the canvas cleanly and buttons trigger correct audio states.* | T-001, T-006 | TODO |