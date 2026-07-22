import { useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sky } from '@react-three/drei';
import * as THREE from 'three';
import { CameraMode } from '../hooks/useSceneState';
import { RebirthPlanetModels } from '../models/RebirthPlanetModels';
import { PostEffects } from '../components/environment/PostEffects';
import { useAudio } from '../hooks/useAudio';

interface Scene6Props {
  cameraMode: CameraMode;
  postProcessingEnabled: boolean;
  onTriggerClickSound: () => void;
}

type RebirthPhase = 'planting' | 'silent' | 'rebirth' | 'zooming' | 'end_title';

function Scene6Camera({
  mode,
  phase,
  zoomingProgress,
}: {
  mode: CameraMode;
  phase: RebirthPhase;
  zoomingProgress: number;
}) {
  const { camera } = useThree();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (phase === 'zooming' || phase === 'end_title') {
      // Camera rises high into space: zoom from surface [0, 8, 22] out to orbital view [0, 15, 45]
      const currentDist = THREE.MathUtils.lerp(25, 50, zoomingProgress);
      camera.position.lerp(new THREE.Vector3(0, currentDist * 0.3, currentDist), 0.03);
      camera.lookAt(0, 0, 0);
      return;
    }

    if (mode === 'cinematic') {
      if (phase === 'planting' || phase === 'silent') {
        // Close-up on altar & traveler's hands
        camera.position.lerp(new THREE.Vector3(0, 1.6, -15), 0.04);
        camera.lookAt(0, 1.2, -20);
      } else {
        // Ascending panoramic flyover revealing transformed valley
        const camX = Math.sin(t * 0.2) * 28;
        const camZ = Math.cos(t * 0.2) * 28 - 10;
        camera.position.lerp(new THREE.Vector3(camX, 14, camZ), 0.03);
        camera.lookAt(0, 3, -15);
      }
    } else if (mode === 'traveler') {
      camera.position.lerp(new THREE.Vector3(0, 4, 8), 0.05);
      camera.lookAt(0, 2, -18);
    } else if (mode === 'capsule') {
      camera.position.lerp(new THREE.Vector3(0, 1.5, -17), 0.08);
      camera.lookAt(0, 1.2, -20);
    }
  });

  return (
    <>
      {mode === 'orbit' && phase !== 'zooming' && phase !== 'end_title' && (
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 - 0.02}
          target={[0, 2, -15]}
        />
      )}
    </>
  );
}

export function Scene6Rebirth({
  cameraMode,
  postProcessingEnabled,
  onTriggerClickSound,
}: Scene6Props) {
  const [phase, setPhase] = useState<RebirthPhase>('planting');
  const [rebirthProgress, setRebirthProgress] = useState(0.0);
  const [zoomingProgress, setZoomingProgress] = useState(0.0);
  const { triggerRebirthSwell } = useAudio();

  // Phase controller loop
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (phase === 'silent') {
      // 2 seconds of dramatic silence
      timer = setTimeout(() => {
        setPhase('rebirth');
        triggerRebirthSwell();
      }, 2000);
    } else if (phase === 'rebirth') {
      // Rebirth transformation over 12 seconds
      const interval = setInterval(() => {
        setRebirthProgress((prev) => {
          if (prev >= 1.0) {
            clearInterval(interval);
            setPhase('zooming');
            return 1.0;
          }
          return prev + 0.025;
        });
      }, 300);
      return () => clearInterval(interval);
    } else if (phase === 'zooming') {
      // Camera zoom out into space over 6 seconds
      const interval = setInterval(() => {
        setZoomingProgress((prev) => {
          if (prev >= 1.0) {
            clearInterval(interval);
            setPhase('end_title');
            return 1.0;
          }
          return prev + 0.04;
        });
      }, 200);
      return () => clearInterval(interval);
    }

    return () => clearTimeout(timer);
  }, [phase, triggerRebirthSwell]);

  const handlePlantSeed = () => {
    onTriggerClickSound();
    setPhase('silent');
  };

  const handleReplay = () => {
    onTriggerClickSound();
    setPhase('planting');
    setRebirthProgress(0.0);
    setZoomingProgress(0.0);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#020205]">
      {/* 1. Planting Trigger UI Overlay */}
      {phase === 'planting' && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 pointer-events-auto flex flex-col items-center gap-4">
          <button
            onClick={handlePlantSeed}
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 hover:from-emerald-400 hover:to-cyan-300 text-neutral-950 font-mono text-sm font-extrabold uppercase tracking-widest rounded-full shadow-[0_0_40px_rgba(16,185,129,0.7)] cursor-pointer transition-all hover:scale-105 active:scale-95"
          >
            🌱 PLANT THE LAST SEED
          </button>
          <span className="text-xs font-mono text-emerald-300/80 bg-black/60 px-4 py-1.5 rounded-full border border-emerald-500/30">
            Press to initiate the rebirth of the world
          </span>
        </div>
      )}

      {/* 2. Dramatic Silence Overlay */}
      {phase === 'silent' && (
        <div className="absolute inset-0 z-40 bg-black/40 backdrop-blur-sm flex items-center justify-center pointer-events-none transition-all duration-1000">
          <span className="text-sm font-mono text-emerald-400 tracking-[0.3em] uppercase animate-pulse">
            ... EVERYTHING BECOMES SILENT ...
          </span>
        </div>
      )}

      {/* 3. Rebirth Progress Bar Overlay */}
      {phase === 'rebirth' && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center gap-2 bg-black/70 backdrop-blur-xl px-6 py-3 rounded-2xl border border-emerald-500/40">
          <span className="text-[11px] font-mono text-emerald-300 font-bold uppercase tracking-widest">
            PLANETARY REBIRTH IN PROGRESS // {Math.round(rebirthProgress * 100)}%
          </span>
          <div className="w-64 h-2 bg-neutral-900 rounded-full overflow-hidden border border-emerald-500/30">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-300 transition-all duration-300"
              style={{ width: `${Math.round(rebirthProgress * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-neutral-300 italic">
            Flora blooming • Rivers forming • Fauna awakening • Atmosphere clearing
          </p>
        </div>
      )}

      {/* 4. Final Title Screen Overlay ("Pixar Movie Ending") */}
      {phase === 'end_title' && (
        <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 animate-fade-in pointer-events-auto">
          <div className="space-y-6 max-w-lg">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.4em]">
              THE LAST SEED // FINALE
            </span>

            <h1 className="text-4xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-400 tracking-wider font-bold drop-shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              THE LAST SEED
            </h1>

            <p className="text-lg md:text-xl font-serif text-amber-100/90 italic tracking-wide">
              &ldquo;Hope begins with one small seed.&rdquo;
            </p>

            <div className="pt-8">
              <button
                onClick={handleReplay}
                className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 border border-emerald-500/40 text-emerald-300 font-mono text-xs uppercase tracking-widest rounded-full cursor-pointer transition-all hover:scale-105"
              >
                REPLAY FINAL SEQUENCE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3D Canvas Context */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 8, 22], fov: 50, near: 0.1, far: 500 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <fogExp2
          attach="fog"
          color={phase === 'zooming' || phase === 'end_title' ? '#020205' : '#0c1824'}
          density={phase === 'zooming' || phase === 'end_title' ? 0.0001 : 0.01}
        />

        {/* Dynamic Sun Position & Sky */}
        <Sky
          distance={450000}
          sunPosition={[
            100,
            phase === 'rebirth' ? 10 + rebirthProgress * 50 : 20,
            100,
          ]}
          inclination={0.49}
          azimuth={0.25}
          mieCoefficient={0.005}
          rayleigh={phase === 'rebirth' ? 2 + rebirthProgress * 2 : 2}
        />

        {/* Rebirth Models & Ecosystem */}
        <RebirthPlanetModels
          progress={rebirthProgress}
          isSpaceView={phase === 'zooming' || phase === 'end_title'}
        />

        {/* Lighting */}
        <ambientLight
          color={0x1b2d42}
          intensity={0.8 + rebirthProgress * 1.0}
        />
        <directionalLight
          color={0x00ffcc}
          intensity={2.0 + rebirthProgress * 2.5}
          position={[30, 40, 20]}
        />

        {/* Camera Sequences */}
        <Scene6Camera
          mode={cameraMode}
          phase={phase}
          zoomingProgress={zoomingProgress}
        />

        {/* Postprocessing Bloom */}
        <PostEffects enabled={postProcessingEnabled} />
      </Canvas>
    </div>
  );
}
