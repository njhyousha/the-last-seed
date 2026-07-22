import { useState, useCallback } from 'react';
import { audioSynth } from '../sounds/audioSynth';

export function useAudio() {
  const [isMuted, setIsMuted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const initAudio = useCallback(() => {
    audioSynth.init();
    setIsInitialized(true);
  }, []);

  const toggleMute = useCallback(() => {
    const muted = audioSynth.toggleMute();
    setIsMuted(muted);
  }, []);

  const triggerThunder = useCallback(() => {
    audioSynth.triggerThunder();
  }, []);

  const triggerClick = useCallback(() => {
    audioSynth.triggerUIClick();
  }, []);

  const triggerCountdownBeep = useCallback((freq?: number) => {
    audioSynth.triggerCountdownBeep(freq);
  }, []);

  const triggerLaunchRumble = useCallback((duration?: number) => {
    audioSynth.triggerLaunchRumble(duration);
  }, []);

  const triggerRebirthSwell = useCallback(() => {
    audioSynth.triggerRebirthSwell();
  }, []);

  return {
    isMuted,
    isInitialized,
    initAudio,
    toggleMute,
    triggerThunder,
    triggerClick,
    triggerCountdownBeep,
    triggerLaunchRumble,
    triggerRebirthSwell,
  };
}
