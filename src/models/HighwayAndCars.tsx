import { useMemo } from 'react';
import * as THREE from 'three';

interface CarData {
  pos: [number, number, number];
  rotY: number;
  color: number;
  rustLevel: number;
}

export function HighwayAndCars() {
  const cars = useMemo<CarData[]>(() => {
    const list: CarData[] = [];
    const colors = [0x552211, 0x333333, 0x664422, 0x223344, 0x441111];
    let seed = 123;
    const rnd = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    // Scatter abandoned cars along the highway deck
    for (let i = -60; i <= 60; i += 12) {
      if (Math.abs(i) < 6) continue; // Leave central path clear for traveler

      const offsetX = (rnd() - 0.5) * 6;
      const rotY = (rnd() - 0.5) * 0.8;
      const col = colors[Math.floor(rnd() * colors.length)];

      list.push({
        pos: [offsetX, 0.8, i],
        rotY,
        color: col,
        rustLevel: 0.7 + rnd() * 0.3,
      });
    }
    return list;
  }, []);

  const asphaltMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x1f1d1b,
        roughness: 0.95,
        metalness: 0.05,
      }),
    []
  );

  const rustMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x4a2a1a,
        roughness: 0.9,
        metalness: 0.2,
      }),
    []
  );

  const yellowLineMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: 0xd4a017,
        opacity: 0.4,
        transparent: true,
      }),
    []
  );

  const barrierMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x2d2b29,
        roughness: 0.8,
        metalness: 0.5,
      }),
    []
  );

  return (
    <group name="highway-and-cars">
      {/* Elevated Highway Bridge Deck */}
      <mesh position={[0, 0, 0]} receiveShadow castShadow material={asphaltMat}>
        <boxGeometry args={[14, 1.2, 140]} />
      </mesh>

      {/* Cracked Broken Section in the middle of highway */}
      <group position={[0, -0.6, 25]}>
        <mesh rotation={[0.2, 0, 0.1]} material={asphaltMat} castShadow>
          <boxGeometry args={[13.5, 1, 15]} />
        </mesh>
      </group>

      {/* Highway Yellow Center Divider Stripe */}
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh key={i} position={[0, 0.62, -65 + i * 9]} material={yellowLineMat}>
          <planeGeometry args={[0.3, 4]} />
        </mesh>
      ))}

      {/* Guardrails on sides */}
      <group position={[-6.8, 1.2, 0]}>
        <mesh material={barrierMat} castShadow>
          <boxGeometry args={[0.4, 0.8, 140]} />
        </mesh>
      </group>
      <group position={[6.8, 1.2, 0]}>
        <mesh material={barrierMat} castShadow>
          <boxGeometry args={[0.4, 0.8, 140]} />
        </mesh>
      </group>

      {/* Massive Concrete Highway Pillars support underneath */}
      {[-45, -15, 15, 45].map((zPos, idx) => (
        <group key={idx} position={[0, -12, zPos]}>
          <mesh material={asphaltMat} castShadow receiveShadow>
            <cylinderGeometry args={[2.5, 3.2, 24, 8]} />
          </mesh>
          <mesh position={[0, 11, 0]} material={asphaltMat} castShadow>
            <boxGeometry args={[18, 2, 4]} />
          </mesh>
        </group>
      ))}

      {/* Rusted Vehicle Models along the highway */}
      {cars.map((car, idx) => (
        <group key={idx} position={car.pos} rotation={[0, car.rotY, 0]}>
          {/* Main Car Body */}
          <mesh castShadow receiveShadow material={rustMat}>
            <boxGeometry args={[2.2, 1.1, 4.2]} />
          </mesh>
          {/* Car Cabin Roof */}
          <mesh position={[0, 0.8, -0.2]} castShadow material={rustMat}>
            <boxGeometry args={[1.9, 0.8, 2.2]} />
          </mesh>
          {/* Wheels */}
          {[-0.95, 0.95].map((x) =>
            [-1.3, 1.3].map((z, wIdx) => (
              <mesh
                key={wIdx}
                position={[x, -0.4, z]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
              >
                <cylinderGeometry args={[0.4, 0.4, 0.3, 10]} />
                <meshStandardMaterial color={0x111111} roughness={0.9} />
              </mesh>
            ))
          )}
        </group>
      ))}
    </group>
  );
}
