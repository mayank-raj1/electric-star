'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { engine } from '@/libs/audioEngine';

export interface PadConfig {
  id: number;
  url: string | null;
  name: string;
}

interface PadContextType {
  pads: PadConfig[];
  updatePad: (id: number, url: string, name: string) => void;
  playPad: (id: number) => void;
}

const defaultPads = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  url: null,
  name: `Pad ${i + 1}`
}));

const PadContext = createContext<PadContextType | null>(null);

export function PadProvider({ children }: { children: React.ReactNode }) {
  const [pads, setPads] = useState<PadConfig[]>(defaultPads);
  const [engineReady, setEngineReady] = useState(false);

  // Initialize audio engine on first touch
  useEffect(() => {
    const initEngine = () => {
      engine?.init();
      setEngineReady(true);
      window.removeEventListener('pointerdown', initEngine);
    };
    window.addEventListener('pointerdown', initEngine);
    return () => window.removeEventListener('pointerdown', initEngine);
  }, []);

  const updatePad = (id: number, url: string, name: string) => {
    setPads(prev => prev.map(p => p.id === id ? { ...p, url, name } : p));
    if (engineReady) {
      engine?.loadSound(id, url);
    }
  };

  const playPad = (id: number) => {
    if (engineReady) {
      engine?.play(id);
    } else {
      // In case they bypassed init, init now
      engine?.init();
      engine?.play(id);
    }
  };

  return (
    <PadContext.Provider value={{ pads, updatePad, playPad }}>
      {children}
    </PadContext.Provider>
  );
}

export const usePads = () => {
  const ctx = useContext(PadContext);
  if (!ctx) throw new Error('usePads must be used within PadProvider');
  return ctx;
};
