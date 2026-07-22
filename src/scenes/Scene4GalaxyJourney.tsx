import { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CameraMode } from '../hooks/useSceneState';
import { GalaxySpaceModels } from '../models/GalaxySpaceModels';
import { PostEffects } from '../components/environment/PostEffects';

interface Scene4Props {
  cameraMode: CameraMode;
  postProcessingEnabled: boolean;
  onTriggerClickSound: () => void;
}

function Scene4CameraAndParallax({
  mode,
  seedGlowProgress,
}: {
  mode: CameraMode;
  seedGlowProgress: number;
}) {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Subtle Mouse Parallax offset
    const parallaxX = mouseRef.current.x * 3.5;
    const parallaxY = mouseRef.current.y * 2.5;

    if (mode === 'cinematic') {
      // Natural flight path through deep space
      const radius = 22 - seedGlowProgress * 5;
      const camX = Math.sin(t * 0.2) * radius + parallaxX;
      const camY = Math.cos(t * 0.15) * 6 + parallaxY;
      const camZ = Math.cos(t * 0.2) * radius + 15;

      camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.04);
      camera.lookAt(0, 0, 0);
    } else if (mode === 'traveler') {
      // Rocket Tracking View
      camera.position.lerp(
        new THREE.Vector3(8 + parallaxX, 4 + parallaxY, 14),
        0.05
      );
      camera.lookAt(0, 0, -2);
    } else if (mode === 'capsule') {
      // Close-up on Glowing Seed Payload
      camera.position.lerp(
        new THREE.Vector3(1.5 + parallaxX * 0.2, 1.2 + parallaxY * 0.2, -1.8),
        0.08
      );
      camera.lookAt(0, 0, -3);
    }
  });

  return (
    <>
      {mode === 'orbit' && (
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 + 0.3}
          target={[0, 0, 0]}
        />
      )}
    </>
  );
}

export function Scene4GalaxyJourney({
  cameraMode,
  postProcessingEnabled,
  onTriggerClickSound,
}: Scene4Props) {
  // Seed glow progress meter (0.2 to 2.0)
  const [glowFactor, setGlowFactor] = useState(0.8);

  // Auto-increment glow as time passes
  useEffect(() => {
    const interval = setInterval(() => {
      setGlowFactor((prev) => (prev < 2.2 ? prev + 0.05 : 0.5));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const handleAdjustGlow = (val: number) => {
    onTriggerClickSound();
    setGlowFactor(val);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#020205]">
      {/* Interactive Controls Overlay for Seed Energy Calibration */}
      <div className="absolute top-20 right-6 z-30 pointer-events-auto flex flex-col items-end gap-2 bg-black/60 backdrop-blur-xl p-4 rounded-2xl border border-cyan-500/30 text-right shadow-2xl">
        <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest">
          INTERSTELLAR NAVIGATION // SEED LUMINANCE
        </span>

        <div className="flex items-center gap-3 my-1">
          <span className="text-xs font-mono text-emerald-300">
            EMERALD ENERGY: {Math.round((glowFactor / 2.2) * 100)}%
          </span>
          <div className="w-28 h-2 bg-neutral-900 rounded-full overflow-hidden border border-emerald-500/40">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
              style={{ width: `${Math.min(100, (glowFactor / 2.2) * 100)}%` }}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleAdjustGlow(Math.max(0.4, glowFactor - 0.4))}
            className="px-3 py-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-[10px] font-mono text-neutral-300 rounded-md cursor-pointer"
          >
            - DAMPEN
          </button>
          <button
            onClick={() => handleAdjustGlow(Math.min(2.4, glowFactor + 0.4))}
            className="px-3 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-[10px] font-mono text-cyan-300 rounded-md cursor-pointer"
          >
            + AMPLIFY
          </button>
        </div>
      </div>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0, 22], fov: 50, near: 0.1, far: 500 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight color={0x101a2d} intensity={0.6} />
        <directionalLight color={0x00ffff} intensity={2.0} position={[20, 30, 20]} />

        {/* Deep Space Models: Stars, Nebulas, Galaxies, Black Hole, Comets */}
        <GalaxySpaceModels seedGlowIntensity={glowFactor} />

        {/* Dynamic Flying Camera & Mouse Parallax */}
        <Scene4CameraAndParallax mode={cameraMode} seedGlowProgress={glowFactor} />

        {/* Postprocessing Bloom */}
        <PostEffects enabled={postProcessingEnabled} />
      </Canvas>
    </div>
  );
}
