import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CapsuleSeedShaderMaterial } from '../shaders/capsuleSeedShader';

export function TravelerWithCapsule() {
  const seedMaterialRef = useRef<THREE.ShaderMaterial>(null!);
  const greenLightRef = useRef<THREE.PointLight>(null!);
  const spotLightRef = useRef<THREE.SpotLight>(null!);
  const particlesRef = useRef<THREE.Points>(null!);

  // Animate seed pulse and green illumination dynamics
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (seedMaterialRef.current) {
      seedMaterialRef.current.uniforms.uTime.value = t;
    }

    if (greenLightRef.current) {
      // Gentle bio-luminescent breathing pulse for light intensity
      const pulse = 3.5 + Math.sin(t * 3.0) * 0.8 + Math.cos(t * 5.2) * 0.3;
      greenLightRef.current.intensity = pulse;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.4;
      particlesRef.current.rotation.z = Math.sin(t * 0.3) * 0.2;
    }
  });

  // Create orbiting bio-energy particles around the capsule
  const particleGeometry = useRef(() => {
    const count = 35;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const radius = 0.5 + Math.random() * 0.4;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
      positions[i * 3 + 2] = Math.sin(theta) * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  });

  const travelerMat = new THREE.MeshStandardMaterial({
    color: 0x121110,
    roughness: 0.85,
    metalness: 0.2,
  });

  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x1c1a18,
    roughness: 0.9,
  });

  const capsuleGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x88ffcc,
    transparent: true,
    opacity: 0.35,
    roughness: 0.1,
    transmission: 0.9,
    ior: 1.5,
    thickness: 0.5,
  });

  const capsuleFrameMat = new THREE.MeshStandardMaterial({
    color: 0x334433,
    metalness: 0.9,
    roughness: 0.3,
  });

  return (
    // Position on top of cliff overhang: [12, 6.6, 5]
    <group position={[12, 6.6, 5]} name="traveler-holding-seed">
      {/* Traveler Silhouette Figure */}
      <group position={[0, 0, 0]}>
        {/* Legs / Boots */}
        <mesh position={[-0.25, 0.6, 0]} castShadow material={travelerMat}>
          <cylinderGeometry args={[0.12, 0.16, 1.2, 8]} />
        </mesh>
        <mesh position={[0.25, 0.6, 0]} castShadow material={travelerMat}>
          <cylinderGeometry args={[0.12, 0.16, 1.2, 8]} />
        </mesh>

        {/* Torso & Weathered Long Coat */}
        <mesh position={[0, 1.6, 0]} castShadow material={coatMat}>
          <cylinderGeometry args={[0.3, 0.45, 1.2, 9]} />
        </mesh>
        {/* Flaring coat tails in post-apocalyptic wind */}
        <mesh position={[0.15, 1.2, -0.3]} rotation={[0.4, 0, 0.2]} castShadow material={coatMat}>
          <coneGeometry args={[0.4, 1.1, 7]} />
        </mesh>

        {/* Hood & Head */}
        <mesh position={[0, 2.35, 0.05]} castShadow material={coatMat}>
          <sphereGeometry args={[0.26, 12, 12]} />
        </mesh>

        {/* Raised Arms holding up the glowing capsule */}
        <group position={[0, 2.0, 0]}>
          {/* Left Arm extended forward/up */}
          <mesh position={[-0.2, 0.3, 0.35]} rotation={[-0.8, -0.2, 0.3]} castShadow material={coatMat}>
            <cylinderGeometry args={[0.08, 0.1, 0.7, 8]} />
          </mesh>
          {/* Right Arm extended forward/up */}
          <mesh position={[0.2, 0.3, 0.35]} rotation={[-0.8, 0.2, -0.3]} castShadow material={coatMat}>
            <cylinderGeometry args={[0.08, 0.1, 0.7, 8]} />
          </mesh>
        </group>
      </group>

      {/* THE GLOWING GREEN CAPSULE WITH THE LAST SEED */}
      <group position={[0, 2.7, 0.55]} name="glowing-green-capsule">
        {/* Metallic end caps */}
        <mesh position={[0, 0.35, 0]} material={capsuleFrameMat}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 12]} />
        </mesh>
        <mesh position={[0, -0.35, 0]} material={capsuleFrameMat}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 12]} />
        </mesh>

        {/* Glass Outer Shield */}
        <mesh material={capsuleGlassMat}>
          <cylinderGeometry args={[0.22, 0.22, 0.7, 16]} />
        </mesh>

        {/* Inside: The Last Seed (Glowing Organic Nucleus) */}
        <mesh scale={[0.14, 0.22, 0.14]}>
          <dodecahedronGeometry args={[1, 2]} />
          <shaderMaterial
            ref={seedMaterialRef}
            args={[CapsuleSeedShaderMaterial]}
            transparent={true}
          />
        </mesh>

        {/* Green PointLight illuminating traveler and nearby cliff face */}
        <pointLight
          ref={greenLightRef}
          color={0x00ff88}
          intensity={4.0}
          distance={18}
          decay={1.8}
          castShadow
          shadow-bias={-0.001}
        />

        {/* Downward Spotlight casting shadow of traveler onto cliff */}
        <spotLight
          ref={spotLightRef}
          color={0x02ff77}
          intensity={5.0}
          angle={0.8}
          penumbra={0.5}
          position={[0, 0.5, 0]}
          target-position={[0, -2.5, 0]}
        />

        {/* Orbiting Bio-Energy Particles */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array(
                  Array.from({ length: 90 }, (_, i) => {
                    const angle = (i / 30) * Math.PI * 2;
                    const r = 0.35 + (i % 3) * 0.12;
                    return [
                      Math.cos(angle) * r,
                      ((i % 5) - 2) * 0.15,
                      Math.sin(angle) * r,
                    ];
                  }).flat()
                ),
                3,
              ]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.06}
            color={0x00ffaa}
            transparent={true}
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </group>
  );
}
