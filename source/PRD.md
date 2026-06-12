# Product Requirements Document: NeonWave

**Elevator Pitch:** A browser-based, interactive 3D music visualizer utilizing the Web Audio API to map real-time frequency data to immersive neon geometry.

**Goals:**
* Deliver a visually stunning, zero-latency 3D audio experience directly in the browser.
* Maintain a lightweight footprint by processing all audio client-side.
* Provide an intuitive, non-obstructive heads-up display (HUD) for control.

**Primary User Persona:** Audio enthusiasts, developers, and creatives seeking aesthetic, reactive 3D music environments.

**MVP Features (Prioritized 1 to 5):**
1. Real-time hardware microphone input pipeline.
2. Local MP3 file upload and decoding.
3. Web Audio API AnalyserNode integration for frequency bin extraction.
4. Reactive Three.js scene featuring a central bass-scaling core and surrounding frequency nodes.
5. Tailwind CSS glassmorphism overlay for playback controls.

**Success Metrics:**
* Consistent 60 FPS rendering performance across modern desktop browsers.
* Instantaneous visual reactivity to audio impulses.

**Constraints:**
* Strict client-side execution; no backend media storage or processing.