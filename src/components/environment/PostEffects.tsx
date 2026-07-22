import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';

interface PostEffectsProps {
  enabled: boolean;
}

export function PostEffects({ enabled }: PostEffectsProps) {
  if (!enabled) return null;

  return (
    <EffectComposer enableNormalPass={false}>
      {/* Bloom for glowing emerald seed capsule & emissive lava ground cracks */}
      <Bloom
        intensity={1.8}
        luminanceThreshold={0.25}
        luminanceSmoothing={0.85}
        mipmapBlur
      />
      {/* Cinematic Vignette */}
      <Vignette
        eskil={false}
        offset={0.25}
        darkness={0.7}
      />
      {/* Tone Mapping for realistic dynamic range */}
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
