import { useMemo } from 'react';
import * as THREE from 'three';

interface DeadTreeData {
  pos: [number, number, number];
  scale: number;
  rotY: number;
  tilt: [number, number, number];
}

export function BurnedForest() {
  const trees = useMemo<DeadTreeData[]>(() => {
    const list: DeadTreeData[] = [];
    let count = 0;
    const pseudoRand = (i: number) => {
      const x = Math.sin(i * 1234.567 + 888) * 10000;
      return x - Math.floor(x);
    };

    // Scatter burned trees around the landscape
    for (let i = 0; i < 45; i++) {
      const x = (pseudoRand(count++) - 0.5) * 80;
      const z = (pseudoRand(count++) - 0.5) * 80;
      // Keep clear of traveler cliff ridge
      if (Math.abs(x - 12) < 10 && Math.abs(z - 5) < 10) continue;

      const scale = 0.8 + pseudoRand(count++) * 0.9;
      const rotY = pseudoRand(count++) * Math.PI * 2;
      const tiltX = (pseudoRand(count++) - 0.5) * 0.25;
      const tiltZ = (pseudoRand(count++) - 0.5) * 0.25;

      list.push({
        pos: [x, 0, z],
        scale,
        rotY,
        tilt: [tiltX, rotY, tiltZ],
      });
    }
    return list;
  }, []);

  const charMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x141212,
    roughness: 0.95,
    metalness: 0.05,
  }), []);

  const ashTipMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x3d3835,
    roughness: 0.9,
  }), []);

  return (
    <group name="burned-forest">
      {trees.map((t, idx) => (
        <group key={idx} position={t.pos} scale={t.scale} rotation={t.tilt}>
          {/* Main Trunk */}
          <mesh castShadow receiveShadow position={[0, 3, 0]} material={charMat}>
            <cylinderGeometry args={[0.2, 0.5, 6, 7]} />
          </mesh>

          {/* Bare crooked branch 1 */}
          <group position={[0, 4.5, 0]} rotation={[0.4, 0.8, 0.3]}>
            <mesh castShadow material={charMat}>
              <cylinderGeometry args={[0.08, 0.18, 3, 6]} />
            </mesh>
            {/* Small branch tip */}
            <mesh position={[0, 1.8, 0]} rotation={[-0.3, 0.5, -0.2]} material={ashTipMat}>
              <cylinderGeometry args={[0.02, 0.07, 1.8, 5]} />
            </mesh>
          </group>

          {/* Bare crooked branch 2 */}
          <group position={[0, 3.8, 0]} rotation={[-0.5, -0.6, -0.4]}>
            <mesh castShadow material={charMat}>
              <cylinderGeometry args={[0.07, 0.16, 2.5, 6]} />
            </mesh>
          </group>

          {/* Fallen burnt branch on ground */}
          {idx % 3 === 0 && (
            <mesh position={[1, 0.2, 0.5]} rotation={[1.5, 0.3, 0.8]} castShadow material={charMat}>
              <cylinderGeometry args={[0.08, 0.14, 3.5, 6]} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
