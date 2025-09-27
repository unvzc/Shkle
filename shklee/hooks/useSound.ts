
import { useCallback } from 'react';

export const useSound = (soundUrl: string, volume: number = 0.5) => {
  const playSound = useCallback(() => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = volume;
      audio.play().catch(e => console.error("Error playing sound:", e));
    } catch (e) {
      console.error("Could not play sound", e);
    }
  }, [soundUrl, volume]);

  return playSound;
};
