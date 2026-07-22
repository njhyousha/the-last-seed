import { Canvas } from '@react-three/fiber';
import { CameraMode } from '../hooks/useSceneState';
import { DestroyedCity } from '../models/DestroyedCity';
import { BurnedForest } from '../models/BurnedForest';
import { CrackedGround } from '../models/CrackedGround';
import { TravelerWithCapsule } from '../models/TravelerWithCapsule';
import { AtmosphereEffects } from '../components/environment/AtmosphereEffects';
import { PostEffects } from '../components/environment/PostEffects';
import { CinematicCamera } from '../components/environment/CinematicCamera';

interface Scene1Props {
  cameraMode: CameraMode;
  postProcessingEnabled: boolean;
  lightningActive: boolean;
  onTriggerLightning: () => void;
  onTriggerThunderSound: () => void;
}

export function Scene1FallenEarth({
  cameraMode,
  postProcessingEnabled,
  lightningActive,
  onTriggerLightning,
  onTriggerThunderSound,
}: Scene1Props) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0a080c]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [-35, 28, 45], fov: 50, near: 0.1, far: 300 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        {/* Volumetric Dark Post-Apocalyptic Fog */}
        <fogExp2 attach="fog" color="#181115" density={0.016} />

        {/* 3D Scene Components */}
        <DestroyedCity />
        <BurnedForest />
        <CrackedGround />
        <TravelerWithCapsule />

        {/* Dynamic Sky, Ash Particles, Lightning */}
        <AtmosphereEffects
          lightningActive={lightningActive}
          onTriggerLightning={onTriggerLightning}
          onTriggerThunderSound={onTriggerThunderSound}
        />

        {/* Camera Control & Flight Path */}
        <CinematicCamera mode={cameraMode} />

        {/* Postprocessing Effects (Bloom, Vignette, Film Grain) */}
        <PostEffects enabled={postProcessingEnabled} />
      </Canvas>
    </div>
  );
}
