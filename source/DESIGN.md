# Design Document: NeonWave

**Visual Inspiration:**
* Focus on dark mode aesthetics with high-contrast, emissive neon materials. 
* Inspiration tags: Cyberpunk, Synthwave, Audio-Reactive, WebGL.
* Dribbble References: [Search: 3D Audio Visualizer Neon]

**Component Inventory:**
* **3D Canvas:** Full-viewport WebGL rendering context.
* **Top Header HUD:** Displays active track name and application title.
* **Bottom Control Panel:** Contains the audio input source toggle, microphone activation button, and file upload trigger.

**Visual Tokens:**
* **Base Background:** Deep space `#0b0f19` with light volumetric fog.
* **Primary Gradients:** Cyan (`#22d3ee`) to Fuchsia (`#d946ef`).
* **Typography:** `system-ui`, monospace for track metrics.
* **Geometry Materials:** `MeshStandardMaterial` with high metalness (`0.8`) and low roughness (`0.3`).

**Interaction Notes:**
* Continuous, slow camera orbit to provide scene depth.
* Smooth interpolation on geometry scaling to prevent visual jitter from raw frequency spikes.
* Active UI elements feature subtle pulse animations and glowing drop shadows.