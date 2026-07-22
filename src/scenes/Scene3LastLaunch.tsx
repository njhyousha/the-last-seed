import { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { CameraMode } from '../hooks/useSceneState';
import { SpaceStationAndRocket } from '../models/SpaceStationAndRocket';
import { PostEffects } from '../components/environment/PostEffects';

interface Scene3Props {
  cameraMode: CameraMode;
  postProcessingEnabled: boolean;
  onTriggerCountdownBeep: (freq?: number) => void;
  onTriggerLaunchRumble: (duration?: number) => void;
  onTriggerClickSound: () => void;
}

export type LaunchState = 'idle' | 'countdown' | 'ignited' | 'ascending' | 'space';

function Scene3CameraAndStars({
  mode,
  launchState,
  rocketY,
}: {
  mode: CameraMode;
  launchState: LaunchState;
  rocketY: number;
}) {
  const { camera } = useThree();
  const shakeRef = useRef(0);

  useFrame((_, delta) => {
    // Camera Shake on ignition
    if (launchState === 'ignited') {
      shakeRef.current = Math.sin(Date.now() * 0.05) * 0.4;
    } else {
      shakeRef.current = 0;
    }

    if (launchState === 'ascending' || launchState === 'space') {
      // Camera tracks rocket upwards into space
      const targetCamY = rocketY + 22;
      const targetCamZ = Math.max(15, 45 - rocketY * 0.2);
      camera.position.lerp(
        new THREE.Vector3(shakeRef.current, targetCamY, targetCamZ),
        0.05
      );
      camera.lookAt(0, rocketY + 20, 0);
    } else {
      // Normal camera views
      if (mode === 'cinematic') {
        const time = Date.now() * 0.0003;
        const radius = 38;
        camera.position.x = Math.sin(time) * radius + shakeRef.current;
        camera.position.z = Math.cos(time) * radius;
        camera.position.y = 22 + shakeRef.current;
        camera.lookAt(0, 18, 0);
      } else if (mode === 'traveler') {
        camera.position.lerp(new THREE.Vector3(-8, 5, 18), 0.05);
        camera.lookAt(0, 18, 0);
      } else if (mode === 'capsule') {
        camera.position.lerp(new THREE.Vector3(0, 31 + rocketY, 8), 0.05);
        camera.lookAt(0, 31 + rocketY, 0);
      }
    }
  });

  return (
    <>
      {/* Outer Space Starfield */}
      <Stars radius={150} depth={50} count={3500} factor={4} saturation={0} fade speed={1} />

      {/* Earth Sphere Below when soaring into outer space */}
      {rocketY > 40 && (
        <group position={[0, -120, -50]}>
          <mesh>
            <sphereGeometry args={[100, 32, 32]} />
            <meshStandardMaterial color={0x0b2545} roughness={0.6} />
          </mesh>
          <pointLight color={0x3388ff} intensity={3.0} distance={200} />
        </group>
      )}

      {mode === 'orbit' && (
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 - 0.02}
          target={[0, 18 + rocketY, 0]}
        />
      )}
    </>
  );
}

export function Scene3LastLaunch({
  cameraMode,
  postProcessingEnabled,
  onTriggerCountdownBeep,
  onTriggerLaunchRumble,
  onTriggerClickSound,
}: Scene3Props) {
  const [launchState, setLaunchState] = useState<LaunchState>('idle');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [rocketY, setRocketY] = useState(0);

  // Countdown timer logic
  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      onTriggerCountdownBeep(880);
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      onTriggerCountdownBeep(1200); // Final high beep
      setLaunchState('ignited');
      onTriggerLaunchRumble(8);
      setCountdown(null);

      // Transition to ascending after 1.8 seconds of ignition & shake
      setTimeout(() => {
        setLaunchState('ascending');
      }, 1800);
    }
  }, [countdown, onTriggerCountdownBeep, onTriggerLaunchRumble]);

  // Rocket ascension animation loop
  useEffect(() => {
    if (launchState !== 'ascending' && launchState !== 'space') return;

    const interval = setInterval(() => {
      setRocketY((prev) => {
        if (prev >= 120) {
          setLaunchState('space');
          clearInterval(interval);
          return 120;
        }
        return prev + 0.8;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [launchState]);

  const handleStartCountdown = () => {
    if (launchState !== 'idle') return;
    onTriggerClickSound();
    setLaunchState('countdown');
    setCountdown(5);
  };

  const handleResetLaunch = () => {
    onTriggerClickSound();
    setLaunchState('idle');
    setCountdown(null);
    setRocketY(0);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#040406]">
      {/* Launch Control UI Overlay Box */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-auto flex flex-col items-center gap-3">
        {launchState === 'idle' && (
          <button
            onClick={handleStartCountdown}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-neutral-950 font-mono text-xs font-bold uppercase tracking-widest rounded-full shadow-[0_0_30px_rgba(16,185,129,0.6)] cursor-pointer transition-all hover:scale-105"
          >
            INITIATE LAUNCH SEQUENCE
          </button>
        )}

        {countdown !== null && (
          <div className="flex flex-col items-center bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-emerald-500/50 shadow-2xl text-center">
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
              T-MINUS COUNTDOWN
            </span>
            <span className="text-4xl font-mono font-bold text-amber-200 my-1 animate-pulse">
              00:0{countdown}
            </span>
            <span className="text-[10px] font-mono text-neutral-400">
              BIO-SEED PAYLOAD LOCKED
            </span>
          </div>
        )}

        {launchState === 'ignited' && (
          <div className="bg-orange-950/80 backdrop-blur-md px-6 py-2 rounded-full border border-orange-500 text-orange-400 font-mono text-xs font-bold tracking-widest animate-pulse">
            THRUSTERS IGNITED // MAXIMUM DISCHARGE
          </div>
        )}

        {launchState === 'space' && (
          <div className="flex flex-col items-center bg-black/80 backdrop-blur-md p-4 rounded-2xl border border-emerald-500/50 text-center space-y-2">
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-widest">
              MISSION SUCCESSFUL // ORBITAL INSERTION
            </span>
            <p className="text-xs text-amber-100 font-serif italic max-w-sm">
              &ldquo;The Last Seed ascends into the cosmic silence, carrying the memory of Earth into a new dawn.&rdquo;
            </p>
            <button
              onClick={handleResetLaunch}
              className="mt-2 px-4 py-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-300 rounded-full cursor-pointer"
            >
              RESET LAUNCH
            </button>
          </div>
        )}
      </div>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 22, 38], fov: 50, near: 0.1, far: 400 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <fogExp2 attach="fog" color="#08080d" density={0.012} />

        {/* Space Station Launch Tower & Titan Rocket */}
        <SpaceStationAndRocket launchState={launchState} rocketY={rocketY} />

        {/* Ambient & Sci-fi Spotlights */}
        <ambientLight color={0x121a28} intensity={0.9} />
        <directionalLight color={0x00ccff} intensity={1.8} position={[30, 40, 20]} />

        {/* Dynamic Camera, Stars & Orbit Controls */}
        <Scene3CameraAndStars
          mode={cameraMode}
          launchState={launchState}
          rocketY={rocketY}
        />

        {/* Postprocessing Bloom */}
        <PostEffects enabled={postProcessingEnabled} />
      </Canvas>
    </div>
  );
}
