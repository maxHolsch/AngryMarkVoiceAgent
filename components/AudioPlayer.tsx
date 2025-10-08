'use client';

import { useState, useRef, useEffect } from 'react';

interface AudioPlayerProps {
  audioSrc: string;
  onComplete: () => void;
  onPlayStateChange?: (isPlaying: boolean) => void;
}

export default function AudioPlayer({ audioSrc, onComplete, onPlayStateChange }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const progress = (audio.currentTime / audio.duration) * 100;
      setProgress(progress);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      onComplete();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [onComplete]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      onPlayStateChange?.(false);
    } else {
      audio.play();
      setIsPlaying(true);
      onPlayStateChange?.(true);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <audio ref={audioRef} src={audioSrc} preload="auto" />

      <div className="comic-panel bg-comic-white p-6">
        <button
          onClick={togglePlay}
          className="comic-button w-full mb-4"
        >
          {isPlaying ? '⏸ PAUSE' : '▶ PLAY'}
        </button>

        <div className="relative w-full h-8 bg-comic-black border-4 border-comic-black">
          <div
            className="absolute top-0 left-0 h-full bg-comic-red transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 benday-dots opacity-30" />
        </div>
      </div>
    </div>
  );
}