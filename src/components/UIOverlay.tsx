import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera,
  RotateCcw,
  User,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
  BookOpen,
  Eye,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { CameraMode } from '../hooks/useSceneState';
import { SCENES, STORY_NODES_MAP } from '../utils/constants';

interface UIOverlayProps {
  currentSceneId: string;
  onSelectScene: (id: string) => void;
  cameraMode: CameraMode;
  onSelectCameraMode: (mode: CameraMode) => void;
  showLore: boolean;
  onToggleLore: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  postProcessingEnabled: boolean;
  onTogglePostProcessing: () => void;
  onTriggerLightning: () => void;
  onTriggerClickSound: () => void;
}

export function UIOverlay({
  currentSceneId,
  onSelectScene,
  cameraMode,
  onSelectCameraMode,
  showLore,
  onToggleLore,
  isMuted,
  onToggleMute,
  postProcessingEnabled,
  onTogglePostProcessing,
  onTriggerLightning,
  onTriggerClickSound,
}: UIOverlayProps) {
  const [showSceneMenu, setShowSceneMenu] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  // Reset narrative slide index on chapter change
  useEffect(() => {
    setActiveStoryIndex(0);
  }, [currentSceneId]);

  const activeSceneIndex = SCENES.findIndex((s) => s.id === currentSceneId);
  const activeScene = SCENES[activeSceneIndex] || SCENES[0];
  const storyNodes = STORY_NODES_MAP[currentSceneId] || STORY_NODES_MAP['scene-1'];

  const goToNextScene = () => {
    if (activeSceneIndex < SCENES.length - 1) {
      const nextId = SCENES[activeSceneIndex + 1].id;
      onTriggerClickSound();
      onSelectScene(nextId);
    }
  };

  const goToPrevScene = () => {
    if (activeSceneIndex > 0) {
      const prevId = SCENES[activeSceneIndex - 1].id;
      onTriggerClickSound();
      onSelectScene(prevId);
    }
  };

  // Debounced Wheel & Keyboard Arrow listener
  useEffect(() => {
    let lastTime = 0;
    const cooldown = 900; // ms

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastTime < cooldown) return;

      if (e.deltaY > 35) {
        lastTime = now;
        goToNextScene();
      } else if (e.deltaY < -35) {
        lastTime = now;
        goToPrevScene();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        goToNextScene();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        goToPrevScene();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeSceneIndex]);

  const handleCameraChange = (mode: CameraMode) => {
    onTriggerClickSound();
    onSelectCameraMode(mode);
  };

  return (
    <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 md:p-6 select-none font-sans text-neutral-200">
      {/* TOP HEADER BAR */}
      <div className="flex items-start justify-between w-full">
        {/* Brand & Active Chapter info */}
        <div className="pointer-events-auto flex flex-col items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <h1 className="text-lg md:text-xl font-serif font-light tracking-widest text-amber-100">
              The Last Seed
            </h1>
          </div>
          <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-900/50 text-xs font-mono text-emerald-400">
            <span>SCENE {activeScene.number} // {activeScene.title.toUpperCase()}</span>
          </div>
        </div>

        {/* Scene Switcher Dropdown & Nav Buttons */}
        <div className="relative pointer-events-auto flex items-center gap-2">
          {/* Previous Chapter Button */}
          <button
            onClick={goToPrevScene}
            disabled={activeSceneIndex === 0}
            title="Previous Chapter"
            className="p-1.5 bg-black/60 hover:bg-black/80 disabled:opacity-30 disabled:cursor-not-allowed backdrop-blur-md border border-neutral-800 hover:border-emerald-500/50 rounded-full text-neutral-300 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 text-emerald-400" />
          </button>

          {/* Chapter Select Dropdown */}
          <button
            onClick={() => {
              onTriggerClickSound();
              setShowSceneMenu(!showSceneMenu);
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-neutral-800 hover:border-emerald-500/50 rounded-full text-xs font-mono text-neutral-300 transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>CHAPTER {activeScene.number}/6</span>
          </button>

          {/* Next Chapter Button */}
          <button
            onClick={goToNextScene}
            disabled={activeSceneIndex === SCENES.length - 1}
            title="Next Chapter"
            className="p-1.5 bg-black/60 hover:bg-black/80 disabled:opacity-30 disabled:cursor-not-allowed backdrop-blur-md border border-neutral-800 hover:border-emerald-500/50 rounded-full text-neutral-300 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 text-emerald-400" />
          </button>

          <AnimatePresence>
            {showSceneMenu && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                className="absolute right-0 mt-2 w-64 bg-black/90 backdrop-blur-xl border border-neutral-800 rounded-xl p-2 shadow-2xl space-y-1"
              >
                {SCENES.map((scene) => (
                  <button
                    key={scene.id}
                    disabled={scene.status === 'locked'}
                    onClick={() => {
                      onTriggerClickSound();
                      onSelectScene(scene.id);
                      setShowSceneMenu(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left text-xs font-mono transition-all ${
                      scene.id === currentSceneId
                        ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'
                        : scene.status === 'locked'
                        ? 'opacity-40 cursor-not-allowed text-neutral-500'
                        : 'hover:bg-neutral-900 text-neutral-300 cursor-pointer'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-neutral-200">
                        Scene 0{scene.number}: {scene.title}
                      </div>
                      <div className="text-[10px] text-neutral-400">{scene.location}</div>
                    </div>
                    {scene.status === 'locked' ? (
                      <span className="text-[10px] px-1.5 py-0.5 bg-neutral-900 rounded text-neutral-600">
                        LOCKED
                      </span>
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* LOWER CENTER: STORY LORE SUBTITLE BANNER */}
      <AnimatePresence>
        {showLore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="pointer-events-auto self-center max-w-2xl w-full mx-auto"
          >
            <div className="bg-black/60 backdrop-blur-xl border border-emerald-900/40 rounded-2xl p-4 md:p-5 shadow-2xl text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-emerald-400 text-[10px] font-mono uppercase tracking-widest">
                <BookOpen className="w-3 h-3" />
                <span>NARRATIVE TRANSCRIPT // {storyNodes[activeStoryIndex]?.timecode || '0:00'}</span>
              </div>

              <h3 className="text-sm md:text-base font-serif font-medium text-amber-100">
                {storyNodes[activeStoryIndex]?.title || ''}
              </h3>

              <p className="text-xs md:text-sm text-neutral-300 font-serif leading-relaxed italic">
                &ldquo;{storyNodes[activeStoryIndex]?.text || ''}&rdquo;
              </p>

              {/* Story node page dots */}
              <div className="flex justify-center items-center gap-1.5 pt-2">
                {storyNodes.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onTriggerClickSound();
                      setActiveStoryIndex(idx);
                    }}
                    className={`h-1 rounded-full transition-all cursor-pointer ${
                      idx === activeStoryIndex ? 'w-6 bg-emerald-400' : 'w-2 bg-neutral-700 hover:bg-neutral-500'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTTOM CONTROLS DOCK */}
      <div className="pointer-events-auto flex flex-col md:flex-row items-center justify-between gap-4 w-full">
        {/* Camera Perspective Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-black/70 backdrop-blur-xl border border-neutral-800/80 rounded-full shadow-2xl">
          <button
            onClick={() => handleCameraChange('cinematic')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
              cameraMode === 'cinematic'
                ? 'bg-emerald-500 text-neutral-950 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                : 'text-neutral-400 hover:text-neutral-100'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Flythrough</span>
          </button>

          <button
            onClick={() => handleCameraChange('orbit')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
              cameraMode === 'orbit'
                ? 'bg-emerald-500 text-neutral-950 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                : 'text-neutral-400 hover:text-neutral-100'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Free Orbit</span>
          </button>

          <button
            onClick={() => handleCameraChange('traveler')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
              cameraMode === 'traveler'
                ? 'bg-emerald-500 text-neutral-950 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                : 'text-neutral-400 hover:text-neutral-100'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Traveler</span>
          </button>

          <button
            onClick={() => handleCameraChange('capsule')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
              cameraMode === 'capsule'
                ? 'bg-emerald-500 text-neutral-950 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                : 'text-neutral-400 hover:text-neutral-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">The Seed</span>
          </button>
        </div>

        {/* Action Toggles: Audio, Bloom, Lightning, Lore */}
        <div className="flex items-center gap-2">
          {/* Manual Lightning Flash Button */}
          <button
            onClick={() => {
              onTriggerClickSound();
              onTriggerLightning();
            }}
            title="Trigger Storm Lightning"
            className="p-2 bg-black/60 hover:bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 rounded-full text-amber-400 transition-all cursor-pointer"
          >
            <Zap className="w-4 h-4" />
          </button>

          {/* Post Processing Bloom Toggle */}
          <button
            onClick={() => {
              onTriggerClickSound();
              onTogglePostProcessing();
            }}
            title="Toggle Post Processing Bloom"
            className={`p-2 bg-black/60 border rounded-full transition-all cursor-pointer ${
              postProcessingEnabled
                ? 'border-emerald-500/60 text-emerald-400'
                : 'border-neutral-800 text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* Toggle Narrative Subtitles */}
          <button
            onClick={() => {
              onTriggerClickSound();
              onToggleLore();
            }}
            title="Toggle Story Subtitles"
            className={`p-2 bg-black/60 border rounded-full transition-all cursor-pointer ${
              showLore
                ? 'border-emerald-500/60 text-emerald-400'
                : 'border-neutral-800 text-neutral-500 hover:text-neutral-300'
            }`}
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Mute Audio Toggle */}
          <button
            onClick={() => {
              onTriggerClickSound();
              onToggleMute();
            }}
            title="Toggle Sound"
            className={`p-2 bg-black/60 border rounded-full transition-all cursor-pointer ${
              !isMuted
                ? 'border-emerald-500/60 text-emerald-400'
                : 'border-neutral-800 text-neutral-500 hover:text-neutral-300'
            }`}
          >
            {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
