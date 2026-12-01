import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  ChevronDown, 
  MoreVertical, 
  RotateCcw, 
  Settings as SettingsIcon,
  LogOut,
  Coffee,
  Menu,
  GraduationCap
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SearchModal } from './SearchModal';

interface NavbarProps {
  onToggleMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleMobileMenu }) => {
  const { profile, totalXP, resetOnboarding, showComingSoon, selectedBatchFilter, setSelectedBatchFilter } = useApp();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isBatchDropdownOpen, setIsBatchDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const batchOptions = [
    'All Batches',
    'Class 12 - AW Special',
    'JEE / NEET Parody',
    'Chai Break Division'
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] h-16 transition-all">
        <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          
          {/* Left: Mobile Drawer Trigger + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Toggle Navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div 
              onClick={() => navigate('/')} 
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              {/* AW Logo Badge */}
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-black via-zinc-900 to-zinc-800 flex items-center justify-center text-white font-black text-sm shadow-md shadow-zinc-900/20 group-hover:scale-105 transition-transform">
                AW
              </div>
              <div className="hidden sm:block">
                <span className="font-black text-base tracking-tight text-gray-900 group-hover:text-black transition-colors">
                  ANPADH WALLAH
                </span>
                <span className="text-[10px] text-zinc-900 font-bold block -mt-1 tracking-wide">
                  GYAAN KAM, CONFIDENCE ∞
                </span>
              </div>
            </div>

            {/* Current Batch Selector (Desktop) - PW inspired */}
            <div className="relative hidden md:block ml-3">
              <button
                onClick={() => setIsBatchDropdownOpen(!isBatchDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100/90 hover:bg-gray-200/80 text-xs font-bold text-gray-800 transition-colors border border-gray-200/60"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{selectedBatchFilter}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
              </button>

              {isBatchDropdownOpen && (
                <div 
                  className="absolute top-full left-0 mt-1.5 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-1.5 z-50 animate-scale-in"
                  onClick={() => setIsBatchDropdownOpen(false)}
                >
                  {batchOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        setSelectedBatchFilter(opt);
                        if (location.pathname !== '/') navigate('/');
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-semibold hover:bg-zinc-100 transition-colors flex items-center justify-between ${
                        selectedBatchFilter === opt ? 'text-black bg-zinc-100/60' : 'text-gray-700'
                      }`}
                    >
                      {opt}
                      {selectedBatchFilter === opt && <span className="w-1.5 h-1.5 rounded-full bg-zinc-900" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center: Global Search Bar */}
          <div className="flex-1 max-w-md mx-2 sm:mx-6">
            <div
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-gray-100/80 hover:bg-gray-100 text-gray-500 cursor-pointer border border-transparent hover:border-zinc-300 transition-all group"
            >
              <Search className="w-4 h-4 text-gray-400 group-hover:text-zinc-900 transition-colors" />
              <span className="text-xs sm:text-sm font-medium text-gray-400 group-hover:text-gray-600 flex-1 truncate">
                Search batches, notes, lectures...
              </span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-gray-400 bg-white rounded border border-gray-200 shadow-xs">
                /
              </kbd>
            </div>
          </div>

          {/* Right: XP Counter & User Profile */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            
            {/* XP Counter Pill matching PW screenshot */}
            <div 
              onClick={() => showComingSoon('AW Leaderboard & Redeem Store')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-zinc-100 to-zinc-100 border border-zinc-300/80 shadow-xs cursor-pointer hover:border-zinc-400 transition-all hover:scale-105"
              title="Click to view XP Leaderboard"
            >
              <div className="w-5 h-5 rounded-md bg-zinc-900 text-white flex items-center justify-center shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="text-xs font-black text-zinc-950 tracking-tight">
                {totalXP} <span className="font-bold text-[11px] text-black">XP</span>
              </div>
            </div>

            {/* Desktop User Avatar & Greeting */}
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 p-1 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-300 to-zinc-800 text-white font-extrabold text-sm flex items-center justify-center shadow-sm">
                  {profile?.level === 'Certified Paglu' ? '🗿' : profile?.level === 'Maha-Buddhu' ? '🤯' : '😎'}
                </div>
                <div className="hidden xl:block text-left">
                  <div className="text-xs font-bold text-gray-800 leading-tight">
                    Hi, {profile?.level ? profile.level.split('-')[0] : 'Scholar'}
                  </div>
                  <div className="text-[10px] text-emerald-600 font-semibold leading-tight">
                    Online • 100% Confident
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden sm:block" />
              </button>

              {/* Profile Dropdown */}
              {isProfileMenuOpen && (
                <div 
                  className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 animate-scale-in"
                  onClick={() => setIsProfileMenuOpen(false)}
                >
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-xs text-gray-400 font-medium">Signed in as</p>
                    <p className="text-sm font-extrabold text-gray-900">{profile?.level || 'Anpadh Wallah Member'}</p>
                    <p className="text-[11px] text-zinc-900 font-semibold">{profile?.duration || 'Infinity Experience'}</p>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => navigate('/settings')}
                      className="w-full px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-zinc-100 hover:text-black flex items-center gap-2.5 transition-colors"
                    >
                      <SettingsIcon className="w-4 h-4 text-gray-400" />
                      Settings & Preferences
                    </button>
                    <button
                      onClick={() => showComingSoon('Offline Study Centre')}
                      className="w-full px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-zinc-100 hover:text-black flex items-center gap-2.5 transition-colors"
                    >
                      <Coffee className="w-4 h-4 text-gray-400" />
                      Chai Break Lounge
                    </button>
                    <button
                      onClick={resetOnboarding}
                      className="w-full px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-zinc-100 hover:text-black flex items-center gap-2.5 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 text-gray-400" />
                      Retake Anpadh Test
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile 3-dot menu */}
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl"
              aria-label="More options"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

        </div>
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
