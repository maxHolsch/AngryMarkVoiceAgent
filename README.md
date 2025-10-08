# Angry Mark Voice Agent

A Next.js 14 app that lets you practice a difficult conversation with a reactive voice agent powered by ElevenLabs. It includes a small UI with a comic style, a briefing audio on the home page, and a live conversation page that streams audio and transcripts.

## Tech Stack
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- ElevenLabs React SDK (`@elevenlabs/react`) and API

## Project Structure
- `app/page.tsx`: Landing page with briefing audio and CTA
- `app/conversation/page.tsx`: Conversation UI (click the avatar to connect, transcript on the right)
- `app/api/elevenlabs/route.ts`: Serverless route that fetches a signed WebSocket URL from ElevenLabs
- `components/Avatar.tsx`: Animated avatar with emotion states
- `components/AudioPlayer.tsx`: Simple audio player for the briefing
- `public/*.mp3`: Local audio asset for the briefing

## Prerequisites
- Node.js 18+ (recommended LTS)
- An ElevenLabs account with an Agent set up

## Environment Variables
Create a `.env.local` in the project root:

```
# Public: used by the browser to select the Agent
NEXT_PUBLIC_ELEVENLABS_AGENT_ID=agent_xxx

# Secret: used only on the serverless API route
ELEVENLABS_API_KEY=sk_xxx
```

Notes:
- `NEXT_PUBLIC_…` values are exposed to the client by design.
- Do NOT commit real secrets. `.env.local` is already in `.gitignore`.

## Install & Run Locally
```
npm install
npm run dev
```
- Open `http://localhost:3000`
- Click the character to play the briefing audio, then start the conversation
- Go to `/conversation` to interact with the voice agent. The app will request your microphone permission over HTTPS (localhost is okay in dev).

## How It Works
- The client asks our API route (`/api/elevenlabs`) for a signed URL: `GET /api/elevenlabs?agent_id=...`
- The API route reads `ELEVENLABS_API_KEY` and calls ElevenLabs:
  `GET https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=...`
- The client uses the returned `signedUrl` to establish a real‑time conversation via `@elevenlabs/react`.

## Deploy to Vercel
1. Push this repository to GitHub (already done).
2. In Vercel, import the repo as a new Project (framework auto-detect: Next.js).
3. Set Environment Variables for both “Production” and “Preview”:
   - `ELEVENLABS_API_KEY`
   - `NEXT_PUBLIC_ELEVENLABS_AGENT_ID`
4. Build/Output defaults are fine (`next build`, output handled by Vercel).
5. Deploy. Access the production URL over HTTPS for microphone permissions.

## Troubleshooting
- Microphone blocked: Allow mic access in the browser. Requires HTTPS in production.
- 500 on `/api/elevenlabs`: Ensure `ELEVENLABS_API_KEY` is configured in Vercel.
- Agent not found / 400: Confirm `NEXT_PUBLIC_ELEVENLABS_AGENT_ID` is correct.
- Local audio not playing: Verify the `.mp3` exists under `public/` and path matches.

## Scripts
- `npm run dev` – Start local dev
- `npm run build` – Production build
- `npm run start` – Run production server locally

---
Feel free to open issues or suggestions. PRs welcome.

