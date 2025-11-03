'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AudioPlayer from '@/components/AudioPlayer';
import Navigation from '@/components/Navigation';
import DotPattern from '@/components/DotPattern';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { ArrowRight, Play } from 'lucide-react';

export default function Home() {
  const [showAudio, setShowAudio] = useState(false);
  const [audioComplete, setAudioComplete] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<'full' | 'abridged' | null>(null);
  const [showTopicDialog, setShowTopicDialog] = useState(false);
  const [topicToDiscuss, setTopicToDiscuss] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const router = useRouter();

  const handleCharacterClick = (scenarioType: 'full' | 'abridged') => {
    setSelectedScenario(scenarioType);
    setShowAudio(true);
  };

  const handleSteamBotClick = () => {
    setShowTopicDialog(true);
    setSelectedTopic(null);
    setTopicToDiscuss('');
  };

  const handleTopicSubmit = () => {
    console.log('[Home] handleTopicSubmit called, topicToDiscuss:', topicToDiscuss);
    if (topicToDiscuss.trim()) {
      const trimmedTopic = topicToDiscuss.trim();
      console.log('[Home] ✓ Saving to localStorage:', trimmedTopic);
      localStorage.setItem('topic_to_discuss', trimmedTopic);

      // Verify it was saved
      const saved = localStorage.getItem('topic_to_discuss');
      console.log('[Home] ✓ Verified localStorage value:', saved);

      console.log('[Home] Navigating to /steambot...');
      router.push('/steambot');
    } else {
      console.warn('[Home] ⚠️ Cannot submit - topic is empty');
    }
  };

  const handleAudioComplete = () => {
    setAudioComplete(true);
  };

  const handleStartConversation = () => {
    router.push('/conversation');
  };

  const audioSrc =
    selectedScenario === 'abridged'
      ? '/abridged.mp3'
      : '/full.mp3';

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-alium-teal relative">
        {/* Dot Pattern Decorations */}
        <div className="absolute top-0 right-0 w-64 h-64 text-black/10">
          <DotPattern pattern="cluster" dotCount={25} size="md" />
        </div>
        <div className="absolute bottom-0 left-0 w-96 h-96 text-black/10">
          <DotPattern pattern="scattered" dotCount={30} size="sm" />
        </div>

        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 relative z-10">
          {/* Title */}
          <div className="text-center mb-20">
            <h1 className="alium-title text-5xl md:text-7xl lg:text-8xl mb-6 text-black leading-tight">
              soft-skill squat rack
            </h1>
            <p className="alium-body text-xl md:text-2xl text-black/80 max-w-3xl mx-auto leading-relaxed">
              Professional communication training platform for building confidence in challenging workplace interactions
            </p>
          </div>

          {!showAudio ? (
            /* Scenario Selection */
            <div className="flex flex-col items-center justify-center space-y-10">
              {/* Instructions Card */}
              <Card className="max-w-3xl w-full bg-white border-0 shadow-xl">
                <CardContent className="py-10 px-10">
                  <p className="alium-heading text-2xl text-center text-black leading-relaxed">
                    Select a scenario below to begin your training session
                  </p>
                </CardContent>
              </Card>

              {/* Scenario Cards Grid */}
              <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl">
                {/* Full Version Card */}
                <Card
                  className="alium-card cursor-pointer border-0 hover:scale-[1.02] transition-all duration-300"
                  onClick={() => handleCharacterClick('full')}
                >
                  <CardHeader className="text-center space-y-6 pb-8">
                    {/* Abstract dot pattern icon */}
                    <div className="mx-auto w-32 h-32 rounded-full bg-alium-beige flex items-center justify-center relative overflow-hidden">
                      <svg width="80" height="80" viewBox="0 0 80 80">
                        {/* Clustered dot pattern - abstract arrangement */}
                        <circle cx="25" cy="20" r="3.5" fill="#000000" opacity="0.8" />
                        <circle cx="35" cy="18" r="3" fill="#000000" opacity="0.7" />
                        <circle cx="45" cy="22" r="3.5" fill="#000000" opacity="0.8" />
                        <circle cx="55" cy="20" r="3" fill="#000000" opacity="0.7" />

                        <circle cx="20" cy="32" r="3" fill="#000000" opacity="0.7" />
                        <circle cx="30" cy="30" r="4" fill="#000000" opacity="0.9" />
                        <circle cx="40" cy="32" r="3.5" fill="#000000" opacity="0.8" />
                        <circle cx="50" cy="30" r="4" fill="#000000" opacity="0.9" />
                        <circle cx="60" cy="32" r="3" fill="#000000" opacity="0.7" />

                        <circle cx="25" cy="42" r="3.5" fill="#000000" opacity="0.8" />
                        <circle cx="35" cy="44" r="3" fill="#000000" opacity="0.7" />
                        <circle cx="45" cy="42" r="4" fill="#000000" opacity="0.9" />
                        <circle cx="55" cy="44" r="3.5" fill="#000000" opacity="0.8" />

                        <circle cx="30" cy="55" r="3" fill="#000000" opacity="0.7" />
                        <circle cx="40" cy="54" r="3.5" fill="#000000" opacity="0.8" />
                        <circle cx="50" cy="55" r="3" fill="#000000" opacity="0.7" />
                      </svg>
                    </div>

                    <div>
                      <CardTitle className="alium-heading text-3xl text-black mb-3">
                        The Timeline Trap
                      </CardTitle>
                      <CardTitle className="alium-body text-xl text-black/60 mb-4">
                        (Full)
                      </CardTitle>
                      <CardDescription className="alium-body text-base text-black/70">
                        Complete briefing with full scenario details and context
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="text-center pb-10">
                    <Button
                      size="lg"
                      className="alium-button text-lg px-10 py-6"
                    >
                      <Play className="mr-2 h-5 w-5" />
                      Begin Full Version
                    </Button>
                  </CardContent>
                </Card>

                {/* Abridged Version Card */}
                <Card
                  className="alium-card cursor-pointer border-0 hover:scale-[1.02] transition-all duration-300"
                  onClick={() => handleCharacterClick('abridged')}
                >
                  <CardHeader className="text-center space-y-6 pb-8">
                    {/* Abstract dot pattern icon - slightly different pattern */}
                    <div className="mx-auto w-32 h-32 rounded-full bg-alium-beige flex items-center justify-center relative overflow-hidden">
                      <svg width="80" height="80" viewBox="0 0 80 80">
                        {/* Simpler dot pattern for abridged */}
                        <circle cx="30" cy="25" r="4" fill="#000000" opacity="0.8" />
                        <circle cx="50" cy="25" r="4" fill="#000000" opacity="0.8" />

                        <circle cx="25" cy="40" r="4" fill="#000000" opacity="0.9" />
                        <circle cx="40" cy="40" r="4.5" fill="#000000" opacity="0.9" />
                        <circle cx="55" cy="40" r="4" fill="#000000" opacity="0.9" />

                        <circle cx="30" cy="55" r="4" fill="#000000" opacity="0.8" />
                        <circle cx="50" cy="55" r="4" fill="#000000" opacity="0.8" />
                      </svg>
                    </div>

                    <div>
                      <CardTitle className="alium-heading text-3xl text-black mb-3">
                        The Timeline Trap
                      </CardTitle>
                      <CardTitle className="alium-body text-xl text-black/60 mb-4">
                        (Abridged)
                      </CardTitle>
                      <CardDescription className="alium-body text-base text-black/70">
                        Streamlined briefing focusing on essential scenario elements
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="text-center pb-10">
                    <Button
                      size="lg"
                      className="alium-button text-lg px-10 py-6"
                    >
                      <Play className="mr-2 h-5 w-5" />
                      Begin Abridged
                    </Button>
                  </CardContent>
                </Card>

                {/* SteamBot Scenario Card */}
                <Card
                  className="alium-card cursor-pointer border-0 hover:scale-[1.02] transition-all duration-300"
                  onClick={handleSteamBotClick}
                >
                  <CardHeader className="text-center space-y-6 pb-8">
                    {/* Abstract dot pattern icon - different pattern for SteamBot */}
                    <div className="mx-auto w-32 h-32 rounded-full bg-alium-beige flex items-center justify-center relative overflow-hidden">
                      <svg width="80" height="80" viewBox="0 0 80 80">
                        {/* Circular dot pattern for SteamBot */}
                        <circle cx="40" cy="40" r="4.5" fill="#000000" opacity="0.9" />

                        <circle cx="28" cy="28" r="3.5" fill="#000000" opacity="0.8" />
                        <circle cx="52" cy="28" r="3.5" fill="#000000" opacity="0.8" />
                        <circle cx="28" cy="52" r="3.5" fill="#000000" opacity="0.8" />
                        <circle cx="52" cy="52" r="3.5" fill="#000000" opacity="0.8" />

                        <circle cx="40" cy="22" r="3" fill="#000000" opacity="0.7" />
                        <circle cx="58" cy="40" r="3" fill="#000000" opacity="0.7" />
                        <circle cx="40" cy="58" r="3" fill="#000000" opacity="0.7" />
                        <circle cx="22" cy="40" r="3" fill="#000000" opacity="0.7" />
                      </svg>
                    </div>

                    <div>
                      <CardTitle className="alium-heading text-3xl text-black mb-3">
                        Steambot
                      </CardTitle>
                      <CardTitle className="alium-body text-xl text-black/60 mb-4">
                        (Advanced Training)
                      </CardTitle>
                      <CardDescription className="alium-body text-base text-black/70">
                        Practice communication skills against an intentionally challenging AI opponent
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="text-center pb-10">
                    <Button
                      size="lg"
                      className="alium-button text-lg px-10 py-6"
                    >
                      <Play className="mr-2 h-5 w-5" />
                      Begin Scenario
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            /* Briefing Section with Full Content */
            <div className="flex flex-col items-center justify-center space-y-10">
              <Card className="max-w-4xl w-full bg-white border-0 shadow-xl">
                <CardHeader className="text-center space-y-4 py-10 border-b border-black/10">
                  <CardTitle className="alium-heading text-5xl text-black">The Timeline Trap</CardTitle>
                  <CardDescription className="alium-body text-xl text-black/70 leading-relaxed">
                    Listen to the scenario briefing to understand the context
                  </CardDescription>
                </CardHeader>

                <CardContent className="py-12 px-12 space-y-16">
                  {selectedScenario === 'abridged' ? (
                    /* Abridged Content */
                    <>
                      {/* Your Situation with Sam */}
                      <div className="space-y-6">
                        <h2 className="alium-heading text-3xl text-black mb-4">Your Situation with Sam</h2>
                        <p className="alium-body text-lg text-black/80 leading-relaxed">
                          Six months with Sam. Three weeks ago, everything changed.
                        </p>
                        <p className="alium-body text-lg text-black/80 leading-relaxed mt-6">
                          Sam now requires <span className="font-semibold text-black">daily check-ins</span> and <span className="font-semibold text-black">approval for your decisions</span>. <span className="border-b-2 border-black/20 pb-0.5">You don't understand why.</span>
                        </p>
                      </div>

                      {/* Here's Why This Matters */}
                      <div className="space-y-6">
                        <p className="alium-body text-lg text-black/80 leading-relaxed">
                          <span className="font-semibold text-black text-xl">Why this matters:</span> Senior promotion in two months. Criteria? <span className="font-bold text-black border-b-2 border-black/20">Demonstrated autonomy and independent decisions.</span>
                        </p>

                        <div className="mt-10 pt-8 border-t border-black/10 space-y-6">
                          <p className="alium-body text-lg text-black/80 leading-relaxed">
                            In last week's quarterly review, the VP asked you a direct question. Before you could answer, Sam jumped in.
                          </p>
                          <div className="space-y-3 ml-4">
                            <p className="alium-body text-base text-black/70 italic flex items-start">
                              <span className="text-black/20 mr-3">"</span>
                              <span>Actually, let me clarify...</span>
                            </p>
                            <p className="alium-body text-base text-black/70 italic flex items-start">
                              <span className="text-black/20 mr-3">"</span>
                              <span>What we've decided is...</span>
                            </p>
                            <p className="alium-body text-base text-black/70 italic flex items-start">
                              <span className="text-black/20 mr-3">"</span>
                              <span>I've been working with them to...</span>
                            </p>
                          </div>

                          <div className="my-10 text-center">
                            <p className="alium-heading text-4xl text-black tracking-tight">
                              Sam interrupted three times.
                            </p>
                          </div>

                          <p className="alium-body text-lg text-black/80 leading-relaxed">
                            The VP's eyebrow raised—a look that said <em>"I asked them, not you."</em>
                          </p>
                          <p className="alium-body text-xl text-black font-semibold leading-relaxed mt-6 border-b-2 border-black inline-block pb-1">
                            You overheard: "I can't promote someone I don't hear making decisions."
                          </p>
                        </div>

                        <div className="mt-10 pt-8 border-t-2 border-black space-y-4">
                          <p className="alium-body text-base text-black/70 leading-relaxed pl-4 border-l border-black/10">
                            <span className="font-semibold text-black">Accept this?</span> No promotion.
                          </p>
                          <p className="alium-body text-base text-black/70 leading-relaxed pl-4 border-l border-black/10">
                            <span className="font-semibold text-black">Blow it up?</span> Sam torpedoes it anyway.
                          </p>
                        </div>
                      </div>

                      {/* What You're About to Do */}
                      <div className="space-y-6">
                        <h2 className="alium-heading text-3xl text-black mb-6">What You're About to Do</h2>
                        <p className="alium-body text-lg text-black/80 leading-relaxed">
                          Sam is your boss. <span className="font-semibold text-black">Controls reviews and promotion.</span>
                        </p>
                        <p className="alium-body text-lg text-black/80 leading-relaxed">
                          Less power. Risk of defensiveness. <span className="font-bold text-black border-b-2 border-black/20">Your career depends on this.</span>
                        </p>
                        <p className="alium-body text-lg text-black/80 leading-relaxed mt-8 pt-6 border-t border-black/10">
                          <span className="font-semibold text-black">Goal:</span> Understand Sam. Share experience. Find mutual solution.
                        </p>
                      </div>

                      {/* What You'll Practice */}
                      <div className="space-y-6">
                        <h2 className="alium-heading text-3xl text-black mb-6">What You'll Practice</h2>
                        <ul className="space-y-5">
                          <li className="alium-body text-base text-black/70 leading-relaxed flex items-start">
                            <span className="text-black/20 mr-3 mt-1.5 text-sm">•</span>
                            <span><span className="font-semibold text-black">Curious before critical</span> - What drives Sam?</span>
                          </li>
                          <li className="alium-body text-base text-black/70 leading-relaxed flex items-start">
                            <span className="text-black/20 mr-3 mt-1.5 text-sm">•</span>
                            <span><span className="font-semibold text-black">Share impact not accusations</span> - Your experience matters.</span>
                          </li>
                          <li className="alium-body text-base text-black/70 leading-relaxed flex items-start">
                            <span className="text-black/20 mr-3 mt-1.5 text-sm">•</span>
                            <span><span className="font-semibold text-black">Make it conversation</span> - Solve together, not alone.</span>
                          </li>
                        </ul>
                      </div>

                      {/* Ready? */}
                      <div className="space-y-6">
                        <h2 className="alium-heading text-4xl text-black mb-6 text-center">Ready?</h2>
                        <p className="alium-body text-lg text-black/80 leading-relaxed text-center">
                          Sam is about to ask: <span className="font-semibold text-black italic">"Hey, got 30 minutes for our daily check-in?"</span>
                        </p>
                        <p className="alium-heading text-2xl text-black text-center mt-8">
                          This is your moment.
                        </p>
                      </div>

                      <div className="border-t-2 border-black pt-10 text-center mt-12">
                        <p className="alium-heading text-3xl text-black">What do you say?</p>
                      </div>
                    </>
                  ) : (
                    /* Full Content */
                    <>
                      {/* Your Situation */}
                      <div className="space-y-6">
                        <h2 className="alium-heading text-3xl text-black mb-4">Your Situation</h2>
                        <p className="alium-body text-lg text-black/80 leading-relaxed">
                          Six months with Sam. Then everything changed.
                        </p>
                        <div className="mt-8 space-y-4">
                          <p className="alium-body text-base text-black/90">Sam now requires:</p>
                          <ul className="space-y-3 ml-1">
                            <li className="alium-body text-base text-black/70 flex items-start">
                              <span className="text-black/30 mr-3 font-light">|</span>
                              <span><span className="font-semibold text-black">Daily check-ins</span> reviewing work plans</span>
                            </li>
                            <li className="alium-body text-base text-black/70 flex items-start">
                              <span className="text-black/30 mr-3 font-light">|</span>
                              <span><span className="font-semibold text-black">Approval before decisions</span> once made independently</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                  {/* The Problem */}
                  <div className="space-y-6">
                    <h2 className="alium-heading text-3xl text-black mb-4">The Problem</h2>
                    <p className="alium-body text-lg text-black/80 leading-relaxed">
                      Leading customer dashboard project. <span className="font-bold text-black border-b-2 border-black/20">Your promotion project.</span> Ship by Q4 = Senior.
                    </p>

                    <div className="my-12 space-y-2 text-center">
                      <p className="alium-heading text-5xl text-black tracking-tight">8 weeks left.</p>
                      <p className="alium-heading text-5xl text-black tracking-tight">Already 9 days behind.</p>
                    </div>

                    <div className="space-y-4 mt-10">
                      <p className="alium-body text-base text-black/80 mb-4">In just 3 weeks:</p>
                      <ul className="space-y-3 ml-1">
                        <li className="alium-body text-base text-black/70 flex items-start">
                          <span className="text-black/20 mr-3">—</span>
                          <span>Design decision: <span className="opacity-40">1 day</span> → <span className="font-semibold text-black">3 days</span> <span className="text-black/50">(waiting for Sam's approval)</span></span>
                        </li>
                        <li className="alium-body text-base text-black/70 flex items-start">
                          <span className="text-black/20 mr-3">—</span>
                          <span>Architecture choice: <span className="opacity-40">Immediate</span> → <span className="font-semibold text-black">4 days</span> <span className="text-black/50">(waiting for Sam to "think about it")</span></span>
                        </li>
                        <li className="alium-body text-base text-black/70 flex items-start">
                          <span className="text-black/20 mr-3">—</span>
                          <span>Sprint re-prioritization: <span className="opacity-40">Same day</span> → <span className="font-semibold text-black">3 days</span> <span className="text-black/50">(Sam was in meetings)</span></span>
                        </li>
                      </ul>
                    </div>

                    <div className="mt-12 pt-8 border-t border-black/10 space-y-4">
                      <p className="alium-body text-xl text-black font-semibold leading-relaxed">
                        24 days behind at promotion decision.
                      </p>
                      <p className="alium-body text-base text-black/60 leading-relaxed">
                        December ship becomes late January.
                      </p>
                      <p className="alium-heading text-2xl text-black mt-6">
                        Promotion decision: mid-January.
                      </p>
                      <p className="alium-body text-lg text-black font-semibold mt-4 border-b-2 border-black inline-block pb-1">
                        Evaluated before ship. No ship, no promotion.
                      </p>
                    </div>
                  </div>

                  {/* The Trap */}
                  <div className="space-y-6">
                    <h2 className="alium-heading text-3xl text-black mb-6">The Trap</h2>
                    <div className="space-y-5">
                      <p className="alium-body text-base text-black/70 leading-relaxed pl-4 border-l border-black/10">
                        <span className="font-semibold text-black">Keep going:</span> Miss deadline. VP sees failure.
                      </p>
                      <p className="alium-body text-base text-black/70 leading-relaxed pl-4 border-l border-black/10">
                        <span className="font-semibold text-black">Push back badly:</span> Sam defensive. Relationship damaged.
                      </p>
                      <p className="alium-body text-base text-black/70 leading-relaxed pl-4 border-l border-black/10">
                        <span className="font-semibold text-black">Escalate to VP:</span> Can't manage relationships.
                      </p>
                      <p className="alium-heading text-xl text-black leading-relaxed mt-8 pt-6 border-t-2 border-black">
                        Only way out: skillful conversation.
                      </p>
                    </div>
                  </div>

                  {/* What Makes This Hard */}
                  <div className="space-y-6">
                    <h2 className="alium-heading text-3xl text-black mb-4">What Makes This Hard</h2>
                    <ul className="space-y-4">
                      <li className="alium-body text-base text-black/70 leading-relaxed flex items-start">
                        <span className="text-black/20 mr-3 mt-1.5 text-sm">•</span>
                        <span><span className="font-semibold text-black">Sam doesn't see bottleneck.</span> Thinks projects need more oversight.</span>
                      </li>
                      <li className="alium-body text-base text-black/70 leading-relaxed flex items-start">
                        <span className="text-black/20 mr-3 mt-1.5 text-sm">•</span>
                        <span><span className="font-semibold text-black">VP sees slipping dates.</span> Thinks you're underperforming.</span>
                      </li>
                      <li className="alium-body text-base text-black/70 leading-relaxed flex items-start">
                        <span className="text-black/20 mr-3 mt-1.5 text-sm">•</span>
                        <span><span className="font-semibold text-black">Sam under intense pressure.</span> Anxious and overcorrecting.</span>
                      </li>
                      <li className="alium-body text-base text-black/70 leading-relaxed flex items-start">
                        <span className="text-black/20 mr-3 mt-1.5 text-sm">•</span>
                        <span><span className="font-semibold text-black">Challenge authority, Sam defends.</span> "My team, my rules."</span>
                      </li>
                    </ul>
                  </div>

                  {/* Your Challenge */}
                  <div className="space-y-6">
                    <h2 className="alium-heading text-3xl text-black mb-6">Your Challenge</h2>
                    <div className="space-y-6 pt-4">
                      <p className="alium-body text-base text-black/70 italic leading-relaxed">
                        Sam: <span className="font-semibold text-black not-italic">"Daily check-in? Review today's work plan?"</span>
                      </p>
                      <div className="mt-8 space-y-5">
                        <p className="alium-body text-base text-black font-semibold">You need to:</p>
                        <ol className="space-y-3 ml-6 list-decimal alium-body text-base text-black/70 leading-relaxed">
                          <li>Raise issue without attacking</li>
                          <li>Help Sam see the system</li>
                          <li>Understand what drives his behavior</li>
                          <li>Co-create solution: security plus autonomy</li>
                        </ol>
                      </div>
                      <p className="alium-body text-base text-black/70 leading-relaxed mt-8 pt-6 border-t border-black/10">
                        <span className="font-semibold text-black">Remember:</span> Defensiveness is normal. Navigate with curiosity.
                      </p>
                      <p className="alium-heading text-2xl text-black mt-8 text-center">
                        Your career depends on it.
                      </p>
                    </div>
                  </div>

                      <div className="border-t-2 border-black pt-10 text-center mt-12">
                        <p className="alium-heading text-3xl text-black">What do you say to Sam?</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Audio Player */}
              <div className="w-full max-w-lg">
                <AudioPlayer
                  audioSrc={audioSrc}
                  onComplete={handleAudioComplete}
                  onSkip={handleStartConversation}
                  autoplay={true}
                  showSkipButton={!audioComplete}
                />
              </div>

              {/* Start Conversation Button (shown after audio completes) */}
              {audioComplete && (
                <Button
                  onClick={handleStartConversation}
                  size="lg"
                  className="alium-button text-xl px-14 py-7 shadow-lg"
                >
                  Start Conversation
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Topic Input Dialog */}
        <Dialog open={showTopicDialog} onOpenChange={setShowTopicDialog}>
          <DialogContent className="max-w-md border-0">
            <DialogHeader>
              <DialogTitle className="alium-heading text-2xl">Choose a Controversial Topic</DialogTitle>
              <DialogDescription className="alium-body">
                Select a position you disagree with. Steambot will argue in favor of it while you practice staying composed.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-3">
                <Label className="alium-body font-medium">
                  Quick select or enter below:
                </Label>
                <div className="grid grid-cols-1 gap-2">
                  <Button
                    variant="outline"
                    className={`alium-body justify-start h-auto py-3 px-4 text-left transition-all ${
                      selectedTopic === "Renewable energy is a scam"
                        ? "bg-alium-beige border-black border-2 shadow-md"
                        : "hover:bg-alium-beige/50 hover:border-black/50"
                    }`}
                    onClick={() => {
                      setTopicToDiscuss("Renewable energy is a scam");
                      setSelectedTopic("Renewable energy is a scam");
                    }}
                  >
                    "Renewable energy is a scam"
                  </Button>
                  <Button
                    variant="outline"
                    className={`alium-body justify-start h-auto py-3 px-4 text-left transition-all ${
                      selectedTopic === "Democracy is outdated"
                        ? "bg-alium-beige border-black border-2 shadow-md"
                        : "hover:bg-alium-beige/50 hover:border-black/50"
                    }`}
                    onClick={() => {
                      setTopicToDiscuss("Democracy is outdated");
                      setSelectedTopic("Democracy is outdated");
                    }}
                  >
                    "Democracy is outdated"
                  </Button>
                  <Button
                    variant="outline"
                    className={`alium-body justify-start h-auto py-3 px-4 text-left transition-all ${
                      selectedTopic === "We should destroy higher education"
                        ? "bg-alium-beige border-black border-2 shadow-md"
                        : "hover:bg-alium-beige/50 hover:border-black/50"
                    }`}
                    onClick={() => {
                      setTopicToDiscuss("We should destroy higher education");
                      setSelectedTopic("We should destroy higher education");
                    }}
                  >
                    "We should destroy higher education"
                  </Button>
                  <Button
                    variant="outline"
                    className={`alium-body justify-start h-auto py-3 px-4 text-left transition-all ${
                      selectedTopic === "Chili's is a horrible restaurant"
                        ? "bg-alium-beige border-black border-2 shadow-md"
                        : "hover:bg-alium-beige/50 hover:border-black/50"
                    }`}
                    onClick={() => {
                      setTopicToDiscuss("Chili's is a horrible restaurant");
                      setSelectedTopic("Chili's is a horrible restaurant");
                    }}
                  >
                    "Chili's is a horrible restaurant"
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="topic" className="alium-body font-medium">
                  Or Enter Your Own:
                </Label>
                <Input
                  id="topic"
                  placeholder="Enter any controversial position..."
                  value={topicToDiscuss}
                  onChange={(e) => {
                    setTopicToDiscuss(e.target.value);
                    setSelectedTopic(null); // Clear selection when typing
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && topicToDiscuss.trim()) {
                      handleTopicSubmit();
                    }
                  }}
                  className="alium-body"
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setShowTopicDialog(false)}
                className="alium-body"
              >
                Cancel
              </Button>
              <Button
                onClick={handleTopicSubmit}
                disabled={!topicToDiscuss.trim()}
                className="alium-button"
              >
                Start Conversation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </>
  );
}
