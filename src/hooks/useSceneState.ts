import { useState, useCallback, useEffect } from 'react';

export type CameraMode = 'cinematic' | 'orbit' | 'traveler' | 'capsule';

export interface SceneState {
  isLoading: boolean;
  loadingProgress: number;
  currentSceneId: string;
  cameraMode: CameraMode;
  showLore: boolean;
  isMuted: boolean;
  graphicsQuality: 'high' | 'medium';
  postProcessingEnabled: boolean;
  lightningActive: boolean;
  travelerGlowing: boolean;
}

export function useSceneState() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentSceneId, setCurrentSceneId] = useState('scene-1');
  const [cameraMode, setCameraMode] = useState<CameraMode>('cinematic');
  const [showLore, setShowLore] = useState(true);
  const [graphicsQuality, setGraphicsQuality] = useState<'high' | 'medium'>('high');
  const [postProcessingEnabled, setPostProcessingEnabled] = useState(true);
  const [lightningActive, setLightningActive] = useState(false);

  // Simulated progress during loading
  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 800);
          return 100;
        }
        // Realistic variable load step
        const step = Math.floor(Math.random() * 15) + 5;
        return Math.min(100, prev + step);
      });
    }, 180);

    return () => clearInterval(interval);
  }, [isLoading]);

  const setMode = useCallback((mode: CameraMode) => {
    setCameraMode(mode);
  }, []);

  const toggleLore = useCallback(() => {
    setShowLore((prev) => !prev);
  }, []);

  const togglePostProcessing = useCallback(() => {
    setPostProcessingEnabled((prev) => !prev);
  }, []);

  const triggerLightningFlash = useCallback(() => {
    setLightningActive(true);
    setTimeout(() => {
      setLightningActive(false);
    }, 250);
  }, []);

  return {
    isLoading,
    loadingProgress,
    currentSceneId,
    setCurrentSceneId,
    cameraMode,
    setCameraMode: setMode,
    showLore,
    toggleLore,
    graphicsQuality,
    setGraphicsQuality,
    postProcessingEnabled,
    togglePostProcessing,
    lightningActive,
    triggerLightningFlash,
  };
}
