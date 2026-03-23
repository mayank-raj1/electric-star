'use client';

import PadTile from './PadTile';

export default function DrumPad() {
  // 4x4 grid -> 16 pads
  const pads = Array.from({ length: 16 }, (_, i) => i);

  // Array of colors to make the pad look vibrant and "Electric Star"
  const padColors = [
    'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-yellow-500',
    'bg-lime-500', 'bg-green-500', 'bg-emerald-500', 'bg-teal-500',
    'bg-cyan-500', 'bg-sky-500', 'bg-blue-500', 'bg-indigo-500',
    'bg-violet-500', 'bg-purple-500', 'bg-fuchsia-500', 'bg-pink-500',
  ];

  return (
    <div className="flex-1 w-full max-w-md mx-auto aspect-square p-4">
      <div className="grid grid-cols-4 grid-rows-4 gap-3 w-full h-full">
        {pads.map((id) => (
          <PadTile key={id} id={id} color={padColors[id]} />
        ))}
      </div>
    </div>
  );
}
