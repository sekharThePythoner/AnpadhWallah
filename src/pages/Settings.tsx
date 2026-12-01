import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  RotateCcw, 
  Trash2, 
  ShieldAlert, 
  Check, 
  Sparkles, 
  Award, 
  Volume2, 
  Coffee,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Settings: React.FC = () => {
  const { profile, resetOnboarding, resetAllProgress, totalXP, getOverallProgress } = useApp();
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [confidenceMode, setConfidenceMode] = useState(true);
  const [chaiBreakAlerts, setChaiBreakAlerts] = useState(true);
  const overall = getOverallProgress();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-zinc-200 text-black flex items-center justify-center font-black text-2xl shadow-inner">
            ⚙️
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Anpadh Settings & Preferences
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Configure your local study environment, reset diagnostic tests, or clear local storage.
            </p>
          </div>
        </div>

        <div className="px-4 py-2 bg-zinc-100 rounded-2xl border border-zinc-200 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-zinc-900" />
          <span className="text-xs font-bold text-zinc-950">{totalXP} Total XP Earned</span>
        </div>
      </div>

      {/* Student Profile Card */}
      <div className="bg-gradient-to-br from-zinc-900 to-black text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-zinc-700/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-900/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🗿</span>
            <div>
              <h2 className="text-lg font-bold">Your Anpadh Wallah Identity</h2>
              <p className="text-xs text-gray-400">Locally saved on this browser</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-zinc-700/20 border border-zinc-300/30 text-zinc-200 rounded-full text-xs font-bold uppercase tracking-wider">
            Verified Scholar
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <span className="text-xs text-gray-400 block mb-1">Anpadh Level</span>
            <span className="text-lg font-extrabold text-white">{profile?.level || 'Seedhe-Saadhe'}</span>
          </div>
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <span className="text-xs text-gray-400 block mb-1">Anpadhata Umar</span>
            <span className="text-lg font-extrabold text-white">{profile?.duration || 'Bachpan Se'}</span>
          </div>
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <span className="text-xs text-gray-400 block mb-1">Overall Lectures</span>
            <span className="text-lg font-extrabold text-emerald-400">{overall.completed} / {overall.total} Completed ({overall.percentage}%)</span>
          </div>
        </div>

        <button
          onClick={resetOnboarding}
          className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Retake Diagnostic Onboarding Test
        </button>
      </div>

      {/* Funny Preferences */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-lg font-extrabold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
          <Coffee className="w-5 h-5 text-zinc-800" /> Platform Preferences
        </h2>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
          <div>
            <h4 className="text-sm font-bold text-gray-800">Unlimited Confidence Mode</h4>
            <p className="text-xs text-gray-500">Allows you to answer DPP questions with 100% confidence even when completely clueless.</p>
          </div>
          <button
            onClick={() => setConfidenceMode(!confidenceMode)}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${confidenceMode ? 'bg-zinc-900' : 'bg-gray-300'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${confidenceMode ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
          <div>
            <h4 className="text-sm font-bold text-gray-800">Faculty Chai Break Notifications</h4>
            <p className="text-xs text-gray-500">Show satirical alerts when navigating to unfinished institute departments.</p>
          </div>
          <button
            onClick={() => setChaiBreakAlerts(!chaiBreakAlerts)}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${chaiBreakAlerts ? 'bg-zinc-900' : 'bg-gray-300'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${chaiBreakAlerts ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50/60 rounded-3xl p-6 sm:p-8 border border-red-100 shadow-sm space-y-4">
        <h2 className="text-lg font-extrabold text-red-900 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-600" /> Danger Zone
        </h2>
        <p className="text-xs text-red-700 leading-relaxed">
          Resetting all data will wipe out all completed lectures, DPP scores, earned XP, and your onboarding profile from this browser's LocalStorage. This action cannot be reversed.
        </p>

        {!showConfirmReset ? (
          <button
            onClick={() => setShowConfirmReset(true)}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-md"
          >
            <Trash2 className="w-4 h-4" /> Reset All AW Progress & Data
          </button>
        ) : (
          <div className="p-4 bg-white rounded-2xl border border-red-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-bold text-red-900">Are you sure? All your Infinity XP will be lost!</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-bold hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  resetAllProgress();
                  setShowConfirmReset(false);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700"
              >
                Yes, Reset Everything
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
