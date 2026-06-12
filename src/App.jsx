import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Scene setup with atmospheric fog matching the Tailwind background
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0f19, 0.015);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 15, 35);
    camera.lookAt(0, 0, 0);

    // WebGL Renderer setup
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Base Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x00ffff, 1.5);
    directionalLight.position.set(10, 20, 15);
    scene.add(directionalLight);

    // Diagnostic Geometry (Temporary to verify render pipeline)
    const geometry = new THREE.BoxGeometry(8, 8, 8);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0x22d3ee, 
      wireframe: true 
    });
    const testMesh = new THREE.Mesh(geometry, material);
    scene.add(testMesh);

    // Render loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      testMesh.rotation.x += 0.005;
      testMesh.rotation.y += 0.01;

      renderer.render(scene, camera);
    };
    animate();

    // Handle viewport resize
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Memory cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-screen h-screen select-none bg-space">
      {/* 3D WebGL Canvas Container */}
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />

      {/* Foreground Diagnostic HUD */}
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-10 pointer-events-none z-10">
        <h1 className="text-sm font-bold text-cyan-400 tracking-[0.3em] uppercase bg-slate-900/40 px-6 py-3 rounded-full border border-cyan-500/30 backdrop-blur-md">
          WebGL Pipeline Active
        </h1>
      </div>
    </div>
  );
}