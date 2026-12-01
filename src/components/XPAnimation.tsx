import React from 'react';
import { Sparkles, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const XPAnimation: React.FC = () => {
  const { xpPopups } = useApp();

  if (xpPopups.length === 0) return null;

  return (
    <div className="fixed top-20 right-6 z-50 pointer-events-none flex flex-col gap-3">
      {xpPopups.map((popup) => (
        <div
          key={popup.id}
          className="animate-xp-pop flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-700 text-white shadow-2xl border border-white/30 backdrop-blur-md"
        >
          <div className="p-2 bg-white/20 rounded-xl">
            <Trophy className="w-6 h-6 text-white animate-bounce" />
          </div>
          <div>
            <div className="text-xl font-extrabold tracking-wide flex items-center gap-1.5 text-zinc-200">
              +{popup.amount} XP <Sparkles className="w-4 h-4 text-zinc-200 inline" />
            </div>
            <div className="text-xs font-medium text-white/90">
              {popup.message}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
