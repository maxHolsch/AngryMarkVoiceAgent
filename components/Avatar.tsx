'use client';

import { useState, useEffect } from 'react';

type Emotion = 'annoyed' | 'frustrated' | 'angry' | 'furious' | 'hostile';

interface AvatarProps {
  isActive?: boolean;
}

export default function Avatar({ isActive = false }: AvatarProps) {
  const [emotion, setEmotion] = useState<Emotion>('annoyed');
  const [pulseScale, setPulseScale] = useState(1);

  // Cycle through emotions automatically
  useEffect(() => {
    if (!isActive) return;

    const emotions: Emotion[] = ['annoyed', 'frustrated', 'angry', 'furious', 'hostile'];
    let currentIndex = 0;

    const emotionInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % emotions.length;
      setEmotion(emotions[currentIndex]);
    }, 3000); // Change emotion every 3 seconds

    return () => clearInterval(emotionInterval);
  }, [isActive]);

  // Pulse animation when speaking
  useEffect(() => {
    if (!isActive) return;

    const pulseInterval = setInterval(() => {
      setPulseScale(prev => prev === 1 ? 1.05 : 1);
    }, 500);

    return () => clearInterval(pulseInterval);
  }, [isActive]);

  // Emotion-specific features
  const getEmotionFeatures = () => {
    switch (emotion) {
      case 'annoyed':
        return {
          eyebrowAngle: 10,
          eyeSize: 8,
          mouthCurve: 'M 70 135 Q 100 125, 130 135',
          browFurrow: 2,
          faceColor: '#FFD4A3',
        };
      case 'frustrated':
        return {
          eyebrowAngle: 15,
          eyeSize: 9,
          mouthCurve: 'M 70 135 Q 100 120, 130 135',
          browFurrow: 3,
          faceColor: '#FFCB99',
        };
      case 'angry':
        return {
          eyebrowAngle: 20,
          eyeSize: 10,
          mouthCurve: 'M 65 140 L 100 125 L 135 140',
          browFurrow: 4,
          faceColor: '#FFC28F',
        };
      case 'furious':
        return {
          eyebrowAngle: 25,
          eyeSize: 11,
          mouthCurve: 'M 60 145 L 100 120 L 140 145',
          browFurrow: 5,
          faceColor: '#FFB985',
        };
      case 'hostile':
        return {
          eyebrowAngle: 30,
          eyeSize: 12,
          mouthCurve: 'M 60 145 L 80 130 L 100 125 L 120 130 L 140 145',
          browFurrow: 6,
          faceColor: '#FFB07B',
        };
    }
  };

  const features = getEmotionFeatures();

  return (
    <div className="comic-panel bg-comic-yellow p-4 relative">
      {/* Emotion label */}
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-comic-red px-4 py-1 border-2 border-comic-black">
        <span className="comic-text text-comic-white text-sm uppercase">
          {emotion}
        </span>
      </div>

      <svg
        width="200"
        height="200"
        viewBox="0 0 200 200"
        style={{
          transform: `scale(${pulseScale})`,
          transition: 'transform 0.3s ease-in-out',
        }}
      >
        {/* Head */}
        <ellipse
          cx="100"
          cy="100"
          rx="60"
          ry="70"
          fill={features.faceColor}
          stroke="black"
          strokeWidth="3"
        />

        {/* Hair */}
        <path
          d="M 40 80 Q 40 35, 100 25 Q 160 35, 160 80"
          fill="#4A4A4A"
          stroke="black"
          strokeWidth="3"
        />

        {/* Angry eyebrows - dynamic angle */}
        <line
          x1="65"
          y1={85 - features.eyebrowAngle}
          x2="85"
          y2="88"
          stroke="black"
          strokeWidth={features.browFurrow}
          strokeLinecap="round"
        />
        <line
          x1="115"
          y1="88"
          x2="135"
          y2={85 - features.eyebrowAngle}
          stroke="black"
          strokeWidth={features.browFurrow}
          strokeLinecap="round"
        />

        {/* Eyes - size changes with emotion */}
        <ellipse
          cx="77"
          cy="95"
          rx={features.eyeSize}
          ry={features.eyeSize + 2}
          fill="black"
        />
        <ellipse
          cx="123"
          cy="95"
          rx={features.eyeSize}
          ry={features.eyeSize + 2}
          fill="black"
        />

        {/* Red angry eyes effect for intense emotions */}
        {(emotion === 'furious' || emotion === 'hostile') && (
          <>
            <ellipse
              cx="77"
              cy="95"
              rx={features.eyeSize + 4}
              ry={features.eyeSize + 6}
              fill="red"
              opacity="0.3"
            />
            <ellipse
              cx="123"
              cy="95"
              rx={features.eyeSize + 4}
              ry={features.eyeSize + 6}
              fill="red"
              opacity="0.3"
            />
          </>
        )}

        {/* Nose */}
        <path
          d="M 100 110 L 95 120 L 105 120 Z"
          fill="#CC9966"
          stroke="black"
          strokeWidth="2"
        />

        {/* Mouth - changes with emotion */}
        <path
          d={features.mouthCurve}
          stroke="black"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Anger veins for intense emotions */}
        {(emotion === 'furious' || emotion === 'hostile') && (
          <>
            <path
              d="M 145 70 L 150 65 L 155 70 L 150 60"
              stroke="#FF0000"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 45 70 L 40 65 L 35 70 L 40 60"
              stroke="#FF0000"
              strokeWidth="2"
              fill="none"
            />
          </>
        )}

        {/* Furrowed brow wrinkles */}
        <line
          x1="60"
          y1="75"
          x2="70"
          y2="80"
          stroke="black"
          strokeWidth="1.5"
          opacity="0.5"
        />
        <line
          x1="130"
          y1="80"
          x2="140"
          y2="75"
          stroke="black"
          strokeWidth="1.5"
          opacity="0.5"
        />

        {/* Gritted teeth for hostile emotion */}
        {emotion === 'hostile' && (
          <g>
            <line x1="85" y1="138" x2="85" y2="143" stroke="white" strokeWidth="2"/>
            <line x1="92" y1="135" x2="92" y2="140" stroke="white" strokeWidth="2"/>
            <line x1="100" y1="133" x2="100" y2="138" stroke="white" strokeWidth="2"/>
            <line x1="108" y1="135" x2="108" y2="140" stroke="white" strokeWidth="2"/>
            <line x1="115" y1="138" x2="115" y2="143" stroke="white" strokeWidth="2"/>
          </g>
        )}
      </svg>

      {/* Active indicator */}
      {isActive && (
        <div className="absolute bottom-2 right-2 flex items-center space-x-2">
          <div className="w-3 h-3 bg-comic-red rounded-full animate-pulse" />
          <span className="comic-text text-xs">ACTIVE</span>
        </div>
      )}

      {/* Ben-Day dots overlay */}
      <div className="absolute inset-0 benday-dots opacity-10 pointer-events-none" />
    </div>
  );
}