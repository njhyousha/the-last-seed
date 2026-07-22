import { useMemo } from 'react';
import * as THREE from 'three';

interface SkyscraperData {
  position: [number, number, number];
  size: [number, number, number];
  rotation: [number, number, number];
  hasHole: boolean;
}

export function DestroyedCity() {
  // Generate a procedural cluster of apocalyptic broken skyscrapers
  const buildings = useMemo<SkyscraperData[]>(() => {
    const list: SkyscraperData[] = [];
    const seed = 42;
    const pseudoRandom = (i: number) => {
      const x = Math.sin(i * 9999 + seed) * 10000;
      return x - Math.floor(x);
    };

    let count = 0;
    for (let x = -45; x <= 35; x += 15) {
      for (let z = -60; z <= 10; z += 15) {
        // Skip central path for traveler cliff view
        if (Math.abs(x - 12) < 18 && Math.abs(z - 5) < 18) continue;

        const randHeight = 25 + pseudoRandom(count++) * 45;
        const width = 8 + pseudoRandom(count++) * 6;
        const depth = 8 + pseudoRandom(count++) * 6;
        const rotY = (pseudoRandom(count++) - 0.5) * 0.3;
        const tiltX = (pseudoRandom(count++) - 0.5) * (pseudoRandom(count) > 0.7 ? 0.2 : 0);

        list.push({
          position: [x + (pseudoRandom(count++) - 0.5) * 4, randHeight / 2 - 1, z + (pseudoRandom(count++) - 0.5) * 4],
          size: [width, randHeight, depth],
          rotation: [tiltX, rotY, 0],
          hasHole: pseudoRandom(count++) > 0.4,
        });
      }
    }
    return list;
  }, []);

  const concreteMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x222020,
    roughness: 0.9,
    metalness: 0.1,
  }), []);

  const rebarMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x111111,
    roughness: 0.7,
    metalness: 0.8,
  }), []);

  const windowGlassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: 0x1a2b3c,
    metalness: 0.9,
    roughness: 0.2,
    transmission: 0.3,
    transparent: true,
    opacity: 0.6,
  }), []);

  return (
    <group name="destroyed-city">
      {buildings.map((b, idx) => (
        <group key={idx} position={b.position} rotation={b.rotation as [number, number, number]}>
          {/* Main Tower Box */}
          <mesh castShadow receiveShadow material={concreteMat}>
            <boxGeometry args={b.size} />
          </mesh>

          {/* Destroyed top section / jagged damage */}
          <mesh position={[0, b.size[1] / 2 + 1.5, 0]} material={concreteMat}>
            <coneGeometry args={[b.size[0] * 0.45, 3, 4]} />
          </mesh>

          {/* Steel Rebar / Exposed Girders sticking out from top */}
          <group position={[b.size[0] * 0.2, b.size[1] / 2 + 2, b.size[2] * 0.2]}>
            <mesh material={rebarMat}>
              <cylinderGeometry args={[0.08, 0.08, 4, 6]} />
            </mesh>
            <mesh position={[0.4, -0.5, -0.3]} rotation={[0.2, 0, 0.4]} material={rebarMat}>
              <cylinderGeometry args={[0.06, 0.06, 3, 6]} />
            </mesh>
          </group>

          {/* Broken window grid accents */}
          {b.hasHole && (
            <mesh position={[0, 0, b.size[2] / 2 + 0.05]} material={windowGlassMat}>
              <planeGeometry args={[b.size[0] * 0.8, b.size[1] * 0.7]} />
            </mesh>
          )}
        </group>
      ))}

      {/* Ruined Highway Overpass section */}
      <group position={[-10, 3, -15]} rotation={[0, 0.4, -0.05]}>
        <mesh castShadow receiveShadow material={concreteMat}>
          <boxGeometry args={[40, 2, 8]} />
        </mesh>
        {/* Supporting pillar */}
        <mesh position={[-12, -4, 0]} castShadow material={concreteMat}>
          <cylinderGeometry args={[1.5, 1.8, 8, 8]} />
        </mesh>
        {/* Broken snapped section */}
        <mesh position={[18, -3, 0]} rotation={[0, 0, -0.4]} castShadow material={concreteMat}>
          <boxGeometry args={[15, 1.8, 8]} />
        </mesh>
      </group>
    </group>
  );
}
