import { AnimatePresence } from 'motion/react';
import { useSceneState } from './hooks/useSceneState';
import { useAudio } from './hooks/useAudio';
import { LoadingScreen } from './components/LoadingScreen';
import { UIOverlay } from './components/UIOverlay';
import { SceneManager } from './scenes/SceneManager';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const {
    isLoading,
    loadingProgress,
    currentSceneId,
    setCurrentSceneId,
    cameraMode,
    setCameraMode,
    showLore,
    toggleLore,
    postProcessingEnabled,
    togglePostProcessing,
    lightningActive,
    triggerLightningFlash,
  } = useSceneState();

  const {
    isMuted,
    initAudio,
    toggleMute,
    triggerThunder,
    triggerClick,
    triggerCountdownBeep,
    triggerLaunchRumble,
  } = useAudio();

  const handleStartExperience = () => {
    initAudio();
    triggerClick();
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#070609] select-none font-sans">
      {/* Elegant Cinematic Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen
            progress={loadingProgress}
            onStart={handleStartExperience}
          />
        )}
      </AnimatePresence>

      {/* Main 3D Scene View */}
      <SceneManager
        currentSceneId={currentSceneId}
        cameraMode={cameraMode}
        postProcessingEnabled={postProcessingEnabled}
        lightningActive={lightningActive}
        onTriggerLightning={triggerLightningFlash}
        onTriggerThunderSound={triggerThunder}
        onTriggerCountdownBeep={triggerCountdownBeep}
        onTriggerLaunchRumble={triggerLaunchRumble}
        onTriggerClickSound={triggerClick}
      />

      {/* Interactive UI & Narrative Overlay */}
      {!isLoading && (
        <UIOverlay
          currentSceneId={currentSceneId}
          onSelectScene={setCurrentSceneId}
          cameraMode={cameraMode}
          onSelectCameraMode={setCameraMode}
          showLore={showLore}
          onToggleLore={toggleLore}
          isMuted={isMuted}
          onToggleMute={toggleMute}
          postProcessingEnabled={postProcessingEnabled}
          onTogglePostProcessing={togglePostProcessing}
          onTriggerLightning={() => {
            triggerLightningFlash();
            triggerThunder();
          }}
          onTriggerClickSound={triggerClick}
        />
      )}

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}