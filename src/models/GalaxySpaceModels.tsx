import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GalaxyModelsProps {
  seedGlowIntensity: number;
}

export function GalaxySpaceModels({ seedGlowIntensity }: GalaxyModelsProps) {
  const galaxyRef = useRef<THREE.Points>(null!);
  const nebulaRef = useRef<THREE.Points>(null!);
  const dustRef = useRef<THREE.Points>(null!);
  const blackHoleDiskRef = useRef<THREE.Mesh>(null!);
  const cometGroupRef = useRef<THREE.Group>(null!);
  const gasGiantRef = useRef<THREE.Group>(null!);
  const rocketRef = useRef<THREE.Group>(null!);

  // 1. Millions of Stars Field (10,000 dense particle points with color variation)
  const starPositions = useMemo(() => {
    const count = 10000;
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Distribute stars in a huge sphere
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 120 + Math.random() * 250;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Star temperature color variation (blue, white, cyan, golden)
      const cType = Math.random();
      if (cType < 0.4) {
        // White-blue
        colors[i * 3] = 0.8;
        colors[i * 3 + 1] = 0.9;
        colors[i * 3 + 2] = 1.0;
      } else if (cType < 0.7) {
        // Cyan
        colors[i * 3] = 0.4;
        colors[i * 3 + 1] = 0.9;
        colors[i * 3 + 2] = 1.0;
      } else {
        // Soft yellow/amber
        colors[i * 3] = 1.0;
        colors[i * 3 + 1] = 0.85;
        colors[i * 3 + 2] = 0.6;
      }
    }
    return { pos, colors };
  }, []);

  // 2. Spiral Galaxy Particle System
  const spiralGalaxyData = useMemo(() => {
    const count = 3500;
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const arms = 3;

    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 2) * 55;
      const armIndex = i % arms;
      const spinAngle = r * 0.15;
      const armAngle = (armIndex * 2 * Math.PI) / arms + spinAngle;

      const randomX = (Math.random() - 0.5) * (12 - r * 0.15);
      const randomY = (Math.random() - 0.5) * (6 - r * 0.08);
      const randomZ = (Math.random() - 0.5) * (12 - r * 0.15);

      pos[i * 3] = Math.cos(armAngle) * r + randomX;
      pos[i * 3 + 1] = randomY;
      pos[i * 3 + 2] = Math.sin(armAngle) * r + randomZ;

      // Inner core bright cyan, outer magenta/violet
      const mixedColor = new THREE.Color();
      const coreCol = new THREE.Color(0x00ffff);
      const outerCol = new THREE.Color(0xff00bb);
      mixedColor.lerpColors(coreCol, outerCol, r / 55);

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }
    return { pos, colors };
  }, []);

  // 3. Cosmic Nebula Cloud Particles (Magenta/Cyan/Deep Violet)
  const nebulaData = useMemo(() => {
    const count = 2000;
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 160;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 160;

      const c = new THREE.Color();
      const pick = Math.random();
      if (pick < 0.33) c.setHex(0x9900ff); // Deep violet
      else if (pick < 0.66) c.setHex(0x00ccff); // Electric cyan
      else c.setHex(0xff0077); // Hot magenta

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { pos, colors };
  }, []);

  // 4. Asteroid Field Positions
  const asteroids = useMemo(() => {
    return Array.from({ length: 45 }).map(() => ({
      pos: [
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 120,
      ] as [number, number, number],
      rotSpeed: [
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
      ] as [number, number, number],
      scale: 0.6 + Math.random() * 2.2,
    }));
  }, []);

  // 5. Space Dust Particles
  const dustPositions = useMemo(() => {
    const count = 1200;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 90;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 90;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Rotate galaxy slowly
    if (galaxyRef.current) {
      galaxyRef.current.rotation.y = t * 0.03;
    }

    // Slowly pulse nebula clouds
    if (nebulaRef.current) {
      nebulaRef.current.rotation.y = -t * 0.015;
    }

    // Rotate Black Hole Accretion Disk
    if (blackHoleDiskRef.current) {
      blackHoleDiskRef.current.rotation.z = t * 0.8;
    }

    // Orbit comet through space
    if (cometGroupRef.current) {
      cometGroupRef.current.position.x = Math.sin(t * 0.2) * 50 - 20;
      cometGroupRef.current.position.y = Math.cos(t * 0.25) * 15 + 10;
      cometGroupRef.current.position.z = Math.cos(t * 0.2) * 50 - 30;
    }

    // Rotate Gas Giant and ring
    if (gasGiantRef.current) {
      gasGiantRef.current.rotation.y = t * 0.05;
    }

    // Animate rocket flight wobble
    if (rocketRef.current) {
      rocketRef.current.position.y = Math.sin(t * 1.5) * 0.4;
      rocketRef.current.rotation.z = Math.sin(t * 1.2) * 0.05;
    }
  });

  return (
    <group name="galaxy-space-scene">
      {/* 1. Starfield Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[starPositions.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.35} vertexColors transparent opacity={0.85} sizeAttenuation />
      </points>

      {/* 2. Spiral Galaxy in background: [-60, -20, -90] */}
      <points ref={galaxyRef} position={[-60, -20, -90]} rotation={[0.8, 0.2, 0.4]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[spiralGalaxyData.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[spiralGalaxyData.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.55} vertexColors transparent opacity={0.8} sizeAttenuation />
      </points>

      {/* 3. Volumetric Cosmic Nebulas */}
      <points ref={nebulaRef} position={[0, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nebulaData.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[nebulaData.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={2.5}
          vertexColors
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* 4. Gravitational Black Hole with Accretion Disk: [55, 15, -80] */}
      <group position={[55, 15, -80]}>
        {/* Event Horizon Dark Sphere */}
        <mesh>
          <sphereGeometry args={[7, 32, 32]} />
          <meshBasicMaterial color={0x000000} />
        </mesh>
        {/* Inner Glowing Event Horizon Edge */}
        <mesh>
          <sphereGeometry args={[7.3, 32, 32]} />
          <meshBasicMaterial color={0xff5500} transparent opacity={0.4} />
        </mesh>
        {/* Swirling Accretion Disk */}
        <mesh ref={blackHoleDiskRef} rotation={[1.2, 0.3, 0]}>
          <ringGeometry args={[8, 18, 64]} />
          <meshBasicMaterial color={0xffaa00} side={THREE.DoubleSide} transparent opacity={0.8} />
        </mesh>
        <pointLight color={0xffaa00} intensity={6.0} distance={90} />
      </group>

      {/* 5. Floating Ringed Gas Giant Planet: [-45, 25, -60] */}
      <group ref={gasGiantRef} position={[-45, 25, -60]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[10, 32, 32]} />
          <meshStandardMaterial color={0x2b4c7e} roughness={0.7} metalness={0.2} />
        </mesh>
        {/* Planetary Ring System */}
        <mesh rotation={[1.4, 0.2, 0]}>
          <ringGeometry args={[12.5, 20, 64]} />
          <meshStandardMaterial color={0x5f8dbd} side={THREE.DoubleSide} transparent opacity={0.7} />
        </mesh>
      </group>

      {/* 6. Glowing Comet with Particle Tail */}
      <group ref={cometGroupRef}>
        {/* Ice Nucleus */}
        <mesh>
          <sphereGeometry args={[1.2, 16, 16]} />
          <meshBasicMaterial color={0x99ffff} />
        </mesh>
        <pointLight color={0x00ffff} intensity={5.0} distance={30} />
        {/* Tail Cone */}
        <mesh position={[-3, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[1.5, 12, 16]} />
          <meshBasicMaterial color={0x00aaff} transparent opacity={0.5} />
        </mesh>
      </group>

      {/* 7. Asteroid Belt Field */}
      {asteroids.map((ast, idx) => (
        <group key={idx} position={ast.pos} scale={ast.scale}>
          <mesh castShadow receiveShadow>
            <dodecahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color={0x3a332d} roughness={0.9} metalness={0.1} />
          </mesh>
        </group>
      ))}

      {/* 8. Space Dust */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.18} color={0x00ffcc} transparent opacity={0.5} />
      </points>

      {/* 9. The Star-Bound Rocket Container with Last Seed Capsule */}
      <group ref={rocketRef} position={[0, 0, 0]}>
        {/* Rocket Main Fuselage */}
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.4, 1.4, 12, 20]} />
          <meshStandardMaterial color={0x222a36} metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Nose Cone Payload Section */}
        <mesh position={[0, 0, -7]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[1.4, 3, 20]} />
          <meshStandardMaterial color={0x111620} metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Glass Bio-Genesis Window for Last Seed */}
        <group position={[0, 0, -3]}>
          <mesh>
            <sphereGeometry args={[0.9, 16, 16]} />
            <meshStandardMaterial color={0x001100} roughness={0.1} transparent opacity={0.6} />
          </mesh>

          {/* THE LAST SEED - GLOWS BRIGHTER AS DESTINATION APPROACHES */}
          <mesh>
            <sphereGeometry args={[0.5, 16, 16]} />
            <meshBasicMaterial color={0x00ff88} />
          </mesh>

          {/* Dynamic Light Intensity proportional to seedGlowIntensity */}
          <pointLight color={0x00ff88} intensity={seedGlowIntensity * 6.0} distance={25} />
        </group>

        {/* Plasma Thruster Flame */}
        <group position={[0, 0, 7]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[1.2, 5, 16]} />
            <meshBasicMaterial color={0x00e1ff} />
          </mesh>
          <pointLight color={0x00ccff} intensity={8.0} distance={30} />
        </group>
      </group>
    </group>
  );
}
