import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CameraMode } from '../hooks/useSceneState';
import { HighwayAndCars } from '../models/HighwayAndCars';
import { FallenSatellite } from '../models/FallenSatellite';
import { TravelerWithCapsule } from '../models/TravelerWithCapsule';
import { PostEffects } from '../components/environment/PostEffects';

interface Scene2Props {
  cameraMode: CameraMode;
  postProcessingEnabled: boolean;
  lightningActive: boolean;
  onTriggerLightning: () => void;
  onTriggerThunderSound: () => void;
}

function Scene2CameraAndDust({ mode }: { mode: CameraMode }) {
  const { camera } = useThree();
  const dustRef = useRef<THREE.Points>(null!);
  const walkProgress = useRef(0);

  // Generate dust storm particle array
  const dustPositions = useRef(() => {
    const count = 450;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 1] = Math.random() * 25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 120;
    }
    return pos;
  }).current();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Animate swirling dust storm particles along wind direction
    if (dustRef.current) {
      const positions = dustRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i] += 0.12; // Sideways dust howling wind
        positions[i + 1] -= 0.02;
        if (positions[i] > 40) positions[i] = -40;
        if (positions[i + 1] < 0) positions[i + 1] = 25;
      }
      dustRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Camera modes for Scene 2
    if (mode === 'cinematic') {
      walkProgress.current = (walkProgress.current + delta * 0.03) % 1;
      // Fly along highway from -40 to 30 Z-distance
      const camZ = -45 + walkProgress.current * 75;
      camera.position.lerp(new THREE.Vector3(12, 8, camZ + 15), 0.05);
      camera.lookAt(0, 3, camZ);
    } else if (mode === 'traveler') {
      camera.position.lerp(new THREE.Vector3(4, 3.5, -5), 0.05);
      camera.lookAt(0, 2.5, -18);
    } else if (mode === 'capsule') {
      camera.position.lerp(new THREE.Vector3(1.2, 3.0, -16.5), 0.05);
      camera.lookAt(0, 2.7, -18);
    }
  });

  return (
    <>
      {/* Dust Storm Particle Field */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.22}
          color={0xcc9966}
          transparent={true}
          opacity={0.4}
          depthWrite={false}
        />
      </points>

      {mode === 'orbit' && (
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 - 0.02}
          target={[0, 2, -18]}
        />
      )}
    </>
  );
}

export function Scene2Journey({
  cameraMode,
  postProcessingEnabled,
}: Scene2Props) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#070508]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [14, 10, 25], fov: 50, near: 0.1, far: 300 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <fogExp2 attach="fog" color="#1a1114" density={0.02} />

        {/* Highway Deck & Rusted Vehicles */}
        <HighwayAndCars />

        {/* Crashed Solar Satellite */}
        <FallenSatellite />

        {/* Traveler walking along highway with green seed: [0, 0.6, -18] */}
        <group position={[-12, -6.0, -23]}>
          <TravelerWithCapsule />
        </group>

        {/* Empty Crumbling Skyscrapers in background */}
        <group position={[-25, 0, -40]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[18, 50, 18]} />
            <meshStandardMaterial color={0x151314} roughness={0.9} />
          </mesh>
        </group>
        <group position={[30, 0, -50]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[22, 60, 22]} />
            <meshStandardMaterial color={0x111012} roughness={0.9} />
          </mesh>
        </group>

        {/* Sunset Ambient Lighting */}
        <ambientLight color={0x2d1a24} intensity={0.8} />
        <directionalLight color={0xff6622} intensity={2.5} position={[-20, 10, -30]} />

        {/* Dynamic Camera & Dust Storm */}
        <Scene2CameraAndDust mode={cameraMode} />

        {/* Postprocessing Bloom */}
        <PostEffects enabled={postProcessingEnabled} />
      </Canvas>
    </div>
  );
}
