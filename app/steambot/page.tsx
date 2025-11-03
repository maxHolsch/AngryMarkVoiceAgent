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

export default function SteamBotPage() {
  const [statusMessage, setStatusMessage] = useState('Click avatar to start...');
  const [transcriptMessages, setTranscriptMessages] = useState<Array<{role: string, text: string}>>([]);
  // Control mic to avoid sending frames during connect/disconnect races
  const [micMuted, setMicMuted] = useState<boolean>(true);
  const [isHintOpen, setIsHintOpen] = useState<boolean>(false);
  const [topicToDiscuss, setTopicToDiscuss] = useState('');
  const router = useRouter();

  // Load topic from localStorage on mount
  useEffect(() => {
    const storedTopic = localStorage.getItem('topic_to_discuss');
    console.log('[SteamBot] Attempting to load topic from localStorage...');
    if (storedTopic) {
      setTopicToDiscuss(storedTopic);
      console.log('[SteamBot] ✓ Loaded topic from localStorage:', storedTopic);
    } else {
      console.warn('[SteamBot] ⚠️ No topic found in localStorage');
    }
  }, []);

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

      setStatusMessage('Connecting to colleague...');

      // Get signed URL from our API route with the SteamBot agent ID
      const response = await fetch(`/api/elevenlabs?agent_id=agent_8601k4qzdxwpet4v6sj5js5nmxxw`);

      if (!response.ok) {
        throw new Error('Failed to get signed URL');
      }

      const { signedUrl } = await response.json();

      // Prepare dynamic variables
      const dynamicVariables: Record<string, string> = {};
      console.log('[SteamBot] Current topicToDiscuss value:', topicToDiscuss);

      if (topicToDiscuss.trim()) {
        dynamicVariables.topic_to_discuss = topicToDiscuss.trim();
        console.log('[SteamBot] ✓ Passing dynamic variables to conversation:', dynamicVariables);
      } else {
        console.warn('[SteamBot] ⚠️ No topic to pass - topicToDiscuss is empty');
      }

      // Start the conversation with the signed URL and dynamic variables
      const sessionConfig: any = {
        signedUrl,
      };

      if (Object.keys(dynamicVariables).length > 0) {
        sessionConfig.dynamicVariables = dynamicVariables;
        console.log('[SteamBot] Starting session with config:', sessionConfig);
      } else {
        console.log('[SteamBot] Starting session without dynamic variables:', sessionConfig);
      }

      await conversation.startSession(sessionConfig);

      console.log('[SteamBot] ✓ Conversation started successfully');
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
      <main className="min-h-screen bg-alium-pink relative">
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
              Steambot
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
                    className="cursor-pointer hover:shadow-md transition-shadow bg-alium-teal/50 border-0"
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
                              {msg.role === 'user' ? 'You' : 'Colleague'}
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
            <DialogTitle className="alium-heading text-2xl">Steambot Scenario</DialogTitle>
            <DialogDescription className="alium-body">
              Read this scenario carefully to understand the context of your conversation
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 mt-4">
            <div>
              <h3 className="alium-heading text-lg mb-2">Who You Are</h3>
              <p className="alium-body text-black/70 leading-relaxed">
                You're a mid-level team member at a tech company. You've been here for 2-3 years and work on a product team with six other people, including a colleague you'll be speaking with.
              </p>
            </div>

            <Separator />

            <div>
              <h3 className="alium-heading text-lg mb-2">The Problem</h3>
              <p className="alium-body text-black/70 leading-relaxed">
                Over the past few months, your colleague has been interrupting people in meetings. When someone is explaining an idea, they jump in with responses before they finish. This happens multiple times per meeting, and it's affecting team dynamics.
              </p>
            </div>

            <Separator />

            <Card className="bg-alium-beige/50 border-0">
              <CardHeader>
                <CardTitle className="alium-heading text-lg">What You've Observed</CardTitle>
              </CardHeader>
              <CardContent className="alium-body text-sm leading-relaxed space-y-2">
                <ul className="list-disc list-inside space-y-2">
                  <li>Team members have mentioned feeling "talked over" in meetings</li>
                  <li>Some teammates have started staying quiet rather than sharing ideas</li>
                  <li>The interruptions happen 3-4 times per meeting</li>
                  <li>Your colleague doesn't seem to realize they're doing it</li>
                </ul>
              </CardContent>
            </Card>

            <Separator />

            <div>
              <h3 className="alium-heading text-lg mb-2">Your Task</h3>
              <p className="alium-body text-black/70 leading-relaxed">
                You've decided to talk to your colleague about it directly. They think this is just a regular check-in—they don't know this conversation is coming. Practice giving constructive feedback about their meeting behavior.
              </p>
            </div>

            <Separator />

            <Card className="bg-alium-beige/50 border-0">
              <CardHeader>
                <CardTitle className="alium-heading text-lg">Communication Tips</CardTitle>
              </CardHeader>
              <CardContent className="alium-body text-sm leading-relaxed space-y-2">
                <ul className="list-disc list-inside space-y-1">
                  <li>Be curious, not critical - understand what's driving the behavior</li>
                  <li>Share impact, not accusations - describe how it affects the team</li>
                  <li>Use specific examples rather than generalizations</li>
                  <li>Make it a conversation, not a lecture</li>
                  <li>Work toward a collaborative solution</li>
                </ul>
              </CardContent>
            </Card>

            <Separator />

            <Card className="bg-alium-pink/30 border-0 border-l-4 border-alium-pink">
              <CardHeader>
                <CardTitle className="alium-heading text-lg">What's About to Happen</CardTitle>
              </CardHeader>
              <CardContent className="alium-body leading-relaxed">
                <p>
                  You've asked your colleague to hop on a quick call. They think it's just a regular check-in. Best of luck, and remember to use constructive communication techniques.
                </p>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
