import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RocketProps {
  launchState: 'idle' | 'countdown' | 'ignited' | 'ascending' | 'space';
  rocketY: number;
}

export function SpaceStationAndRocket({ launchState, rocketY }: RocketProps) {
  const thrusterFlameRef = useRef<THREE.Mesh>(null!);
  const thrusterLightRef = useRef<THREE.PointLight>(null!);
  const hologramRef1 = useRef<THREE.Mesh>(null!);
  const hologramRef2 = useRef<THREE.Mesh>(null!);
  const smokeParticlesRef = useRef<THREE.Points>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Holographic screens pulse & flicker
    if (hologramRef1.current) {
      (hologramRef1.current.material as THREE.MeshBasicMaterial).opacity =
        0.5 + Math.sin(t * 12.0) * 0.15;
    }
    if (hologramRef2.current) {
      (hologramRef2.current.material as THREE.MeshBasicMaterial).opacity =
        0.4 + Math.cos(t * 9.0) * 0.15;
    }

    // Rocket thruster plume ignition
    if (launchState === 'ignited' || launchState === 'ascending' || launchState === 'space') {
      if (thrusterFlameRef.current) {
        thrusterFlameRef.current.scale.set(
          1.0 + Math.random() * 0.4,
          2.5 + Math.random() * 1.2,
          1.0 + Math.random() * 0.4
        );
      }
      if (thrusterLightRef.current) {
        thrusterLightRef.current.intensity = 8.0 + Math.random() * 4.0;
      }

      // Animate smoke billows
      if (smokeParticlesRef.current) {
        const pos = smokeParticlesRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < pos.length; i += 3) {
          pos[i + 1] -= 0.15; // Smoke expands downward/outward
          pos[i] += (Math.random() - 0.5) * 0.2;
          pos[i + 2] += (Math.random() - 0.5) * 0.2;
          if (pos[i + 1] < -20) {
            pos[i + 1] = 0;
            pos[i] = (Math.random() - 0.5) * 8;
            pos[i + 2] = (Math.random() - 0.5) * 8;
          }
        }
        smokeParticlesRef.current.geometry.attributes.position.needsUpdate = true;
      }
    }
  });

  const launchTowerMat = new THREE.MeshStandardMaterial({
    color: 0x1d222a,
    metalness: 0.85,
    roughness: 0.3,
  });

  const rocketHullMat = new THREE.MeshStandardMaterial({
    color: 0xe8ecef,
    metalness: 0.7,
    roughness: 0.2,
  });

  const rocketDarkMat = new THREE.MeshStandardMaterial({
    color: 0x111822,
    metalness: 0.9,
    roughness: 0.2,
  });

  const holoMat = new THREE.MeshBasicMaterial({
    color: 0x00ffcc,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide,
  });

  const robotMat = new THREE.MeshStandardMaterial({
    color: 0x443322,
    metalness: 0.8,
    roughness: 0.4,
  });

  return (
    <group name="space-station-and-rocket">
      {/* Heavy Steel Launchpad Concrete Base */}
      <mesh position={[0, -1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[22, 28, 3, 16]} />
        <meshStandardMaterial color={0x12151a} roughness={0.9} />
      </mesh>

      {/* GIANT LAUNCH TOWER & GANTRY ARMS */}
      <group position={[-12, 22, 0]}>
        {/* Main Lattice Tower Column */}
        <mesh castShadow receiveShadow material={launchTowerMat}>
          <boxGeometry args={[4, 48, 4]} />
        </mesh>
        {/* Gantry Swing Arms holding rocket */}
        {[8, 18, 28, 38].map((yHeight, idx) => (
          <group key={idx} position={[4, yHeight - 24, 0]}>
            <mesh castShadow material={launchTowerMat}>
              <boxGeometry args={[8, 0.8, 1.2]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* FLOATING HOLOGRAPHIC CONTROL SCREENS */}
      <group position={[-5, 5, 6]} rotation={[0, 0.4, 0]}>
        <mesh ref={hologramRef1} material={holoMat}>
          <planeGeometry args={[4, 2.5]} />
        </mesh>
      </group>
      <group position={[6, 7, 5]} rotation={[0, -0.5, 0]}>
        <mesh ref={hologramRef2} material={holoMat}>
          <planeGeometry args={[5, 3]} />
        </mesh>
      </group>

      {/* BROKEN WORKER ROBOTS ON LAUNCHPAD */}
      <group position={[5, 0.8, 8]} rotation={[0.4, 0.8, 1.2]}>
        <mesh castShadow material={robotMat}>
          <boxGeometry args={[1.2, 1.8, 1.2]} />
        </mesh>
        <mesh position={[0, 1.2, 0]} material={robotMat}>
          <sphereGeometry args={[0.5, 8, 8]} />
        </mesh>
      </group>

      {/* GIANT ORBITAL ROCKET (WITH DYNAMIC Y-ELEVATION) */}
      <group position={[0, rocketY + 16, 0]} name="titan-rocket">
        {/* Main Cylindrical Body */}
        <mesh castShadow receiveShadow material={rocketHullMat}>
          <cylinderGeometry args={[2.2, 2.2, 28, 24]} />
        </mesh>

        {/* Dark Trim Lines */}
        <mesh position={[0, 8, 0]} material={rocketDarkMat}>
          <cylinderGeometry args={[2.22, 2.22, 1.5, 24]} />
        </mesh>

        {/* Bio-Genesis Capsule Apex (The Last Seed Payload Module) */}
        <group position={[0, 15, 0]}>
          <mesh castShadow material={rocketHullMat}>
            <coneGeometry args={[2.2, 5, 24]} />
          </mesh>
          {/* Glass Viewport revealing glowing green seed inside */}
          <mesh position={[0, -0.5, 1.5]}>
            <sphereGeometry args={[0.6, 16, 16]} />
            <meshBasicMaterial color={0x00ff88} />
          </mesh>
          <pointLight color={0x00ff88} intensity={4.0} distance={12} />
        </group>

        {/* Stabilizing Tail Fins */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]} position={[0, -12, 0]}>
            <mesh position={[2.5, 0, 0]} material={rocketDarkMat}>
              <boxGeometry args={[1.5, 5, 0.2]} />
            </mesh>
          </group>
        ))}

        {/* Thruster Nozzle */}
        <mesh position={[0, -14.5, 0]} material={rocketDarkMat}>
          <cylinderGeometry args={[1.6, 1.2, 2, 16]} />
        </mesh>

        {/* IGNITION PLUME FIRE & LIGHTING */}
        {(launchState === 'ignited' || launchState === 'ascending' || launchState === 'space') && (
          <group position={[0, -17, 0]}>
            <mesh ref={thrusterFlameRef}>
              <coneGeometry args={[1.8, 8, 16]} />
              <meshBasicMaterial color={0xff6600} />
            </mesh>
            <pointLight
              ref={thrusterLightRef}
              color={0xff8800}
              intensity={10.0}
              distance={40}
            />
          </group>
        )}
      </group>

      {/* VOLUMETRIC LAUNCH SMOKE FIELD */}
      {(launchState === 'ignited' || launchState === 'ascending') && (
        <points ref={smokeParticlesRef} position={[0, 0, 0]}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array(
                  Array.from({ length: 300 }, () => [
                    (Math.random() - 0.5) * 16,
                    Math.random() * 8 - 4,
                    (Math.random() - 0.5) * 16,
                  ]).flat()
                ),
                3,
              ]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={1.2}
            color={0xffaa66}
            transparent={true}
            opacity={0.6}
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}
    </group>
  );
}
