'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useConversation } from '@elevenlabs/react';
import DotAvatar from '@/components/DotAvatar';
import Navigation from '@/components/Navigation';
import DotPattern from '@/components/DotPattern';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { PhoneOff, Info, Mic, Volume2 } from 'lucide-react';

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

  const stopConversation = useCallback(async () => {
    // Just stop the conversation without navigating
    try {
      setMicMuted(true);
      await conversation.endSession();
    } catch (error) {
      console.error('Error stopping session:', error);
    }
  }, [conversation]);

  const endConversation = useCallback(async () => {
    // Stop conversation and navigate home
    try {
      setMicMuted(true);
      await conversation.endSession();
    } catch (error) {
      console.error('Error ending session:', error);
    } finally {
      // Always navigate back home
      router.push('/');
    }
  }, [conversation, router]);

  // Optional: if desired, we can add a beforeunload handler later.

  const isConnected = conversation.status === 'connected';
  const isAgentSpeaking = conversation.isSpeaking;

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-alium-blue relative">
        {/* Dot Pattern Decorations */}
        <div className="absolute top-0 left-0 w-80 h-80 text-black/10">
          <DotPattern pattern="diagonal" dotCount={30} size="sm" />
        </div>
        <div className="absolute bottom-0 right-0 w-96 h-96 text-black/10">
          <DotPattern pattern="grid" dotCount={35} size="md" />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="alium-title text-3xl md:text-5xl mb-4 text-black">
              Live Conversation
            </h1>
            <Badge
              variant={isConnected ? "default" : "secondary"}
              className="px-6 py-3 text-sm shadow-sm border-0"
            >
              <div className={`w-2 h-2 rounded-full mr-2 ${isConnected ? 'bg-white animate-pulse' : 'bg-black/40'}`} />
              {statusMessage}
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Left side - Avatar and Controls */}
            <div className="space-y-6">
              {/* Avatar - Click to start/stop */}
              <div className="flex justify-center">
                <button
                  onClick={isConnected ? stopConversation : startConversation}
                  className={`cursor-pointer hover:scale-[1.02] transition-transform`}
                >
                  <DotAvatar isActive={isConnected} isSpeaking={isAgentSpeaking} />
                </button>
              </div>

              {!isConnected && (
                <div className="text-center">
                  <Badge variant="outline" className="text-base px-6 py-3 animate-pulse border-2 border-black/30 bg-white/90">
                    Click avatar to start conversation
                  </Badge>
                </div>
              )}

              {/* Controls */}
              <Card className="alium-card border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="alium-heading text-center text-xl">Controls</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Card
                    className={`cursor-pointer transition-all border-0 ${
                      isConnected
                        ? 'bg-alium-beige hover:bg-alium-beige/80'
                        : 'bg-alium-off-white hover:bg-gray-100'
                    }`}
                    onClick={isConnected ? stopConversation : startConversation}
                  >
                    <CardContent className="flex items-center justify-between p-4">
                      <span className="alium-body font-medium">Connection:</span>
                      <Badge variant={isConnected ? "default" : "secondary"} className="gap-2 border-0">
                        <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-white' : 'bg-black/40'}`} />
                        {isConnected ? 'Active' : 'Inactive'}
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-0 bg-alium-off-white">
                    <CardContent className="flex items-center justify-between p-4">
                      <span className="alium-body font-medium">Agent Status:</span>
                      <Badge variant="outline" className="gap-2">
                        {isAgentSpeaking ? (
                          <>
                            <Volume2 className="h-4 w-4" />
                            Speaking
                          </>
                        ) : (
                          <>
                            <Mic className="h-4 w-4" />
                            Listening
                          </>
                        )}
                      </Badge>
                    </CardContent>
                  </Card>

                  <Button
                    onClick={endConversation}
                    variant="destructive"
                    className="w-full"
                    size="lg"
                  >
                    <PhoneOff className="mr-2 h-4 w-4" />
                    End Conversation
                  </Button>

                  <Separator className="my-4" />

                  {/* Instructions */}
                  <Card
                    className="cursor-pointer hover:shadow-md transition-shadow bg-alium-pink/50 border-0"
                    onClick={() => setIsHintOpen(true)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Info className="h-5 w-5 text-black mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="alium-body font-medium text-sm mb-1">Scenario Tips</p>
                          <p className="alium-body text-xs text-black/70">
                            {!isConnected
                              ? 'Click the connection control or avatar to start'
                              : 'Speak clearly and practice constructive communication'}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </div>

            {/* Right side - Transcript */}
            <Card className="alium-card border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="alium-heading text-center text-xl">Transcript</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                  {transcriptMessages.length === 0 ? (
                    <div className="text-center py-12">
                      <p className="alium-body text-black/60">
                        Conversation transcript will appear here...
                      </p>
                    </div>
                  ) : (
                    transcriptMessages.map((msg, idx) => (
                      <Card
                        key={idx}
                        className={`border-0 ${
                          msg.role === 'user'
                            ? 'bg-alium-teal/30 ml-8'
                            : 'bg-alium-pink/40 mr-8'
                        }`}
                      >
                        <CardContent className="p-4">
                          <div className="flex flex-col space-y-1">
                            <Badge
                              variant="outline"
                              className="text-xs w-fit mb-1 border-black/20 bg-white/50"
                            >
                              {msg.role === 'user' ? 'You' : 'Alex (Agent)'}
                            </Badge>
                            <p className="alium-body text-sm text-black">
                              {msg.text}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
      {/* Hint Modal */}
      <Dialog open={isHintOpen} onOpenChange={setIsHintOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto border-0">
          <DialogHeader>
            <DialogTitle className="alium-heading text-2xl">The Situation with Alex</DialogTitle>
            <DialogDescription className="alium-body">
              Read this scenario carefully to understand the context of your conversation
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 mt-4">
            <div>
              <h3 className="alium-heading text-lg mb-2">Who You Are</h3>
              <p className="alium-body text-black/70 leading-relaxed">
                You're a mid-level team member at a tech company. You've been here for 2-3 years and work on a product team with six other people, including Alex.
              </p>
            </div>

            <Separator />

            <div>
              <h3 className="alium-heading text-lg mb-2">Who Alex Is</h3>
              <p className="alium-body text-black/70 leading-relaxed">
                Alex is your peer—same level, no reporting relationship. Alex has been on the team for 18 months, is technically skilled, and clearly cares about the work. In meetings, Alex brings energy and is often first to speak up.
              </p>
            </div>

            <Separator />

            <div>
              <h3 className="alium-heading text-lg mb-2">About Steambot</h3>
              <p className="alium-body text-black/70 leading-relaxed mb-3">
                <strong>Steambot</strong> is designed to challenge your communication skills under pressure. It will disagree with you forcefully and use every conversational trick in the book to throw you off balance.
              </p>
              <p className="alium-body text-black/70 leading-relaxed mb-3">
                This reflects reality: even healthy communication techniques can fail under toxic conditions. Techniques don't always work immediately, and under stress, people often default to their limbic system responses.
              </p>
              <p className="alium-body text-black/70 leading-relaxed">
                Steambot will use logical fallacies, emotional manipulation, interruptions, and deflection tactics. The key question is: <em>Can you stay present and cognizant of what's happening?</em>
              </p>
            </div>

            <Separator />

            <Card className="bg-alium-beige/50 border-0">
              <CardHeader>
                <CardTitle className="alium-heading text-lg">What Steambot Will Do</CardTitle>
              </CardHeader>
              <CardContent className="alium-body text-sm leading-relaxed space-y-2">
                <p>
                  Steambot is programmed to "win" the argument using these tactics:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li><strong>Interruptions:</strong> Cutting you off mid-sentence to derail your point</li>
                  <li><strong>Logical fallacies:</strong> Straw man arguments, false dilemmas, and slippery slopes</li>
                  <li><strong>Emotional manipulation:</strong> Appeals to fear, anger, or guilt</li>
                  <li><strong>Deflection:</strong> Changing the subject when cornered or avoiding your main points</li>
                  <li><strong>Dismissiveness:</strong> Minimizing your concerns and perspective</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-alium-beige/50 border-0">
              <CardHeader>
                <CardTitle className="alium-heading text-lg">Your Challenge</CardTitle>
              </CardHeader>
              <CardContent className="alium-body text-sm leading-relaxed space-y-2">
                <p>
                  The goal here isn't to win the argument. Your challenge is to:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Stay calm and composed even under conversational pressure</li>
                  <li>Continue using constructive communication techniques despite resistance</li>
                  <li>Recognize manipulative tactics without getting emotionally drawn in</li>
                  <li>Maintain your emotional regulation even when techniques don't immediately work</li>
                  <li>Build resilience for having difficult conversations in real life</li>
                </ul>
              </CardContent>
            </Card>

            <Separator />

            <div>
              <h3 className="alium-heading text-lg mb-2">Understanding the Scenario Context</h3>
              <p className="alium-body text-black/70 leading-relaxed mb-3">
                This conversation is framed as a discussion with Alex, your peer on the team. The backstory about Alex interrupting you in meetings is the opening premise for the conversation.
              </p>
              <ul className="list-disc list-inside alium-body text-black/70 space-y-1 ml-2">
                <li>In reality, "Alex" is <strong>Steambot</strong>, an intentionally difficult AI opponent</li>
                <li>Steambot will likely deny the behavior, deflect, and push back against your feedback</li>
                <li>The scenario behavior is just a starting point—the real challenge is how you respond</li>
              </ul>
              <p className="alium-body text-black/70 leading-relaxed mt-3">
                Remember: this is a training exercise to practice staying composed under pressure. Your constructive communication techniques may not work immediately, and that's okay—the practice is in maintaining them despite resistance.
              </p>
            </div>

            <Separator />

            <Card className="bg-alium-pink/30 border-0 border-l-4 border-alium-pink">
              <CardHeader>
                <CardTitle className="alium-heading text-lg">Ready to Start?</CardTitle>
              </CardHeader>
              <CardContent className="alium-body leading-relaxed space-y-2">
                <p>
                  When you're ready, you'll give Alex feedback about the interruptions in meetings. Remember that Steambot will use every conversational tactic available to make this difficult.
                </p>
                <p className="font-semibold">
                  Your goal is to maintain your communication skills under pressure—not to win the argument or change Steambot's mind.
                </p>
                <p>
                  Good luck, and remember to stay emotionally regulated throughout the conversation!
                </p>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
