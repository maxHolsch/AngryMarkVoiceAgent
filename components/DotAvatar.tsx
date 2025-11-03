'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type EmotionState = 'calm' | 'active' | 'speaking';

interface DotAvatarProps {
  isActive?: boolean;
  isSpeaking?: boolean;
}

type SwimDirection = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw';

export default function DotAvatar({ isActive = false, isSpeaking = false }: DotAvatarProps) {
  const [emotion, setEmotion] = useState<EmotionState>('calm');
  const [dots, setDots] = useState<Array<{x: number, y: number, size: number, delay: number, pulseIntensity: number, direction: SwimDirection, duration: number}>>([]);
  const [isClient, setIsClient] = useState(false);

  // Helper function to randomly pick a swim direction
  const getRandomDirection = (): SwimDirection => {
    const directions: SwimDirection[] = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];
    return directions[Math.floor(Math.random() * directions.length)];
  };

  // Ensure component only renders dots on client side to avoid hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isSpeaking) {
      setEmotion('speaking');
    } else if (isActive) {
      setEmotion('active');
    } else {
      setEmotion('calm');
    }
  }, [isActive, isSpeaking]);

  // Generate dots based on emotion state - only on client side
  useEffect(() => {
    if (!isClient) return;

    let dotCount = 30;
    let spread = 1;
    let pulseIntensity = 1;
    let minDuration = 3.5;
    let maxDuration = 5;

    switch (emotion) {
      case 'speaking':
        dotCount = 45;
        spread = 1.3;
        pulseIntensity = 1.5;
        minDuration = 2.5;
        maxDuration = 3.5;
        break;
      case 'active':
        dotCount = 38;
        spread = 1.15;
        pulseIntensity = 1.2;
        minDuration = 3;
        maxDuration = 4.5;
        break;
      case 'calm':
      default:
        dotCount = 30;
        spread = 1;
        pulseIntensity = 1;
        minDuration = 4;
        maxDuration = 6;
        break;
    }

    const newDots = [];
    const radius = 80;
    const centerX = 120;
    const centerY = 120;

    for (let i = 0; i < dotCount; i++) {
      const angle = (Math.PI * 2 * i) / dotCount;
      const distance = radius + (Math.random() * 20 - 10) * spread;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      const size = 6 + Math.random() * 4;
      const duration = minDuration + Math.random() * (maxDuration - minDuration);

      newDots.push({
        x,
        y,
        size,
        delay: i * 0.02,
        pulseIntensity,
        direction: getRandomDirection(),
        duration
      });
    }

    setDots(newDots);
  }, [emotion, isClient]);

  const getEmotionBadge = () => {
    switch (emotion) {
      case 'speaking':
        return { label: 'Speaking', variant: 'default' as const };
      case 'active':
        return { label: 'Active', variant: 'secondary' as const };
      case 'calm':
      default:
        return { label: 'Ready', variant: 'outline' as const };
    }
  };

  const badge = getEmotionBadge();

  return (
    <Card className="relative overflow-hidden p-8 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
      {/* Dot Avatar */}
      <div className="relative w-60 h-60 mx-auto">
        <svg
          width="240"
          height="240"
          viewBox="0 0 240 240"
          className="w-full h-full"
        >
          {/* Outer ring dots */}
          {dots.map((dot, index) => (
            <circle
              key={index}
              cx={dot.x}
              cy={dot.y}
              r={dot.size}
              fill="#000000"
              className={`dot-swim-${dot.direction}`}
              style={{
                animationDelay: `${dot.delay}s`,
                animationDuration: `${dot.duration}s`,
                opacity: 0.85
              }}
            />
          ))}

          {/* Center dot cluster */}
          {[0, 1, 2, 3, 4].map((ring) => {
            const ringRadius = 15 + ring * 10;
            const ringDots = 6 + ring * 2;

            return Array.from({ length: ringDots }).map((_, i) => {
              const angle = (Math.PI * 2 * i) / ringDots;
              const x = 120 + Math.cos(angle) * ringRadius;
              const y = 120 + Math.sin(angle) * ringRadius;
              const size = 5 - ring * 0.5;

              // Vary duration based on emotion state
              let minDur = 4;
              let maxDur = 6;
              if (emotion === 'speaking') {
                minDur = 2.5;
                maxDur = 3.5;
              } else if (emotion === 'active') {
                minDur = 3;
                maxDur = 4.5;
              }
              const duration = minDur + Math.random() * (maxDur - minDur);

              return (
                <circle
                  key={`center-${ring}-${i}`}
                  cx={x}
                  cy={y}
                  r={size}
                  fill="#000000"
                  className={`dot-swim-${getRandomDirection()}`}
                  style={{
                    animationDelay: `${(ring * 0.1 + i * 0.02)}s`,
                    animationDuration: `${duration}s`,
                    opacity: 0.9 - ring * 0.1
                  }}
                />
              );
            });
          })}
        </svg>
      </div>
    </Card>
  );
}
