import { useEffect, useState } from 'react';
import { Scene1FallenEarth } from './Scene1FallenEarth';
import { Scene2Journey } from './Scene2Journey';
import { Scene3LastLaunch } from './Scene3LastLaunch';
import { Scene4GalaxyJourney } from './Scene4GalaxyJourney';
import { Scene5NewPlanet } from './Scene5NewPlanet';
import { Scene6Rebirth } from './Scene6Rebirth';
import { CameraMode } from '../hooks/useSceneState';

interface SceneManagerProps {
  currentSceneId: string;
  cameraMode: CameraMode;
  postProcessingEnabled: boolean;
  lightningActive: boolean;
  onTriggerLightning: () => void;
  onTriggerThunderSound: () => void;
  onTriggerCountdownBeep: (freq?: number) => void;
  onTriggerLaunchRumble: (duration?: number) => void;
  onTriggerClickSound: () => void;
}

export function SceneManager({
  currentSceneId,
  cameraMode,
  postProcessingEnabled,
  lightningActive,
  onTriggerLightning,
  onTriggerThunderSound,
  onTriggerCountdownBeep,
  onTriggerLaunchRumble,
  onTriggerClickSound,
}: SceneManagerProps) {
  const [activeSceneId, setActiveSceneId] = useState(currentSceneId);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (currentSceneId !== activeSceneId) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setActiveSceneId(currentSceneId);
        setIsTransitioning(false);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [currentSceneId, activeSceneId]);

  const renderScene = () => {
    switch (activeSceneId) {
      case 'scene-2':
        return (
          <Scene2Journey
            cameraMode={cameraMode}
            postProcessingEnabled={postProcessingEnabled}
            lightningActive={lightningActive}
            onTriggerLightning={onTriggerLightning}
            onTriggerThunderSound={onTriggerThunderSound}
          />
        );
      case 'scene-3':
        return (
          <Scene3LastLaunch
            cameraMode={cameraMode}
            postProcessingEnabled={postProcessingEnabled}
            onTriggerCountdownBeep={onTriggerCountdownBeep}
            onTriggerLaunchRumble={onTriggerLaunchRumble}
            onTriggerClickSound={onTriggerClickSound}
          />
        );
      case 'scene-4':
        return (
          <Scene4GalaxyJourney
            cameraMode={cameraMode}
            postProcessingEnabled={postProcessingEnabled}
            onTriggerClickSound={onTriggerClickSound}
          />
        );
      case 'scene-5':
        return (
          <Scene5NewPlanet
            cameraMode={cameraMode}
            postProcessingEnabled={postProcessingEnabled}
            onTriggerClickSound={onTriggerClickSound}
          />
        );
      case 'scene-6':
        return (
          <Scene6Rebirth
            cameraMode={cameraMode}
            postProcessingEnabled={postProcessingEnabled}
            onTriggerClickSound={onTriggerClickSound}
          />
        );
      default:
        return (
          <Scene1FallenEarth
            cameraMode={cameraMode}
            postProcessingEnabled={postProcessingEnabled}
            lightningActive={lightningActive}
            onTriggerLightning={onTriggerLightning}
            onTriggerThunderSound={onTriggerThunderSound}
          />
        );
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Screen Fade Transition Overlay */}
      <div
        className={`absolute inset-0 z-30 bg-black pointer-events-none transition-opacity duration-350 ease-in-out ${
          isTransitioning ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {renderScene()}
    </div>
  );
}

