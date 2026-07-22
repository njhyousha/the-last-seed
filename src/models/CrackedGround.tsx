import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CrackedGroundShaderMaterial } from '../shaders/crackedGroundShader';

export function CrackedGround() {
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <group name="cracked-ground-terrain">
      {/* Main Ground Plane with Cracked Shader */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[160, 160, 128, 128]} />
        <shaderMaterial
          ref={materialRef}
          args={[CrackedGroundShaderMaterial]}
          transparent={false}
        />
      </mesh>

      {/* Promontory / Cliff Ridge where the Traveler stands holding the Last Seed */}
      <group position={[12, 0, 5]}>
        {/* Main jagged cliff base */}
        <mesh position={[0, 3, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[4.5, 7.5, 6, 9]} />
          <meshStandardMaterial color={0x1d1b1a} roughness={0.92} metalness={0.1} />
        </mesh>

        {/* Top cliff overhang platform where Traveler stands */}
        <mesh position={[0, 6, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[3.8, 4.8, 1.2, 8]} />
          <meshStandardMaterial color={0x161514} roughness={0.95} />
        </mesh>

        {/* Jagged rock boulders forming natural frame around traveler */}
        <mesh position={[-2.5, 6.8, -1.8]} rotation={[0.3, 0.4, 0.1]} castShadow>
          <dodecahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial color={0x1f1d1c} roughness={0.9} />
        </mesh>
        <mesh position={[2.8, 6.6, -1.2]} rotation={[-0.2, 0.6, -0.3]} castShadow>
          <dodecahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial color={0x191817} roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}
