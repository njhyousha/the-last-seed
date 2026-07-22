import { useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sky } from '@react-three/drei';
import * as THREE from 'three';
import { CameraMode } from '../hooks/useSceneState';
import { NewPlanetModels } from '../models/NewPlanetModels';
import { PostEffects } from '../components/environment/PostEffects';

interface Scene5Props {
  cameraMode: CameraMode;
  postProcessingEnabled: boolean;
  onTriggerClickSound: () => void;
}

function Scene5Camera({
  mode,
  travelerState,
}: {
  mode: CameraMode;
  travelerState: 'walking' | 'kneeling';
}) {
  const { camera } = useThree();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (mode === 'cinematic') {
      if (travelerState === 'kneeling') {
        // Dramatic low-angle close view at sacred altar
        camera.position.lerp(new THREE.Vector3(0, 1.8, -13), 0.04);
        camera.lookAt(0, 1.2, -20);
      } else {
        // Panoramic fly-through across pristine valley & crystal lake
        const camX = Math.sin(t * 0.15) * 22;
        const camZ = Math.cos(t * 0.15) * 22 - 5;
        camera.position.lerp(new THREE.Vector3(camX, 8, camZ), 0.04);
        camera.lookAt(0, 2, -10);
      }
    } else if (mode === 'traveler') {
      // Over-the-shoulder view behind traveler
      camera.position.lerp(new THREE.Vector3(0, 3.2, 5), 0.05);
      camera.lookAt(0, 2, -18);
    } else if (mode === 'capsule') {
      // Focused view on glowing Seed Capsule in traveler's hands
      camera.position.lerp(new THREE.Vector3(0.8, 1.8, -16.5), 0.06);
      camera.lookAt(0, 1.6, -18);
    }
  });

  return (
    <>
      {mode === 'orbit' && (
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

export function Scene5NewPlanet({
  cameraMode,
  postProcessingEnabled,
  onTriggerClickSound,
}: Scene5Props) {
  const [travelerState, setTravelerState] = useState<'walking' | 'kneeling'>('walking');

  const handleToggleState = (newState: 'walking' | 'kneeling') => {
    onTriggerClickSound();
    setTravelerState(newState);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#060b12]">
      {/* Interactive Controls Overlay for Altar Sanctuary */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-auto flex flex-col items-center gap-3">
        {travelerState === 'walking' ? (
          <button
            onClick={() => handleToggleState('kneeling')}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-neutral-950 font-mono text-xs font-bold uppercase tracking-widest rounded-full shadow-[0_0_30px_rgba(16,185,129,0.5)] cursor-pointer transition-all hover:scale-105"
          >
            KNEEL AT SACRED ALTAR
          </button>
        ) : (
          <div className="flex flex-col items-center bg-black/80 backdrop-blur-xl px-6 py-4 rounded-2xl border border-emerald-500/50 shadow-2xl text-center space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-widest">
              SACRED LOCATION REACHED // READY FOR PLANTING
            </span>
            <p className="text-xs text-amber-100 font-serif italic max-w-sm">
              &ldquo;The traveler kneels before the ancient pedestal. The Last Seed rests in gentle hands, awaiting the final awakening.&rdquo;
            </p>
            <button
              onClick={() => handleToggleState('walking')}
              className="mt-2 px-4 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-300 rounded-full cursor-pointer"
            >
              STAND UP
            </button>
          </div>
        )}
      </div>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 8, 22], fov: 50, near: 0.1, far: 400 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <fogExp2 attach="fog" color="#0c1824" density={0.012} />

        {/* Dawn Sky Gradient */}
        <Sky
          distance={450000}
          sunPosition={[100, 20, 100]}
          inclination={0.49}
          azimuth={0.25}
          mieCoefficient={0.005}
          mieDirectionalG={0.8}
          rayleigh={2}
        />

        {/* Untouched Planet Environment & Traveler */}
        <NewPlanetModels travelerState={travelerState} />

        {/* Gentle Atmospheric Lighting */}
        <ambientLight color={0x1b2d42} intensity={0.9} />
        <directionalLight color={0x00e1ff} intensity={2.2} position={[30, 40, 20]} />

        {/* Dynamic Camera Control */}
        <Scene5Camera mode={cameraMode} travelerState={travelerState} />

        {/* Postprocessing Bloom */}
        <PostEffects enabled={postProcessingEnabled} />
      </Canvas>
    </div>
  );
}
