'use client';

import { motion } from 'framer-motion';
import { usePads } from '@/context/PadContext';

interface PadTileProps {
  id: number;
  color?: string;
}

export default function PadTile({ id, color = 'bg-slate-700' }: PadTileProps) {
  const { playPad, pads } = usePads();
  const padConfig = pads.find((p) => p.id === id);

  return (
    <motion.button
      className={`relative w-full h-full rounded-2xl shadow-lg border-b-4 border-black/30 active:border-b-0 active:translate-y-1 ${color} touch-none flex items-center justify-center overflow-hidden`}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.02 }}
      onPointerDown={(e) => {
        // Prevent default browser behavior (e.g. scroll/highlight)
        e.preventDefault();
        playPad(id);
      }}
      aria-label={`Drum Pad ${id}`}
    >
      <div className="absolute inset-1 rounded-xl border border-white/20 pointer-events-none" />
      <span className="text-white/80 text-xs font-bold uppercase tracking-wider select-none pointer-events-none shadow-sm">
        {padConfig?.name || `Pad ${id}`}
      </span>
    </motion.button>
  );
}
