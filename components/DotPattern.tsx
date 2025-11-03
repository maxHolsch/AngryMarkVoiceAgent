'use client';

import { useEffect, useState } from 'react';

interface DotPatternProps {
  pattern?: 'scattered' | 'grid' | 'cluster' | 'diagonal';
  dotCount?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  animate?: boolean;
}

export default function DotPattern({
  pattern = 'scattered',
  dotCount = 20,
  size = 'md',
  className = '',
  animate = true
}: DotPatternProps) {
  const [dots, setDots] = useState<Array<{ x: number; y: number; delay: number; size: number }>>([]);

  useEffect(() => {
    const generatedDots = generateDots(pattern, dotCount);
    setDots(generatedDots);
  }, [pattern, dotCount]);

  const generateDots = (patternType: string, count: number) => {
    const dotArray = [];

    switch (patternType) {
      case 'grid':
        // Create a grid pattern
        const rows = Math.ceil(Math.sqrt(count));
        const cols = Math.ceil(count / rows);
        for (let i = 0; i < count; i++) {
          const row = Math.floor(i / cols);
          const col = i % cols;
          dotArray.push({
            x: (col / cols) * 90 + 5,
            y: (row / rows) * 90 + 5,
            delay: (i * 0.05),
            size: Math.random() * 0.3 + 0.85
          });
        }
        break;

      case 'cluster':
        // Create clustered dots
        const clusters = 3;
        for (let i = 0; i < count; i++) {
          const clusterIndex = Math.floor(i / (count / clusters));
          const clusterX = (clusterIndex / clusters) * 80 + 10;
          const clusterY = 20 + (clusterIndex * 25);
          dotArray.push({
            x: clusterX + (Math.random() * 20 - 10),
            y: clusterY + (Math.random() * 20 - 10),
            delay: (i * 0.08),
            size: Math.random() * 0.4 + 0.8
          });
        }
        break;

      case 'diagonal':
        // Create diagonal pattern
        for (let i = 0; i < count; i++) {
          const progress = i / count;
          dotArray.push({
            x: progress * 80 + 10 + (Math.random() * 10 - 5),
            y: progress * 80 + 10 + (Math.random() * 10 - 5),
            delay: (i * 0.06),
            size: Math.random() * 0.3 + 0.85
          });
        }
        break;

      case 'scattered':
      default:
        // Create scattered random dots
        for (let i = 0; i < count; i++) {
          dotArray.push({
            x: Math.random() * 90 + 5,
            y: Math.random() * 90 + 5,
            delay: Math.random() * 0.5,
            size: Math.random() * 0.4 + 0.8
          });
        }
        break;
    }

    return dotArray;
  };

  const getDotSize = () => {
    switch (size) {
      case 'sm': return 6;
      case 'lg': return 12;
      case 'md':
      default: return 8;
    }
  };

  const dotSize = getDotSize();

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        {dots.map((dot, index) => (
          <circle
            key={index}
            cx={dot.x}
            cy={dot.y}
            r={dotSize * dot.size * 0.08}
            fill="currentColor"
            className={`${animate ? 'dot-animate-in' : ''}`}
            style={{
              animationDelay: `${dot.delay}s`,
              opacity: 0.9
            }}
          />
        ))}
      </svg>
    </div>
  );
}
