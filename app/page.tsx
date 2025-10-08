'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AudioPlayer from '@/components/AudioPlayer';

export default function Home() {
  const [showAudio, setShowAudio] = useState(false);
  const [audioComplete, setAudioComplete] = useState(false);
  const router = useRouter();

  const handleCharacterClick = () => {
    setShowAudio(true);
  };

  const handleAudioComplete = () => {
    setAudioComplete(true);
  };

  const handleStartConversation = () => {
    router.push('/conversation');
  };

  return (
    <main className="min-h-screen bg-comic-paper p-8">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h1 className="comic-title text-6xl md:text-8xl text-center text-comic-red mb-8">
          DIFFICULT CONVERSATION
          <br />
          <span className="text-comic-blue">SIMULATOR</span>
        </h1>

        {!showAudio ? (
          /* Character Selection */
          <div className="flex flex-col items-center justify-center space-y-8">
            <div className="speech-bubble max-w-2xl">
              <p className="comic-text text-2xl text-center">
                TAP THE CHARACTER BELOW TO BEGIN YOUR TRAINING!
              </p>
            </div>

            <button
              onClick={handleCharacterClick}
              className="character-card comic-panel bg-comic-yellow p-8 hover:cursor-pointer"
            >
              {/* Character Avatar SVG */}
              <svg
                width="300"
                height="300"
                viewBox="0 0 200 200"
                className="mx-auto"
              >
                {/* Head */}
                <ellipse cx="100" cy="100" rx="60" ry="70" fill="#FFD4A3" stroke="black" strokeWidth="3"/>

                {/* Hair */}
                <path d="M 40 80 Q 40 40, 100 30 Q 160 40, 160 80" fill="#4A4A4A" stroke="black" strokeWidth="3"/>

                {/* Angry eyes */}
                <line x1="70" y1="85" x2="85" y2="90" stroke="black" strokeWidth="4" strokeLinecap="round"/>
                <line x1="115" y1="90" x2="130" y2="85" stroke="black" strokeWidth="4" strokeLinecap="round"/>
                <ellipse cx="77" cy="95" rx="8" ry="10" fill="black"/>
                <ellipse cx="123" cy="95" rx="8" ry="10" fill="black"/>

                {/* Angry mouth */}
                <path d="M 70 130 Q 100 120, 130 130" stroke="black" strokeWidth="3" fill="none"/>

                {/* Furrowed brow lines */}
                <line x1="65" y1="80" x2="75" y2="85" stroke="black" strokeWidth="2"/>
                <line x1="125" y1="85" x2="135" y2="80" stroke="black" strokeWidth="2"/>
              </svg>

              <p className="comic-text text-3xl text-center mt-4">
                CLICK TO START!
              </p>
            </button>
          </div>
        ) : (
          /* Briefing Section with Audio Only */
          <div className="flex flex-col items-center justify-center space-y-8">
            <div className="speech-bubble max-w-2xl">
              <p className="comic-text text-2xl text-center">
                LISTEN TO THE BRIEFING BEFORE YOU BEGIN!
              </p>
            </div>

            {/* Audio Player */}
            <div className="w-full max-w-md">
              <AudioPlayer
                audioSrc="/ElevenLabs_2025-09-29T19_57_27_Jane - Professional Audiobook Reader_pvc_sp100_s40_sb40_v3.mp3"
                onComplete={handleAudioComplete}
              />
            </div>

            {audioComplete && (
              <div className="zoom-effect">
                <button
                  onClick={handleStartConversation}
                  className="comic-button bg-comic-red text-comic-white text-3xl"
                >
                  START CONVERSATION!
                </button>
              </div>
            )}
          </div>
        )}

        {/* Comic-style decorative elements */}
        <div
          className="fixed top-10 right-10 action-text opacity-20 cursor-pointer"
          onClick={() => router.push('/conversation')}
        >
          skip
        </div>
        <div className="fixed bottom-10 left-10 action-text text-comic-blue opacity-20 pointer-events-none">
          BAM!
        </div>
      </div>
    </main>
  );
}
