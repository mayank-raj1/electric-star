'use client';

import { useState } from 'react';
import { X, UploadCloud, Music } from 'lucide-react';
import { usePads } from '@/context/PadContext';
import { uploadAudioToFirebase } from '@/libs/firebase';
import { motion, AnimatePresence } from 'framer-motion';

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConfigModal({ isOpen, onClose }: ConfigModalProps) {
  const { pads, updatePad } = usePads();
  const [selectedPadId, setSelectedPadId] = useState<number>(0);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      // Create a sensible name from the file
      const baseName = file.name.replace(/\.[^/.]+$/, "");
      const shortName = baseName.substring(0, 10);
      
      const url = await uploadAudioToFirebase(file, selectedPadId);
      updatePad(selectedPadId, url, shortName);
    } catch (err) {
      console.error(err);
      alert('Failed to upload file.');
    } finally {
      setIsUploading(false);
      // Reset input
      e.target.value = '';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl relative">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-zinc-800 rounded-full text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">Pad Configuration</h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-zinc-400 mb-2 block">Select Pad</label>
                <div className="grid grid-cols-4 gap-2">
                  {pads.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPadId(p.id)}
                      className={`p-2 rounded-lg text-xs font-bold transition-all ${
                        selectedPadId === p.id 
                          ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' 
                          : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                      }`}
                    >
                      {p.id + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-800/50 rounded-2xl p-4 border border-zinc-800 mt-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-zinc-800 rounded-lg">
                    <Music className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">Pad {selectedPadId + 1} Sound</h3>
                    <p className="text-xs text-zinc-400 truncate max-w-[200px]">
                      {pads[selectedPadId]?.url ? pads[selectedPadId].name : 'No sound assigned'}
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <input 
                    type="file" 
                    accept="audio/*" 
                    onChange={handleFileChange}
                    disabled={isUploading}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed" 
                  />
                  <div className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium transition-all ${
                    isUploading ? 'bg-zinc-700 text-zinc-400' : 'bg-white text-black hover:bg-zinc-200 active:scale-95'
                  }`}>
                    <UploadCloud className="w-5 h-5" />
                    {isUploading ? 'Uploading...' : 'Upload Sound'}
                  </div>
                  <p className="text-center text-[10px] text-zinc-500 mt-2">
                    Files are uploaded to Firebase Storage
                  </p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
