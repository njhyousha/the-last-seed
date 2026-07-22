import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { StormCloudsShaderMaterial } from '../../shaders/stormCloudsShader';

interface AtmosphereEffectsProps {
  lightningActive: boolean;
  onTriggerLightning: () => void;
  onTriggerThunderSound: () => void;
}

export function AtmosphereEffects({
  lightningActive,
  onTriggerLightning,
  onTriggerThunderSound,
}: AtmosphereEffectsProps) {
  const cloudMaterialRef = useRef<THREE.ShaderMaterial>(null!);
  const particlesRef = useRef<THREE.Points>(null!);
  const lightningLightRef = useRef<THREE.DirectionalLight>(null!);

  // Random periodic lightning strikes
  useEffect(() => {
    const interval = setInterval(() => {
      // 30% chance every 8 seconds to flash lightning
      if (Math.random() < 0.35) {
        onTriggerLightning();
        onTriggerThunderSound();
      }
    }, 7000);

    return () => clearInterval(interval);
  }, [onTriggerLightning, onTriggerThunderSound]);

  // Animate storm clouds and drifting ash particles
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cloudMaterialRef.current) {
      cloudMaterialRef.current.uniforms.uTime.value = t;
      cloudMaterialRef.current.uniforms.uLightning.value = lightningActive ? 1.0 : 0.0;
    }

    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        // Ash drifting in wind: downward y + sideways x/z drift
        positions[i + 1] -= 0.03;
        positions[i] += Math.sin(t + i) * 0.015;
        // Reset fallen ash back to top
        if (positions[i + 1] < 0) {
          positions[i + 1] = 45;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (lightningLightRef.current) {
      lightningLightRef.current.intensity = lightningActive ? 8.0 : 0.0;
    }
  });

  // Generate ash particle buffer
  const ashPositions = useMemo(() => {
    const count = 350;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 120;
      pos[i * 3 + 1] = Math.random() * 45;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 120;
    }
    return pos;
  }, []);

  return (
    <group name="atmosphere-effects">
      {/* Dynamic Storm Clouds Hemisphere Dome */}
      <mesh position={[0, 20, 0]} rotation={[0.2, 0, 0]}>
        <sphereGeometry args={[110, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <shaderMaterial
          ref={cloudMaterialRef}
          args={[StormCloudsShaderMaterial]}
          side={THREE.BackSide}
          transparent={true}
        />
      </mesh>

      {/* Floating Ash and Smoke Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[ashPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.18}
          color={0x888888}
          transparent={true}
          opacity={0.6}
          depthWrite={false}
        />
      </points>

      {/* Lightning Flash Directional Light */}
      <directionalLight
        ref={lightningLightRef}
        color={0xd5e8ff}
        position={[-10, 50, -20]}
      />

      {/* Distant Sunset Orange Horizon Light */}
      <directionalLight
        color={0xff5511}
        intensity={2.2}
        position={[-30, 8, -40]}
      />

      {/* Dark Ambient Atmosphere Base */}
      <ambientLight color={0x221a24} intensity={0.7} />
    </group>
  );
}
