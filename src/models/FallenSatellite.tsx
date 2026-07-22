import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function FallenSatellite() {
  const beaconLightRef = useRef<THREE.PointLight>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (beaconLightRef.current) {
      // Emergency flickering beacon signal
      const flicker = (Math.sin(t * 8.0) > 0.3 ? 2.5 : 0.2) + Math.sin(t * 25.0) * 0.3;
      beaconLightRef.current.intensity = Math.max(0, flicker);
    }
  });

  const satMat = new THREE.MeshStandardMaterial({
    color: 0x3a3a3a,
    metalness: 0.85,
    roughness: 0.25,
  });

  const solarPanelMat = new THREE.MeshStandardMaterial({
    color: 0x0a2244,
    metalness: 0.9,
    roughness: 0.1,
    emissive: 0x001133,
  });

  const dishMat = new THREE.MeshStandardMaterial({
    color: 0x555555,
    metalness: 0.8,
    roughness: 0.3,
  });

  return (
    // Crashed solar orbital satellite tilted against the highway shoulder: [8, 2, -18]
    <group position={[8, 3.5, -18]} rotation={[0.4, -0.6, 0.3]} name="fallen-satellite">
      {/* Central Satellite Body Cylinder */}
      <mesh castShadow receiveShadow material={satMat}>
        <cylinderGeometry args={[1.8, 1.8, 6, 12]} />
      </mesh>

      {/* Main Parabolic Dish */}
      <group position={[0, 3.8, 0]} rotation={[0.5, 0, 0]}>
        <mesh castShadow material={dishMat}>
          <cylinderGeometry args={[3.2, 0.4, 0.8, 16]} />
        </mesh>
        {/* Dish Sensor Feed Antenna */}
        <mesh position={[0, 1.2, 0]} material={satMat}>
          <coneGeometry args={[0.2, 1.8, 8]} />
        </mesh>

        {/* Flickering Emergency Beacon Light */}
        <pointLight
          ref={beaconLightRef}
          color={0x3388ff}
          intensity={2.0}
          distance={16}
          position={[0, 1.8, 0]}
        />
        <mesh position={[0, 1.8, 0]}>
          <sphereGeometry args={[0.2, 8, 8]} />
          <meshBasicMaterial color={0x0088ff} />
        </mesh>
      </group>

      {/* Shattered Left Solar Array Wing */}
      <group position={[-5, 0, 0]} rotation={[0, 0, 0.2]}>
        <mesh castShadow material={solarPanelMat}>
          <boxGeometry args={[7, 0.1, 2.5]} />
        </mesh>
      </group>

      {/* Broken Bent Right Solar Array Wing */}
      <group position={[4.5, -1, 0]} rotation={[0.3, 0.2, -0.6]}>
        <mesh castShadow material={solarPanelMat}>
          <boxGeometry args={[6, 0.1, 2.5]} />
        </mesh>
      </group>
    </group>
  );
}
