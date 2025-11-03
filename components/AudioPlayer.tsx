'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Play, Pause, SkipForward } from 'lucide-react';

interface AudioPlayerProps {
  audioSrc: string;
  onComplete: () => void;
  onSkip?: () => void;
  onPlayStateChange?: (isPlaying: boolean) => void;
  autoplay?: boolean;
  showSkipButton?: boolean;
}

export default function AudioPlayer({ audioSrc, onComplete, onSkip, onPlayStateChange, autoplay = false, showSkipButton = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const progress = (audio.currentTime / audio.duration) * 100;
      setProgress(progress);
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      onComplete();
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);

      // Autoplay when metadata is loaded
      if (autoplay) {
        audio.play().then(() => {
          setIsPlaying(true);
          onPlayStateChange?.(true);
        }).catch((error) => {
          console.error('Autoplay failed:', error);
        });
      }
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [onComplete, autoplay, onPlayStateChange]);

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

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <audio ref={audioRef} src={audioSrc} preload="auto" />

      <Card className="alium-card border-0 shadow-lg bg-white">
        <CardContent className="p-8 space-y-5">
          <Button
            onClick={togglePlay}
            className="alium-button w-full h-14 text-base"
            size="lg"
          >
            {isPlaying ? (
              <>
                <Pause className="mr-2 h-5 w-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-5 w-5" />
                Play Briefing
              </>
            )}
          </Button>

          <div className="space-y-3">
            <Progress value={progress} className="h-2 bg-alium-off-white" />
            <div className="flex justify-between alium-body text-xs text-black/60">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {showSkipButton && onSkip && (
            <Button
              onClick={onSkip}
              variant="outline"
              size="lg"
              className="alium-body w-full border-2 border-black/20 hover:border-black hover:bg-alium-beige/30"
            >
              Skip to Conversation
              <SkipForward className="ml-2 h-5 w-5" />
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}