'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useConversation } from '@elevenlabs/react';
import Avatar from '@/components/Avatar';

export default function ConversationPage() {
  const [statusMessage, setStatusMessage] = useState('Click avatar to start...');
  const [transcriptMessages, setTranscriptMessages] = useState<Array<{role: string, text: string}>>([]);
  // Control mic to avoid sending frames during connect/disconnect races
  const [micMuted, setMicMuted] = useState<boolean>(true);
  const [isHintOpen, setIsHintOpen] = useState<boolean>(false);
  const router = useRouter();

  const conversation = useConversation({
    micMuted,
    onConnect: () => {
      console.log('Connected to ElevenLabs');
      setStatusMessage('Connected! Start speaking...');
      // Defer unmute slightly to allow worklets to attach
      setTimeout(() => setMicMuted(false), 250);
    },
    onDisconnect: (details?: any) => {
      console.log('Disconnected from ElevenLabs', details ?? '');
      setStatusMessage(`Disconnected${details?.reason ? `: ${details.reason}` : ''}`);
      // Ensure mic is muted when disconnected
      setMicMuted(true);
    },
    onMessage: (message) => {
      console.log('Message:', message);

      if (message.message) {
        const role = message.source === 'user' ? 'user' : 'agent';
        setTranscriptMessages(prev => [...prev, {
          role,
          text: message.message
        }]);
      }
    },
    onError: (error) => {
      console.error('Conversation error:', error);
      // Mute mic to stop any further input frames on error
      setMicMuted(true);
      // Suppress WebSocket closing errors
      if (typeof error === 'string' && error.includes('CLOSING or CLOSED')) {
        return;
      }
      setStatusMessage(`Error: ${typeof error === 'string' ? error : 'Connection failed'}`);
    },
    onStatusChange: ({ status }) => {
      console.log('Status changed:', status);
      if (status === 'connecting') setStatusMessage('Connecting...');
      if (status === 'connected') setStatusMessage('Connected! Start speaking...');
      if (status === 'disconnecting') setStatusMessage('Disconnecting...');
      if (status === 'disconnected') setStatusMessage('Disconnected');
    },
    onModeChange: ({ mode }) => {
      console.log('Mode changed:', mode);
      // If we are connected and worklets report listening, ensure unmuted
      if (mode === 'listening') {
        setTimeout(() => setMicMuted(false), 150);
      }
    },
    onDebug: (event: any) => {
      // Surface first-frame and metadata events to help diagnose
      console.log('ElevenLabs debug:', event);
    },
  });

  const startConversation = useCallback(async () => {
    try {
      if (conversation.status !== 'disconnected') {
        return;
      }
      setStatusMessage('Requesting microphone access...');

      // Request microphone permission
      await navigator.mediaDevices.getUserMedia({ audio: true });

      setStatusMessage('Connecting to conversation agent...');

      // Get signed URL from our API route
      const response = await fetch(`/api/elevenlabs?agent_id=${process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID}`);

      if (!response.ok) {
        throw new Error('Failed to get signed URL');
      }

      const { signedUrl } = await response.json();

      // Start the conversation with the signed URL
      await conversation.startSession({
        signedUrl,
      });

      console.log('Conversation started successfully');
    } catch (error) {
      console.error('Failed to start conversation:', error);
      setStatusMessage('Failed to connect. Please try again.');
    }
  }, [conversation]);

  const endConversation = useCallback(async () => {
    try {
      // Proactively mute mic to stop input frames immediately
      setMicMuted(true);
      await conversation.endSession();
    } catch (error) {
      console.error('Error ending session:', error);
    } finally {
      // Always navigate back home regardless of endSession outcome
      router.push('/');
    }
  }, [conversation, router]);

  // Optional: if desired, we can add a beforeunload handler later.

  const isConnected = conversation.status === 'connected';
  const isAgentSpeaking = conversation.isSpeaking;

  return (
    <main className="min-h-screen bg-comic-paper p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="comic-title text-4xl md:text-6xl text-comic-red mb-2">
            CONVERSATION SIMULATOR
          </h1>
          <div className="comic-panel bg-comic-white inline-block px-6 py-2">
            <p className="comic-text text-lg">
              Status: {statusMessage}
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left side - Avatar and Controls */}
          <div className="space-y-6">
            {/* Avatar - Click to start */}
            <div className="flex justify-center">
              <button
                onClick={isConnected ? endConversation : startConversation}
                className={`cursor-pointer hover:scale-105 transition-transform`}
              >
                <Avatar isActive={isConnected && isAgentSpeaking} />
              </button>
            </div>

            {!isConnected && (
              <div className="text-center">
                <p className="comic-text text-xl text-comic-red animate-pulse">
                  👆 CLICK AVATAR TO START!
                </p>
              </div>
            )}

            {/* Controls */}
            <div className="comic-panel bg-comic-white p-6 space-y-4">
              <h2 className="comic-text text-2xl text-center mb-4">CONTROLS</h2>

              <div className="space-y-3">
                <div
                  className={`flex items-center justify-between p-3 border-2 border-comic-black transition-colors ${
                    'bg-comic-yellow cursor-pointer hover:bg-yellow-300'
                  }`}
                  onClick={isConnected ? endConversation : startConversation}
                >
                  <span className="comic-text">Connection:</span>
                  <span className={`comic-text ${isConnected ? 'text-green-600' : 'text-comic-red'}`}>
                    {isConnected ? '● ACTIVE' : '○ INACTIVE'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-comic-blue bg-opacity-20 border-2 border-comic-black">
                  <span className="comic-text">Agent Status:</span>
                  <span className="comic-text">
                    {isAgentSpeaking ? '🎤 SPEAKING' : '👂 LISTENING'}
                  </span>
                </div>

                <button
                  onClick={endConversation}
                  className="comic-button w-full bg-comic-red text-comic-white"
                >
                  END CONVERSATION
                </button>
              </div>

              {/* Instructions */}
              <div
                className="speech-bubble mt-6 cursor-pointer"
                onClick={() => setIsHintOpen(true)}
                title="Show hint"
                aria-label="Show hint"
                role="button"
              >
                <p className="comic-text text-sm">
                  💡 HINT: {!isConnected
                    ? 'Click the yellow box or avatar to start the conversation!'
                    : 'Speak clearly into your microphone. The agent will respond to your conversation attempts!'}
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Transcript */}
          <div className="comic-panel bg-comic-white p-6">
            <h2 className="comic-text text-2xl text-center mb-4">TRANSCRIPT</h2>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {transcriptMessages.length === 0 ? (
                <div className="text-center py-12 opacity-50">
                  <p className="comic-text text-lg">
                    Conversation transcript will appear here...
                  </p>
                </div>
              ) : (
                transcriptMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-4 border-3 border-comic-black ${
                      msg.role === 'user'
                        ? 'bg-comic-blue bg-opacity-20 ml-8'
                        : 'bg-comic-red bg-opacity-20 mr-8'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      <span className="comic-text font-bold text-sm">
                        {msg.role === 'user' ? 'YOU:' : 'AGENT:'}
                      </span>
                      <p className="comic-text text-sm flex-1">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Comic action words */}
        {/* Removed the SPEAKING overlay per request */}

        {/* Removed the LISTENING overlay per request */}
      </div>
      {/* Hint Modal */}
      {isHintOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={() => setIsHintOpen(false)}
        >
          <div
            className="comic-panel bg-comic-white max-w-2xl w-[90%] max-h-[80vh] overflow-y-auto p-6 relative no-text-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 comic-button bg-comic-red text-comic-white"
              onClick={() => setIsHintOpen(false)}
              aria-label="Close hint"
            >
              CLOSE
            </button>

            <h2 className="comic-text text-2xl mb-3">The Situation with Alex</h2>

            <h3 className="comic-text text-xl mb-1">Who You Are</h3>
            <p className="comic-text text-sm mb-4">
              You're a mid-level team member at a tech company. You've been here for 2-3 years and work on a product team with six other people, including Alex.
            </p>

            <h3 className="comic-text text-xl mb-1">Who Alex Is</h3>
            <p className="comic-text text-sm mb-4">
              Alex is your peer—same level, no reporting relationship. Alex has been on the team for 18 months, is technically skilled, and clearly cares about the work. In meetings, Alex brings energy and is often first to speak up.
            </p>

            <h3 className="comic-text text-xl mb-1">The Problem</h3>
            <p className="comic-text text-sm mb-4">
              Over the past few months, Alex has been interrupting people in meetings. When someone is explaining an idea, Alex jumps in with responses before they finish. This happens multiple times per meeting
            </p>

            <h3 className="comic-text text-xl mb-1">Example 1: Monday's Sprint Planning</h3>
            <p className="comic-text text-sm mb-4">
              Jordan was explaining a concern: "I'm worried about the timeline because the API integration is going to take longer than we—"<br />
              Alex cut in: "We can just use the legacy endpoint for now and swap it out later. Problem solved. What's next?"<br />
              Jordan stopped talking, looked deflated, and didn't speak again for the rest of the meeting.
            </p>

            <h3 className="comic-text text-xl mb-1">Example 2: Wednesday's Design Review</h3>
            <p className="comic-text text-sm mb-4">
              Sam was walking through mockups: "We moved the settings menu because user testing showed that people were—"<br />
              Alex interrupted: "Yeah, that makes sense. We should definitely do that. Can we talk about the dashboard redesign now?"<br />
              Sam said "okay" quietly and moved on. Later, Sam told you privately that she feels like Alex doesn't really listen.
            </p>

            <h3 className="comic-text text-xl mb-1">What You've Heard</h3>
            <p className="comic-text text-sm mb-4">
              Two teammates have mentioned this to you:<br />
              • Jordan said they feel "talked over" and have started staying quiet in meetings<br />
              • Sam said Alex "steamrolls discussions"
            </p>

            <p className="comic-text text-sm mb-4">
              You haven't been taking notes or tracking every instance, but you've started noticing it yourself. It happens at least 3-4 times per meeting. Alex doesn't seem to realize they're doing it.
            </p>

            <h3 className="comic-text text-xl mb-1">What's About to Happen</h3>
            <p className="comic-text text-sm">
              You've decided to talk to Alex about it directly. You've asked Alex to hop on a quick Zoom call. Alex thinks it's just a regular check-in—they don't know this conversation is coming. Best of luck, and remember to use constructive communication techniques
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
