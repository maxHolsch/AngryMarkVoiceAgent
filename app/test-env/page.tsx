'use client';

export default function TestEnv() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Environment Variable Test</h1>
      <div className="space-y-2">
        <p>NEXT_PUBLIC_ELEVENLABS_AGENT_ID: {process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID || '❌ NOT FOUND'}</p>
        <p>NEXT_PUBLIC_ELEVENLABS_API_KEY: {process.env.NEXT_PUBLIC_ELEVENLABS_API_KEY ? '✅ Found (hidden)' : '❌ NOT FOUND'}</p>
      </div>
    </div>
  );
}