import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function App() {
  const canvasRef = useRef(null);
  const cubesRef = useRef([]);
  const coreRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Scene and Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0f19, 0.015);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 15, 35);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x00ffff, 1.5);
    directionalLight.position.set(10, 20, 15);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xff00ff, 2, 50);
    pointLight.position.set(-10, 5, -10);
    scene.add(pointLight);

    // Geometry 1: Central Core Sphere
    const coreGeo = new THREE.IcosahedronGeometry(4, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      wireframe: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);
    coreRef.current = core;

    // Geometry 2: Circular Array of 64 Neon Cubes
    const cubeCount = 64;
    const cubes = [];
    const geometry = new THREE.BoxGeometry(0.8, 1, 0.8);
    
    for (let i = 0; i < cubeCount; i++) {
      const angle = (i / cubeCount) * Math.PI * 2;
      const radius = 15;
      
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(`hsl(${(i / cubeCount) * 360}, 100%, 50%)`),
        roughness: 0.3,
        metalness: 0.8,
      });

      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      cube.lookAt(0, 0, 0);
      scene.add(cube);
      cubes.push(cube);
    }
    cubesRef.current = cubes;

    // Render Pipeline & Idle Animation
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = Date.now() * 0.0005;

      // Slow camera orbit
      camera.position.x = Math.sin(time * 0.5) * 40;
      camera.position.z = Math.cos(time * 0.5) * 40;
      camera.lookAt(0, 0, 0);

      // Core rotation
      if (coreRef.current) {
        coreRef.current.rotation.x += 0.005;
        coreRef.current.rotation.y += 0.01;
      }

      // Idle sine-wave animation for the cubes
      cubesRef.current.forEach((cube, i) => {
        const targetScaleY = 1 + Math.sin(time * 4 + i * 0.5) * 3;
        const clampedScaleY = Math.max(0.1, targetScaleY); // Prevent negative scaling
        
        // Smooth interpolation
        cube.scale.y += (clampedScaleY - cube.scale.y) * 0.1;
        cube.position.y = cube.scale.y / 2; // Keep bases anchored to Y=0
      });

      renderer.render(scene, camera);
    };
    animate();

    // Window Resize Handler
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cubes.forEach(c => c.material.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-screen h-screen select-none bg-space">
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />
      
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-10 pointer-events-none z-10">
        <h1 className="text-sm font-bold text-fuchsia-400 tracking-[0.3em] uppercase bg-slate-900/40 px-6 py-3 rounded-full border border-fuchsia-500/30 backdrop-blur-md shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          Geometries Rendered
        </h1>
      </div>
    </div>
  );
}