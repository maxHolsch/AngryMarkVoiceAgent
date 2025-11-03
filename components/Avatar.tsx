'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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
    }, 3000);

    return () => clearInterval(emotionInterval);
  }, [isActive]);

  // Pulse animation when speaking
  useEffect(() => {
    if (!isActive) return;

    const pulseInterval = setInterval(() => {
      setPulseScale(prev => prev === 1 ? 1.1 : 1);
    }, 500);

    return () => clearInterval(pulseInterval);
  }, [isActive]);

  // Pixel art color palette with more shades
  const colors = {
    skin: '#f3d5b5',
    skinMid: '#e8c9a8',
    skinDark: '#d4a574',
    skinShadow: '#c09060',
    hair: '#3A3A3A',
    hairLight: '#4A4A4A',
    hairDark: '#2c2416',
    eye: '#2c2416',
    eyeWhite: '#ffffff',
    eyeGray: '#e8e8e8',
    mouth: '#8B4513',
    mouthDark: '#5c2d0d',
    angry: '#dc2626',
    angryLight: '#ef4444',
    blush: '#f5a5a5',
  };

  // Get pixel grid based on emotion (32x32 grid for more detail)
  const getPixelGrid = (): string[][] => {
    // Base head structure with prominent hair
    const base = [
      ['0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0','0'],
      ['0','0','0','0','0','0','0','0','H','H','H','H','H','H','H','H','H','H','H','H','H','H','H','H','0','0','0','0','0','0','0','0'],
      ['0','0','0','0','0','0','H','H','H','H','H','h','h','h','h','h','h','h','h','h','h','H','H','H','H','H','0','0','0','0','0','0'],
      ['0','0','0','0','0','H','H','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','H','H','0','0','0','0','0'],
      ['0','0','0','0','H','H','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','H','H','0','0','0','0'],
      ['0','0','0','H','H','h','h','h','H','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','H','h','h','H','H','0','0','0'],
      ['0','0','0','H','h','h','h','H','H','h','h','h','h','h','h','h','h','h','h','h','h','h','h','h','H','H','h','h','h','H','0','0'],
      ['0','0','H','H','h','h','h','H','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','H','h','h','h','H','H','0','0'],
      ['0','0','H','h','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','h','H','0','0'],
      ['0','0','H','h','h','S','S','S','s','s','S','S','S','S','S','S','S','S','S','S','S','S','s','s','S','S','S','h','h','H','0','0'],
      ['0','H','h','h','S','S','S','s','s','s','s','S','S','S','S','S','S','S','S','S','S','s','s','s','s','S','S','S','h','h','H','0'],
      ['0','H','h','S','S','S','s','s','s','s','s','s','S','S','S','S','S','S','S','S','s','s','s','s','s','s','S','S','S','h','H','0'],
    ];

    // Different facial expressions for each emotion
    switch (emotion) {
      case 'annoyed':
        return [
          ...base,
          ['0','H','h','S','S','S','s','s','s','s','s','s','s','S','S','S','S','S','S','s','s','s','s','s','s','s','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','s','s','s','s','s','s','S','S','S','S','S','S','s','s','s','s','s','s','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','M','M','M','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','M','M','M','S','S','S','h','H','0'], // Eyebrows
          ['0','H','h','S','S','S','M','M','M','S','S','S','S','S','S','S','S','S','S','S','S','S','M','M','M','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','G','W','W','E','E','S','S','S','S','S','S','S','S','S','S','G','W','W','E','E','S','S','S','h','H','0'], // Eyes
          ['0','H','h','S','S','G','W','W','W','W','E','S','S','S','S','S','S','S','S','S','G','W','W','W','W','E','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','W','W','E','E','E','S','S','S','S','S','S','S','S','S','S','W','W','E','E','E','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','E','E','E','S','S','S','S','S','S','S','S','S','S','S','S','E','E','E','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','D','D','D','D','D','D','S','S','S','S','S','S','S','S','S','S','h','H','0'], // Nose
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','D','D','D','D','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','D','D','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','S','S','S','S','S','h','H','0'], // Mouth
          ['0','H','h','h','S','S','S','S','S','M','M','M','M','M','M','M','M','M','M','M','M','M','S','S','S','S','S','S','h','h','H','0'],
          ['0','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','0'],
          ['0','0','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','0','0'],
          ['0','0','H','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','H','0','0'],
          ['0','0','0','H','H','h','h','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','h','h','H','H','0','0','0','0'],
        ];

      case 'frustrated':
        return [
          ...base,
          ['0','H','h','S','S','S','s','s','s','s','s','s','s','S','S','S','S','S','S','s','s','s','s','s','s','s','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','s','s','s','s','s','s','S','S','S','S','S','S','s','s','s','s','s','s','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','M','M','M','S','S','S','S','S','S','S','S','S','S','S','S','S','S','M','M','M','S','S','S','h','H','0'], // Eyebrows angled
          ['0','H','h','S','S','S','S','M','M','M','S','S','S','S','S','S','S','S','S','S','S','S','M','M','M','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','M','M','S','S','S','S','S','S','S','S','S','S','S','S','M','M','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','G','W','W','E','E','S','S','S','S','S','S','S','S','S','S','G','W','W','E','E','S','S','S','h','H','0'], // Eyes
          ['0','H','h','S','S','G','W','W','W','W','E','E','S','S','S','S','S','S','S','S','G','W','W','W','W','E','E','S','S','h','H','0'],
          ['0','H','h','S','S','S','W','W','E','E','E','S','S','S','S','S','S','S','S','S','S','W','W','E','E','E','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','E','E','E','S','S','S','S','S','S','S','S','S','S','S','S','E','E','E','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','D','D','D','D','D','D','S','S','S','S','S','S','S','S','S','S','h','H','0'], // Nose
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','D','D','D','D','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','D','D','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','S','S','h','H','0'], // Mouth frown
          ['0','H','h','h','S','S','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','S','S','h','h','H','0'],
          ['0','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','0'],
          ['0','0','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','0','0'],
          ['0','0','H','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','H','0','0'],
          ['0','0','0','H','H','h','h','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','h','h','H','H','0','0','0','0'],
        ];

      case 'angry':
        return [
          ...base,
          ['0','H','h','S','S','S','s','s','s','s','s','s','s','S','S','S','S','S','S','s','s','s','s','s','s','s','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','s','s','s','s','s','s','S','S','S','S','S','S','s','s','s','s','s','s','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','B','B','B','B','S','S','S','S','S','S','S','S','S','S','B','B','B','B','S','S','S','S','h','H','0'], // Blush
          ['0','H','h','S','S','S','S','M','M','M','M','S','S','S','S','S','S','S','S','S','S','M','M','M','M','S','S','S','S','h','H','0'], // Eyebrows V
          ['0','H','h','S','S','S','S','S','M','M','M','M','S','S','S','S','S','S','S','S','M','M','M','M','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','M','M','M','S','S','S','S','S','S','S','S','M','M','M','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','R','R','G','W','W','E','E','S','S','S','S','S','S','S','S','R','G','W','W','E','E','R','S','S','h','H','0'], // Angry eyes
          ['0','H','h','S','S','R','G','W','W','W','W','E','E','S','S','S','S','S','S','R','G','W','W','W','W','E','E','R','S','h','H','0'],
          ['0','H','h','S','S','R','S','W','W','E','E','E','E','S','S','S','S','S','S','S','S','W','W','E','E','E','E','R','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','E','E','E','E','S','S','S','S','S','S','S','S','S','S','E','E','E','E','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','D','D','D','D','D','D','S','S','S','S','S','S','S','S','S','S','h','H','0'], // Nose
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','D','D','D','D','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','D','D','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','h','H','0'], // Big frown
          ['0','H','h','h','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','h','h','H','0'],
          ['0','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','0'],
          ['0','0','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','0','0'],
          ['0','0','H','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','H','0','0'],
          ['0','0','0','H','H','h','h','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','h','h','H','H','0','0','0','0'],
        ];

      case 'furious':
        return [
          ...base,
          ['0','H','h','S','S','S','s','s','s','s','s','s','s','S','S','S','S','S','S','s','s','s','s','s','s','s','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','s','s','s','s','s','s','B','B','B','B','B','B','s','s','s','s','s','s','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','A','A','S','B','B','B','S','S','S','S','S','S','S','S','S','S','B','B','B','S','A','A','S','S','h','H','0'], // Veins
          ['0','H','h','S','A','A','S','S','M','M','M','M','S','S','S','S','S','S','S','S','M','M','M','M','S','S','A','A','S','h','H','0'], // Eyebrows
          ['0','H','h','S','S','S','S','S','S','M','M','M','M','S','S','S','S','S','S','M','M','M','M','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','M','M','M','S','S','S','S','S','S','M','M','M','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','R','R','R','G','W','W','E','E','E','S','S','S','S','S','S','R','G','W','W','E','E','E','R','R','S','h','H','0'], // Very angry eyes
          ['0','H','h','S','R','R','G','W','W','W','W','E','E','E','S','S','S','S','R','G','W','W','W','W','E','E','E','R','R','h','H','0'],
          ['0','H','h','S','R','S','S','W','W','E','E','E','E','E','S','S','S','S','S','S','W','W','E','E','E','E','E','R','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','E','E','E','E','E','S','S','S','S','S','S','S','S','E','E','E','E','E','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','D','D','D','D','D','D','S','S','S','S','S','S','S','S','S','S','h','H','0'], // Nose
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','D','D','D','D','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','D','D','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','h','H','0'], // Shouting
          ['0','H','h','h','M','M','M','M','M','m','m','m','m','m','m','m','m','m','m','m','m','m','m','M','M','M','M','M','h','h','H','0'],
          ['0','H','h','h','S','M','M','m','m','m','m','m','m','m','m','m','m','m','m','m','m','m','m','m','m','M','M','S','h','h','H','0'],
          ['0','0','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','0','0'],
          ['0','0','H','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','H','0','0'],
          ['0','0','0','H','H','h','h','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','h','h','H','H','0','0','0','0'],
        ];

      case 'hostile':
        return [
          ...base,
          ['0','H','h','S','S','S','s','s','s','s','s','s','s','S','S','S','S','S','S','s','s','s','s','s','s','s','S','S','S','h','H','0'],
          ['0','H','h','A','A','A','S','s','s','s','s','s','s','B','B','B','B','B','B','s','s','s','s','s','s','S','A','A','A','h','H','0'],
          ['0','H','h','A','A','S','A','A','B','B','B','S','S','S','S','S','S','S','S','S','S','B','B','B','A','A','S','A','A','h','H','0'], // Veins everywhere
          ['0','H','h','S','A','A','S','S','M','M','M','M','M','S','S','S','S','S','S','M','M','M','M','M','S','S','A','A','S','h','H','0'], // Eyebrows
          ['0','H','h','S','S','A','S','S','S','M','M','M','M','M','S','S','S','S','M','M','M','M','M','S','S','S','A','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','M','M','M','M','S','S','S','S','M','M','M','M','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','R','R','R','R','R','G','W','W','E','E','E','S','S','S','S','R','R','G','W','W','E','E','E','R','R','R','h','H','0'], // Maximum angry eyes
          ['0','H','h','R','R','R','R','G','W','W','W','W','E','E','E','S','S','R','R','G','W','W','W','W','E','E','E','R','R','h','H','0'],
          ['0','H','h','R','R','R','S','S','W','W','E','E','E','E','E','S','S','S','S','S','W','W','E','E','E','E','E','R','R','h','H','0'],
          ['0','H','h','S','R','S','S','S','S','E','E','E','E','E','S','S','S','S','S','S','S','E','E','E','E','E','S','S','R','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','D','D','D','D','D','D','S','S','S','S','S','S','S','S','S','S','h','H','0'], // Nose
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','D','D','D','D','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','S','S','S','S','S','S','S','S','D','D','S','S','S','S','S','S','S','S','S','S','S','S','h','H','0'],
          ['0','H','h','S','S','S','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','S','S','S','h','H','0'],
          ['0','H','h','S','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','M','S','h','H','0'], // Gritted teeth
          ['0','H','h','h','M','M','M','W','M','M','W','M','M','W','M','M','M','M','W','M','M','W','M','M','W','M','M','M','h','h','H','0'],
          ['0','H','h','h','S','M','M','W','M','M','W','M','M','W','M','M','M','M','W','M','M','W','M','M','W','M','M','S','h','h','H','0'],
          ['0','0','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','0','0'],
          ['0','0','H','H','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','H','H','0','0'],
          ['0','0','0','H','H','h','h','h','h','S','S','S','S','S','S','S','S','S','S','S','S','S','h','h','h','h','H','H','0','0','0','0'],
        ];
    }
  };

  const features = getPixelGrid();

  const getEmotionBadgeVariant = () => {
    switch (emotion) {
      case 'annoyed':
      case 'frustrated':
        return 'secondary';
      case 'angry':
        return 'default';
      case 'furious':
      case 'hostile':
        return 'destructive';
    }
  };

  // Map pixel codes to colors
  const getPixelColor = (code: string): string => {
    switch (code) {
      case '0': return 'transparent';
      case 'H': return colors.hair;
      case 'h': return colors.hairLight;
      case 'S': return colors.skin;
      case 's': return colors.skinMid;
      case 'D': return colors.skinDark;
      case 'd': return colors.skinShadow;
      case 'E': return colors.eye;
      case 'W': return colors.eyeWhite;
      case 'G': return colors.eyeGray;
      case 'M': return colors.mouth;
      case 'm': return colors.mouthDark;
      case 'R': return colors.angry;
      case 'A': return colors.angryLight;
      case 'B': return colors.blush;
      default: return 'transparent';
    }
  };

  const pixelSize = 8; // Size of each pixel in the grid (smaller for 32x32)

  return (
    <Card className="relative overflow-hidden p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
      {/* Emotion badge */}
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
        <Badge variant={getEmotionBadgeVariant()} className="text-xs font-semibold uppercase tracking-wider px-4 py-1.5 shadow-md">
          {emotion}
        </Badge>
      </div>

      {/* Pixel Art Grid */}
      <div
        className="mx-auto"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(32, ${pixelSize}px)`,
          gridTemplateRows: `repeat(32, ${pixelSize}px)`,
          gap: '0px',
          width: 'fit-content',
          transform: `scale(${pulseScale})`,
          transition: 'transform 0.3s ease-in-out',
          imageRendering: 'pixelated',
          filter: isActive ? 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))' : 'none',
        }}
      >
        {features.map((row, rowIndex) =>
          row.map((pixel, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              style={{
                width: `${pixelSize}px`,
                height: `${pixelSize}px`,
                backgroundColor: getPixelColor(pixel),
                border: pixel !== '0' ? '0.5px solid rgba(0, 0, 0, 0.08)' : 'none',
              }}
            />
          ))
        )}
      </div>

      {/* Active indicator with enhanced styling */}
      {isActive && (
        <div className="absolute bottom-3 right-3">
          <Badge variant="outline" className="bg-green-50 border-green-500 text-green-700">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
            Active
          </Badge>
        </div>
      )}

      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none rounded-xl" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, #000 0px, #000 1px, transparent 1px, transparent 2px), repeating-linear-gradient(90deg, #000 0px, #000 1px, transparent 1px, transparent 2px)',
        backgroundSize: '2px 2px'
      }} />
    </Card>
  );
}