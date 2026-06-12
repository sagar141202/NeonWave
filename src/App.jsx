import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function App() {
  const canvasRef = useRef(null);
  const cubesRef = useRef([]);
  const coreRef = useRef(null);

  // Web Audio API References
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const sourceRef = useRef(null);

  const [isAudioActive, setIsAudioActive] = useState(false);

  // Hardware Audio Pipeline Initialization
  const startMicrophone = async () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContext();
      analyserRef.current = audioCtxRef.current.createAnalyser();
      
      // 256 bins provides 128 data points, optimal for 64 cubes
      analyserRef.current.fftSize = 256; 
      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      sourceRef.current = audioCtxRef.current.createMediaStreamSource(stream);
      sourceRef.current.connect(analyserRef.current);

      setIsAudioActive(true);
      console.log(`[Web Audio API] Connected. Extraction buffer: ${bufferLength} bins.`);
    } catch (err) {
      console.error('[Web Audio API] Microphone access denied or hardware unavailable.', err);
    }
  };

  useEffect(() => {
    if (!canvasRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0f19, 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 15, 35);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x00ffff, 1.5);
    directionalLight.position.set(10, 20, 15);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xff00ff, 2, 50);
    pointLight.position.set(-10, 5, -10);
    scene.add(pointLight);

    const coreGeo = new THREE.IcosahedronGeometry(4, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      wireframe: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);
    coreRef.current = core;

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

    let animationFrameId;
    let frameCount = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = Date.now() * 0.0005;

      camera.position.x = Math.sin(time * 0.5) * 40;
      camera.position.z = Math.cos(time * 0.5) * 40;
      camera.lookAt(0, 0, 0);

      if (coreRef.current) {
        coreRef.current.rotation.x += 0.005;
        coreRef.current.rotation.y += 0.01;
      }

      cubesRef.current.forEach((cube, i) => {
        const targetScaleY = 1 + Math.sin(time * 4 + i * 0.5) * 3;
        const clampedScaleY = Math.max(0.1, targetScaleY);
        cube.scale.y += (clampedScaleY - cube.scale.y) * 0.1;
        cube.position.y = cube.scale.y / 2;
      });

      // Pipeline Verification: Extract data array and log a sample bin every 60 frames
      if (analyserRef.current && dataArrayRef.current) {
        analyserRef.current.getByteFrequencyData(dataArrayRef.current);
        frameCount++;
        if (frameCount % 60 === 0) {
          console.log(`[Diagnostic] Sample Bin [10] Amplitude: ${dataArrayRef.current[10]}`);
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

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
        {!isAudioActive ? (
          <button 
            onClick={startMicrophone}
            className="pointer-events-auto text-sm font-bold text-cyan-400 tracking-[0.2em] uppercase bg-slate-900/80 px-8 py-4 rounded-xl border border-cyan-500/50 hover:bg-cyan-900/30 transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)]"
          >
            Initialize Microphone
          </button>
        ) : (
          <h1 className="text-sm font-bold text-green-400 tracking-[0.3em] uppercase bg-slate-900/40 px-6 py-3 rounded-full border border-green-500/30 backdrop-blur-md">
            Pipeline Active. Check Console.
          </h1>
        )}
      </div>
    </div>
  );
}