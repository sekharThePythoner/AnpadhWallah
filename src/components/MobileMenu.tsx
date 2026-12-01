import React from 'react';
import { 
  X, 
  Layers, 
  BookOpen, 
  Zap, 
  Library, 
  Flame, 
  FileText, 
  CheckSquare, 
  Award, 
  MapPin, 
  ShoppingBag, 
  Compass, 
  BookMarked, 
  MessageSquare,
  Settings,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { profile, totalXP, showComingSoon, resetOnboarding } = useApp();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleIncompleteClick = (name: string) => {
    onClose();
    showComingSoon(name);
  };

  const handleNavigate = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-right">
        
        {/* Drawer Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-zinc-100/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-zinc-900 flex items-center justify-center text-white font-black text-sm shadow-md">
              AW
            </div>
            <div>
              <span className="font-extrabold text-sm text-gray-900 block leading-tight">
                ANPADH WALLAH
              </span>
              <span className="text-[10px] text-zinc-900 font-bold block">
                {profile?.level || 'Scholar'}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* XP Status Card */}
        <div className="m-3 p-3.5 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-800 text-white shadow-md flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">Total Progress XP</div>
            <div className="text-xl font-black flex items-center gap-1.5">
              {totalXP} XP <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
          <span className="text-2xl">🗿</span>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs font-semibold">
          
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 block mb-1">
              Study Packs
            </span>
            <button
              onClick={() => handleNavigate('/')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-black bg-zinc-100 font-bold"
            >
              <Layers className="w-4 h-4 text-zinc-900" />
              <span>Available Batches</span>
            </button>
            <button
              onClick={() => handleIncompleteClick('Power Batch')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-600 hover:bg-gray-50"
            >
              <Flame className="w-4 h-4 text-gray-400" />
              <span>Power Batch</span>
            </button>
            <button
              onClick={() => handleNavigate('/test-series')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-zinc-100 hover:text-black"
            >
              <FileText className="w-4 h-4 text-gray-400" />
              <span>Test Series</span>
            </button>
            <button
              onClick={() => handleNavigate('/my-tests')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-zinc-100 hover:text-black"
            >
              <CheckSquare className="w-4 h-4 text-gray-400" />
              <span>My Test</span>
            </button>
            <button
              onClick={() => handleNavigate('/scholarship')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-zinc-100 hover:text-black"
            >
              <Award className="w-4 h-4 text-gray-400" />
              <span>Scholarship</span>
            </button>
          </div>

          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 block mb-1">
              Learn Online
            </span>
            <button
              onClick={() => handleNavigate('/study')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-zinc-100 hover:text-black"
            >
              <BookOpen className="w-4 h-4 text-gray-400" />
              <span>Study Room</span>
            </button>
            <button
              onClick={() => handleNavigate('/pi')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-gray-700 hover:bg-zinc-100 hover:text-black"
            >
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4 text-gray-400" />
                <span>Pi AI</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.2 bg-zinc-200 text-zinc-900 rounded font-bold">BETA</span>
            </button>
            <button
              onClick={() => handleNavigate('/library')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-700 hover:bg-zinc-100 hover:text-black"
            >
              <Library className="w-4 h-4 text-gray-400" />
              <span>Library</span>
            </button>
          </div>

          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 block mb-1">
              Explore
            </span>
            <button
              onClick={() => handleIncompleteClick('AW Store')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-600 hover:bg-gray-50"
            >
              <ShoppingBag className="w-4 h-4 text-gray-400" />
              <span>AW Store</span>
            </button>
            <button
              onClick={() => handleIncompleteClick('AW Books')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-600 hover:bg-gray-50"
            >
              <BookMarked className="w-4 h-4 text-gray-400" />
              <span>AW Books</span>
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-100 bg-gray-50 space-y-1">
          <button
            onClick={() => handleNavigate('/settings')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-200"
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
          <button
            onClick={() => {
              onClose();
              resetOnboarding();
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-gray-500 hover:text-gray-900"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Anpadh Test</span>
          </button>
        </div>

      </div>
    </div>
  );
};
