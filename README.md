# Electric Star - Finger Drumming Pad (WIP)

Electric Star is a high-performance, mobile-first finger drumming pad web application built with Next.js, Framer Motion, and Tailwind CSS.

> ⚠️ **Status**: Work in Progress (WIP). This project is actively being iterated on.

## Features
- **16-Pad Grid**: A 4x4 interactive drum pad layout optimized for touch.
- **Micro-Animations**: Uses `framer-motion` for zero-latency visual feedback that feels native and responsive.
- **Web Audio API Engine**: Processes raw audio buffers to achieve instant playback without the standard HTML5 `<audio>` tag lag.
- **Firebase Audio Assigner (WIP)**: Assign pads dynamically with user-uploaded `.wav` or `.mp3` files through Firebase storage.

## Stack
- Framework: Next.js (App Router)
- Language: TypeScript 
- Animations: Framer Motion
- UI/Styling: Tailwind CSS
- Storage: Firebase
- Icons: Lucide React

## Running locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser. Toggle the developer console and set device mode to a mobile phone dimensions (like 375x667) for the intended experience.
