import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RebirthPlanetModelsProps {
  progress: number; // 0.0 (planted) to 1.0 (fully bloomed living planet)
  isSpaceView: boolean; // whether camera is zooming out to space view
}

export function RebirthPlanetModels({ progress, isSpaceView }: RebirthPlanetModelsProps) {
  const energyRingRef = useRef<THREE.Mesh>(null!);
  const riverWaterRef = useRef<THREE.MeshStandardMaterial>(null!);
  const treesGroupRef = useRef<THREE.Group>(null!);
  const flowersGroupRef = useRef<THREE.Group>(null!);
  const grassGroupRef = useRef<THREE.Group>(null!);
  const birdsGroupRef = useRef<THREE.Group>(null!);
  const butterfliesGroupRef = useRef<THREE.Group>(null!);
  const leavesRef = useRef<THREE.Points>(null!);
  const rainbowRef = useRef<THREE.Mesh>(null!);
  const livingPlanetRef = useRef<THREE.Group>(null!);
  const waterfallParticlesRef = useRef<THREE.Points>(null!);

  // 1. Growing Grass Instances Positions
  const grassPositions = useMemo(() => {
    const count = 350;
    const items = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 2 + Math.random() * 45;
      items.push({
        x: Math.sin(angle) * r,
        z: Math.cos(angle) * r,
        rot: Math.random() * Math.PI,
        scale: 0.6 + Math.random() * 0.8,
      });
    }
    return items;
  }, []);

  // 2. Blooming Flowers Positions & Colors
  const flowerItems = useMemo(() => {
    const count = 120;
    const colors = [0xff66aa, 0xffdd44, 0x00ffff, 0xaa55ff, 0xff3366];
    const items = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 38;
      items.push({
        x: Math.sin(angle) * r,
        z: Math.cos(angle) * r,
        color: colors[i % colors.length],
        scale: 0.4 + Math.random() * 0.6,
      });
    }
    return items;
  }, []);

  // 3. Growing Giant Ancient Trees Positions
  const treeItems = useMemo(() => {
    return [
      { pos: [-12, 0, -15], maxScale: 3.2 },
      { pos: [14, 0, -18], maxScale: 3.5 },
      { pos: [-20, 0, -5], maxScale: 2.8 },
      { pos: [22, 0, -8], maxScale: 3.0 },
      { pos: [-8, 0, -32], maxScale: 4.0 },
      { pos: [10, 0, -35], maxScale: 4.2 },
      { pos: [0, 0, -38], maxScale: 4.5 },
      { pos: [-30, 0, -22], maxScale: 3.6 },
      { pos: [32, 0, -25], maxScale: 3.8 },
    ];
  }, []);

  // 4. Flying Birds Swarm Data
  const birdItems = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      offset: i * 0.25,
      speed: 0.8 + Math.random() * 0.4,
      radius: 18 + Math.random() * 20,
      altitude: 15 + Math.random() * 12,
    }));
  }, []);

  // 5. Butterfly Fluttering Items
  const butterflyItems = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      x: (Math.random() - 0.5) * 30,
      z: -10 + (Math.random() - 0.5) * 30,
      y: 1.5 + Math.random() * 3.5,
      speed: 1.2 + Math.random() * 1.5,
    }));
  }, []);

  // 6. Floating Drifting Leaves Particles
  const leafPositions = useMemo(() => {
    const count = 250;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = 1 + Math.random() * 25;
      pos[i * 3 + 2] = -15 + (Math.random() - 0.5) * 60;
    }
    return pos;
  }, []);

  // 7. Waterfall Spray Mist Particles
  const waterfallPositions = useMemo(() => {
    const count = 180;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 1] = Math.random() * 12;
      pos[i * 3 + 2] = -30 + (Math.random() - 0.5) * 2;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // 1. Expanding Green Bio-Energy Surge Ring
    if (energyRingRef.current) {
      const ringScale = Math.min(1.0, progress * 2.5) * 110;
      energyRingRef.current.scale.set(ringScale, ringScale, 1);
      (energyRingRef.current.material as THREE.MeshBasicMaterial).opacity = Math.max(
        0,
        1.0 - progress * 1.2
      );
    }

    // 2. Growing Trees animation
    if (treesGroupRef.current) {
      const treeScaleProgress = Math.min(1.0, Math.max(0, (progress - 0.15) * 2.0));
      treesGroupRef.current.children.forEach((tree, idx) => {
        const targetScale = treeItems[idx].maxScale * treeScaleProgress;
        tree.scale.set(targetScale, targetScale, targetScale);
        tree.rotation.y = Math.sin(t * 1.5 + idx) * 0.05; // Gentle wind sway
      });
    }

    // 3. Blooming Flowers
    if (flowersGroupRef.current) {
      const flowerProgress = Math.min(1.0, Math.max(0, (progress - 0.1) * 2.5));
      flowersGroupRef.current.children.forEach((flower, idx) => {
        const s = flowerItems[idx].scale * flowerProgress;
        flower.scale.set(s, s, s);
      });
    }

    // 4. Growing Grass Blades
    if (grassGroupRef.current) {
      const grassProgress = Math.min(1.0, Math.max(0, (progress - 0.05) * 2.8));
      grassGroupRef.current.children.forEach((blade, idx) => {
        const item = grassPositions[idx];
        blade.scale.set(item.scale * grassProgress, item.scale * grassProgress, item.scale * grassProgress);
        blade.rotation.z = Math.sin(t * 3.0 + idx) * 0.1; // Wind movement
      });
    }

    // 5. River Flow & Shimmer
    if (riverWaterRef.current) {
      riverWaterRef.current.roughness = 0.1 + Math.sin(t * 2.0) * 0.05;
    }

    // 6. Waterfall Spray animation
    if (waterfallParticlesRef.current) {
      const positions = waterfallParticlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < 180; i++) {
        positions[i * 3 + 1] -= 0.15;
        if (positions[i * 3 + 1] < 0) {
          positions[i * 3 + 1] = 12;
        }
      }
      waterfallParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // 7. Flying Birds Swarm Flight Path
    if (birdsGroupRef.current) {
      birdsGroupRef.current.children.forEach((bird, idx) => {
        const item = birdItems[idx];
        const angle = t * item.speed * 0.3 + item.offset;
        bird.position.x = Math.sin(angle) * item.radius;
        bird.position.z = -15 + Math.cos(angle) * item.radius;
        bird.position.y = item.altitude + Math.sin(t * 2 + idx) * 1.5;
        bird.rotation.y = angle + Math.PI / 2;
        // Wing flap animation
        const wingLeft = bird.children[0];
        const wingRight = bird.children[1];
        if (wingLeft && wingRight) {
          wingLeft.rotation.z = Math.sin(t * 12 + idx) * 0.6;
          wingRight.rotation.z = -Math.sin(t * 12 + idx) * 0.6;
        }
      });
    }

    // 8. Butterflies Fluttering
    if (butterfliesGroupRef.current) {
      butterfliesGroupRef.current.children.forEach((b, idx) => {
        const item = butterflyItems[idx];
        b.position.x = item.x + Math.sin(t * item.speed + idx) * 2.5;
        b.position.z = item.z + Math.cos(t * item.speed + idx) * 2.5;
        b.position.y = item.y + Math.sin(t * 4 + idx) * 0.5;
      });
    }

    // 9. Drifting Leaves Particles
    if (leavesRef.current) {
      const leafArr = leavesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < 250; i++) {
        leafArr[i * 3] += Math.sin(t + i) * 0.02;
        leafArr[i * 3 + 1] -= 0.03;
        leafArr[i * 3 + 2] += Math.cos(t + i) * 0.02;
        if (leafArr[i * 3 + 1] < 0) {
          leafArr[i * 3 + 1] = 20;
        }
      }
      leavesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // 10. Rainbow Arc Fade-In
    if (rainbowRef.current) {
      const rainbowAlpha = Math.min(0.75, Math.max(0, (progress - 0.4) * 2.0));
      (rainbowRef.current.material as THREE.MeshBasicMaterial).opacity = rainbowAlpha;
    }

    // 11. Living Planet Space View Rotation
    if (livingPlanetRef.current) {
      livingPlanetRef.current.rotation.y = t * 0.08;
    }
  });

  return (
    <group name="rebirth-scene">
      {!isSpaceView ? (
        /* SURFACE VALLEY REBIRTH VIEW */
        <group>
          {/* Rebirth Energy Ring Wave */}
          <mesh
            ref={energyRingRef}
            position={[0, 0.4, -20]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.2, 2.5, 64]} />
            <meshBasicMaterial
              color={0x00ff88}
              side={THREE.DoubleSide}
              transparent
              opacity={1}
            />
          </mesh>

          {/* Lush Reborn Grass Ground Surface */}
          <mesh position={[0, -1, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[85, 100, 2, 32]} />
            <meshStandardMaterial
              color={progress > 0.1 ? 0x228b22 : 0x18241e}
              roughness={0.7}
              metalness={0.1}
            />
          </mesh>

          {/* Sprouting Grass Blades */}
          <group ref={grassGroupRef}>
            {grassPositions.map((item, idx) => (
              <mesh
                key={idx}
                position={[item.x, 0.1, item.z]}
                rotation={[0, item.rot, 0]}
              >
                <coneGeometry args={[0.08, 0.8, 3]} />
                <meshStandardMaterial color={0x32cd32} roughness={0.6} />
              </mesh>
            ))}
          </group>

          {/* Blooming Flowers */}
          <group ref={flowersGroupRef}>
            {flowerItems.map((item, idx) => (
              <group key={idx} position={[item.x, 0.2, item.z]}>
                {/* Stem */}
                <mesh position={[0, 0.2, 0]}>
                  <cylinderGeometry args={[0.03, 0.03, 0.4, 6]} />
                  <meshStandardMaterial color={0x228b22} />
                </mesh>
                {/* Blossom Petals */}
                <mesh position={[0, 0.4, 0]}>
                  <sphereGeometry args={[0.18, 12, 12]} />
                  <meshStandardMaterial color={item.color} roughness={0.3} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Growing Giant Ancient Trees */}
          <group ref={treesGroupRef}>
            {treeItems.map((tree, idx) => (
              <group key={idx} position={tree.pos as [number, number, number]}>
                {/* Trunk */}
                <mesh position={[0, 3, 0]} castShadow>
                  <cylinderGeometry args={[0.5, 0.9, 6, 12]} />
                  <meshStandardMaterial color={0x3d2817} roughness={0.9} />
                </mesh>
                {/* Emerald Bio-Canopy */}
                <mesh position={[0, 7, 0]} castShadow>
                  <sphereGeometry args={[3.2, 16, 16]} />
                  <meshStandardMaterial color={0x00c853} roughness={0.5} />
                </mesh>
                <mesh position={[0, 9.2, 0]} castShadow>
                  <sphereGeometry args={[2.4, 16, 16]} />
                  <meshStandardMaterial color={0x69f0ae} roughness={0.4} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Rivers Forming & Waterfalls Flowing */}
          <group position={[0, -0.05, -12]}>
            {/* River Channel */}
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[14, 50]} />
              <meshStandardMaterial
                ref={riverWaterRef}
                color={0x00e5ff}
                roughness={0.1}
                metalness={0.9}
                transparent
                opacity={0.9}
              />
            </mesh>
          </group>

          {/* Waterfall Cascade Cliff at [-30, 0, -30] */}
          <group position={[0, 6, -30]}>
            {/* Water Sheet */}
            <mesh rotation={[0, 0, 0]}>
              <planeGeometry args={[6, 12]} />
              <meshStandardMaterial
                color={0x80d8ff}
                roughness={0.1}
                transparent
                opacity={0.8}
              />
            </mesh>
            {/* Spray Mist */}
            <points ref={waterfallParticlesRef}>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  args={[waterfallPositions, 3]}
                />
              </bufferGeometry>
              <pointsMaterial
                size={0.4}
                color={0xffffff}
                transparent
                opacity={0.6}
              />
            </points>
          </group>

          {/* Animals Appearing in Meadow (Sacred Stags) */}
          {progress > 0.35 && (
            <group position={[-5, 0.5, -10]}>
              {/* Deer Body */}
              <mesh position={[0, 1, 0]} castShadow>
                <boxGeometry args={[0.8, 0.8, 1.8]} />
                <meshStandardMaterial color={0x8d5b4c} roughness={0.8} />
              </mesh>
              {/* Deer Neck & Head */}
              <mesh position={[0, 1.8, -0.7]} castShadow>
                <boxGeometry args={[0.4, 1.0, 0.5]} />
                <meshStandardMaterial color={0x8d5b4c} roughness={0.8} />
              </mesh>
              {/* Golden Antlers */}
              <mesh position={[0, 2.5, -0.7]}>
                <boxGeometry args={[1.2, 0.4, 0.2]} />
                <meshStandardMaterial color={0xffd700} metalness={0.5} />
              </mesh>
            </group>
          )}

          {/* Birds Flying in Sky */}
          <group ref={birdsGroupRef}>
            {birdItems.map((_, idx) => (
              <group key={idx}>
                {/* Left Wing */}
                <mesh position={[-0.3, 0, 0]}>
                  <boxGeometry args={[0.6, 0.05, 0.3]} />
                  <meshBasicMaterial color={0xffffff} />
                </mesh>
                {/* Right Wing */}
                <mesh position={[0.3, 0, 0]}>
                  <boxGeometry args={[0.6, 0.05, 0.3]} />
                  <meshBasicMaterial color={0xffffff} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Butterflies Fluttering around Flowers */}
          <group ref={butterfliesGroupRef}>
            {butterflyItems.map((_, idx) => (
              <group key={idx}>
                <mesh>
                  <sphereGeometry args={[0.1, 8, 8]} />
                  <meshBasicMaterial color={0xff00ff} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Wind & Drifting Leaves */}
          <points ref={leavesRef}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[leafPositions, 3]}
              />
            </bufferGeometry>
            <pointsMaterial size={0.3} color={0x00ff88} transparent opacity={0.7} />
          </points>

          {/* Luminous Rainbow Arc across Sky */}
          <mesh ref={rainbowRef} position={[0, 15, -45]} rotation={[0, 0, 0]}>
            <ringGeometry args={[28, 32, 64, 1, 0, Math.PI]} />
            <meshBasicMaterial
              color={0x00ffcc}
              side={THREE.DoubleSide}
              transparent
              opacity={0}
            />
          </mesh>

          {/* Sacred Altar Pedestal with Glowing Tree of Life */}
          <group position={[0, 0, -20]}>
            <mesh position={[0, 0.3, 0]}>
              <cylinderGeometry args={[4, 5, 0.8, 16]} />
              <meshStandardMaterial color={0x2a2835} />
            </mesh>

            {/* Tree of Life blooming from planted seed */}
            <mesh position={[0, 3 + progress * 4, 0]} castShadow>
              <cylinderGeometry args={[0.4, 0.8, 6, 12]} />
              <meshStandardMaterial color={0x4a321a} />
            </mesh>
            <mesh position={[0, 6 + progress * 5, 0]}>
              <sphereGeometry args={[2.5 + progress * 2, 20, 20]} />
              <meshStandardMaterial color={0x00ffaa} roughness={0.2} />
            </mesh>
            <pointLight
              color={0x00ff88}
              intensity={4.0 + progress * 8.0}
              distance={40}
              position={[0, 6, 0]}
            />
          </group>
        </group>
      ) : (
        /* ORBITAL SPACE REVEAL VIEW - THE LIVING LIVING PLANET */
        <group ref={livingPlanetRef} position={[0, 0, 0]}>
          {/* Living Earth-like Planet Ocean Sphere */}
          <mesh>
            <sphereGeometry args={[12, 64, 64]} />
            <meshStandardMaterial
              color={0x0d3b66}
              roughness={0.2}
              metalness={0.3}
            />
          </mesh>

          {/* Living Reborn Green Continents */}
          <mesh scale={1.01}>
            <sphereGeometry args={[12, 32, 32]} />
            <meshStandardMaterial
              color={0x00e676}
              roughness={0.7}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Swirling White Cloud Atmosphere Layer */}
          <mesh scale={1.04}>
            <sphereGeometry args={[12, 32, 32]} />
            <meshStandardMaterial
              color={0xffffff}
              transparent
              opacity={0.4}
              depthWrite={false}
            />
          </mesh>

          {/* Radiant Life Aura Glow */}
          <pointLight color={0x00ffaa} intensity={12.0} distance={120} />
        </group>
      )}
    </group>
  );
}
