import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NewPlanetProps {
  travelerState: 'walking' | 'kneeling';
}

export function NewPlanetModels({ travelerState }: NewPlanetProps) {
  const floatingRocksRef = useRef<THREE.Group>(null!);
  const crystalLakeMatRef = useRef<THREE.MeshStandardMaterial>(null!);
  const cloudsRef = useRef<THREE.Group>(null!);
  const travelerRef = useRef<THREE.Group>(null!);
  const seedLightRef = useRef<THREE.PointLight>(null!);

  // Floating Anti-Gravity Rocks Data
  const floatingRocks = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      pos: [
        (Math.sin(i * 1.2) * 22) + (i % 2 === 0 ? 6 : -6),
        4 + (i % 3) * 2.5,
        -15 + (Math.cos(i * 1.5) * 18),
      ] as [number, number, number],
      scale: 0.8 + (i % 4) * 0.5,
      rotOffset: i * 0.5,
    }));
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Hover floating anti-gravity rocks
    if (floatingRocksRef.current) {
      floatingRocksRef.current.children.forEach((child, idx) => {
        child.position.y += Math.sin(t * 1.2 + idx) * 0.008;
        child.rotation.y += 0.003;
      });
    }

    // Shimmer crystal lake surface
    if (crystalLakeMatRef.current) {
      crystalLakeMatRef.current.roughness = 0.15 + Math.sin(t * 1.5) * 0.05;
    }

    // Soft sky cloud drift
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = t * 0.01;
    }

    // Animate traveler walking vs kneeling transition
    if (travelerRef.current) {
      if (travelerState === 'walking') {
        // Walk smoothly towards altar at [0, 0, -22]
        if (travelerRef.current.position.z > -16) {
          travelerRef.current.position.z -= 0.04;
          // Walk wobble
          travelerRef.current.position.y = Math.abs(Math.sin(t * 6.0)) * 0.15;
        } else {
          travelerRef.current.position.y = 0;
        }
        travelerRef.current.rotation.x = 0;
      } else if (travelerState === 'kneeling') {
        // Lower posture at altar
        travelerRef.current.position.set(0, -0.4, -18);
        travelerRef.current.rotation.x = 0.35; // Kneel tilt forward
      }
    }

    // Pulse seed light in traveler's hands
    if (seedLightRef.current) {
      seedLightRef.current.intensity = 3.0 + Math.sin(t * 3.0) * 1.2;
    }
  });

  const mountainMat = new THREE.MeshStandardMaterial({
    color: 0x223040,
    roughness: 0.85,
    metalness: 0.1,
  });

  const grassValleyMat = new THREE.MeshStandardMaterial({
    color: 0x18241e,
    roughness: 0.9,
    metalness: 0.05,
  });

  const floatingRockMat = new THREE.MeshStandardMaterial({
    color: 0x3d3248,
    roughness: 0.6,
    metalness: 0.3,
  });

  const runeGlowMat = new THREE.MeshBasicMaterial({
    color: 0x00ffcc,
  });

  const altarMat = new THREE.MeshStandardMaterial({
    color: 0x2a2835,
    roughness: 0.4,
    metalness: 0.6,
  });

  return (
    <group name="new-planet-models">
      {/* 1. Valley Ground Surface */}
      <mesh position={[0, -1, 0]} receiveShadow castShadow material={grassValleyMat}>
        <cylinderGeometry args={[80, 95, 2, 32]} />
      </mesh>

      {/* 2. Pristine Crystal Lake Basin: [0, -0.2, -5] */}
      <mesh position={[0, -0.1, -5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[18, 32]} />
        <meshStandardMaterial
          ref={crystalLakeMatRef}
          color={0x00c8e6}
          roughness={0.15}
          metalness={0.8}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* 3. Mountain Ranges Around Horizon */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 12;
        const radius = 65;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        const height = 28 + (i % 3) * 10;
        return (
          <group key={i} position={[x, height / 2 - 2, z]}>
            <mesh castShadow receiveShadow material={mountainMat}>
              <coneGeometry args={[16 + (i % 2) * 6, height, 5]} />
            </mesh>
          </group>
        );
      })}

      {/* 4. Floating Anti-Gravity Monoliths */}
      <group ref={floatingRocksRef}>
        {floatingRocks.map((rock, idx) => (
          <group key={idx} position={rock.pos} scale={rock.scale}>
            <mesh castShadow receiveShadow material={floatingRockMat}>
              <dodecahedronGeometry args={[1.6, 1]} />
            </mesh>
            {/* Glowing Ancient Rune Strips on Floating Stones */}
            <mesh position={[0, 0, 1.62]}>
              <boxGeometry args={[0.2, 1.2, 0.05]} />
              <primitive object={runeGlowMat} attach="material" />
            </mesh>
          </group>
        ))}
      </group>

      {/* 5. Sacred Altar Sanctuary at [0, 0, -20] */}
      <group position={[0, 0, -20]}>
        {/* Tiered Stone Pedestal */}
        <mesh position={[0, 0.3, 0]} receiveShadow castShadow material={altarMat}>
          <cylinderGeometry args={[4, 5, 0.8, 16]} />
        </mesh>
        <mesh position={[0, 0.9, 0]} receiveShadow castShadow material={altarMat}>
          <cylinderGeometry args={[2.5, 3.2, 0.6, 16]} />
        </mesh>
        {/* Central Planting Basin Bowl */}
        <mesh position={[0, 1.4, 0]} receiveShadow material={altarMat}>
          <cylinderGeometry args={[1.2, 0.8, 0.4, 16]} />
        </mesh>
        {/* Soft Sacred Altar Light */}
        <pointLight color={0x00ffcc} intensity={2.5} distance={15} position={[0, 2, 0]} />
      </group>

      {/* 6. Celestial Double Moons & Sky Clouds */}
      <group position={[35, 45, -70]}>
        {/* Primary Ice Moon */}
        <mesh>
          <sphereGeometry args={[12, 32, 32]} />
          <meshBasicMaterial color={0xaaddff} />
        </mesh>
        {/* Secondary Cyan Sister Moon */}
        <mesh position={[-25, -10, 15]}>
          <sphereGeometry args={[6, 24, 24]} />
          <meshBasicMaterial color={0x00eedd} />
        </mesh>
      </group>

      {/* Soft Sky Clouds */}
      <group ref={cloudsRef} position={[0, 30, 0]}>
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh
            key={i}
            position={[
              (Math.sin(i) * 50),
              (i % 2) * 5,
              (Math.cos(i) * 50),
            ]}
          >
            <sphereGeometry args={[8 + i * 2, 12, 12]} />
            <meshStandardMaterial
              color={0x7799bb}
              transparent
              opacity={0.3}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* 7. The Traveler (Kael) Walking / Kneeling Model */}
      <group ref={travelerRef} position={[0, 0, 0]}>
        {/* Cloaked Body */}
        <mesh position={[0, 1.6, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.6, 2.2, 12]} />
          <meshStandardMaterial color={0x1e262a} roughness={0.8} />
        </mesh>

        {/* Head Hood */}
        <mesh position={[0, 2.8, 0]} castShadow>
          <sphereGeometry args={[0.35, 12, 12]} />
          <meshStandardMaterial color={0x12181b} roughness={0.9} />
        </mesh>

        {/* Arms Holding Last Seed Capsule */}
        <group position={[0, 2.0, -0.4]}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.35, 16, 16]} />
            <meshBasicMaterial color={0x00ff88} />
          </mesh>
          <pointLight ref={seedLightRef} color={0x00ff88} intensity={3.5} distance={12} />
        </group>
      </group>
    </group>
  );
}
