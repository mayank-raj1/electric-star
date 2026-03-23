'use client';

import { useState } from 'react';
import { Settings, PlaySquare } from 'lucide-react';
import DrumPad from '@/components/DrumPad';
import ConfigModal from '@/components/ConfigModal';
import { PadProvider } from '@/context/PadContext';

export default function Home() {
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  return (
    <PadProvider>
      <main className="flex min-h-[100dvh] flex-col items-center flex-1 bg-zinc-950 text-white p-4 pb-12 sm:pb-4 overflow-hidden relative selection:bg-transparent">
        
        {/* Header */}
        <header className="w-full max-w-md flex justify-between items-center py-4 mb-4 mt-safe">
          <div className="flex items-center gap-2">
            <PlaySquare className="w-6 h-6 text-indigo-500" />
            <h1 className="text-xl font-bold tracking-tight">Electric Star</h1>
          </div>
          <button 
            onClick={() => setIsConfigOpen(true)}
            className="p-2 rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 active:scale-95 transition-all outline-none"
            aria-label="Open Settings"
          >
            <Settings className="w-5 h-5 text-zinc-400" />
          </button>
        </header>

        {/* Main Drum Pad Grid */}
        <div className="flex-1 w-full max-w-md flex flex-col justify-center">
          <DrumPad />
        </div>

        {/* Configuration Modal */}
        <ConfigModal isOpen={isConfigOpen} onClose={() => setIsConfigOpen(false)} />

      </main>
    </PadProvider>
  );
}
