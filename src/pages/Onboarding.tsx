import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, Heart, Laugh, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AnpadhLevel, AnpadhAge } from '../types';

interface OnboardingProps {
  onComplete?: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedLevel, setSelectedLevel] = useState<AnpadhLevel | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<AnpadhAge | null>(null);

  const levels: Array<{
    id: AnpadhLevel;
    title: string;
    emoji: string;
    tag: string;
    desc: string;
    symptom: string;
  }> = [
    {
      id: 'Seedhe-Saadhe',
      title: 'Seedhe-Saadhe',
      emoji: '😇',
      tag: 'Innocent Anpadh',
      desc: 'Syllabus exam ke din subah 8 baje pata chalta hai. Dil ke saaf, dimaag se relaxed.',
      symptom: 'Symptom: Sochte hain school/college attend karne se apne aap degree mil jaati hai.'
    },
    {
      id: 'Bhole-Bhaale',
      title: 'Bhole-Bhaale',
      emoji: '🥺',
      tag: 'Hopeful Anpadh',
      desc: 'Lagta hai study motivation shorts dekhne se marks badh jayenge. 18-hour timetable specialist.',
      symptom: 'Symptom: Stationery khareedne mein 3 ghante lagate hain, padhai mein 3 minute.'
    },
    {
      id: 'Maha-Buddhu',
      title: 'Maha-Buddhu',
      emoji: '🤯',
      tag: 'Legendary Anpadh',
      desc: 'Confidence 200%, accuracy 0%. Option C ko universe ka antim satya maan chuke hain.',
      symptom: 'Symptom: Viva mein teacher se hi cross-questioning shuru kar dete hain.'
    },
    {
      id: 'Certified Paglu',
      title: 'Certified Paglu',
      emoji: '🗿',
      tag: 'Ultra Pro Max Anpadh',
      desc: 'Answer sheet mein shayari aur Bollywood dialogue likhne wale mahapurush. Gyaan kam, swag unlimited.',
      symptom: 'Symptom: Calculator par 80085 likh ke khush hote hain.'
    }
  ];

  const durations: Array<{
    id: AnpadhAge;
    label: string;
    subtext: string;
    icon: string;
  }> = [
    { id: 'Bachpan Se', label: 'Bachpan Se', subtext: 'Janam se hi genius mode off hai 🍼', icon: '👶' },
    { id: '10 Saal Se', label: '10 Saal Se', subtext: 'Middle school se bas vibe hi chal rahi hai 🎒', icon: '🏫' },
    { id: '5 Saal Se', label: '5 Saal Se', subtext: 'Class 9th ki physics ne hila ke rakh diya ⚡', icon: '🌪️' },
    { id: '1 Saal Se', label: '1 Saal Se', subtext: 'Drop year / exam preparation ka trauma 📚', icon: '☕' },
    { id: '6 Months Se', label: '6 Months Se', subtext: 'Naya semester aaya aur game over ho gaya 🎮', icon: '📉' },
    { id: 'Abhi-Abhi Shuru Hui', label: 'Abhi-Abhi Shuru Hui', subtext: 'Achanak se hosh aaya ki kuch samajh nahi aa raha 🚨', icon: '💡' }
  ];

  const handleStep1Submit = () => {
    if (selectedLevel) {
      setStep(2);
    }
  };

  const handleStep2Submit = () => {
    if (selectedDuration && selectedLevel) {
      setStep(3);
    }
  };

  const handleFinalEnter = () => {
    if (selectedLevel && selectedDuration) {
      completeOnboarding(selectedLevel, selectedDuration);
      if (onComplete) onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white flex flex-col justify-center items-center p-4 sm:p-6 relative overflow-hidden select-none">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zinc-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-800/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top Brand Pill */}
      <div className="mb-6 flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 shadow-lg">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center font-black text-white text-sm shadow-md">
          AW
        </div>
        <div className="text-left">
          <span className="font-extrabold text-sm tracking-wider text-zinc-300">ANPADH WALLAH</span>
          <span className="text-[11px] text-gray-300 block font-medium">Padhega India, Tabhi Toh Hasega India!</span>
        </div>
      </div>

      {/* Progress Dots */}
      <div className="flex items-center gap-2 mb-8">
        <div className={`h-2 rounded-full transition-all duration-300 ${step >= 1 ? 'w-8 bg-zinc-700' : 'w-2 bg-white/20'}`} />
        <div className={`h-2 rounded-full transition-all duration-300 ${step >= 2 ? 'w-8 bg-zinc-700' : 'w-2 bg-white/20'}`} />
        <div className={`h-2 rounded-full transition-all duration-300 ${step === 3 ? 'w-8 bg-zinc-800' : 'w-2 bg-white/20'}`} />
      </div>

      {/* STEP 1: Level of Anpadh */}
      {step === 1 && (
        <div className="max-w-4xl w-full text-center animate-fade-in">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-zinc-700/20 border border-zinc-400/30 text-zinc-300 text-xs font-semibold rounded-full uppercase tracking-wider mb-3">
              Step 1 of 2 — Diagnostic Test
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">
              AAP KITNE LEVEL KE ANPADH HO? 🤔
            </h1>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto">
              Sahi option chuniye. Ghabrayiye mat, yahan zero marks aane par bhi stand-up comedian bante hain.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-8">
            {levels.map((item) => {
              const isSelected = selectedLevel === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedLevel(item.id)}
                  className={`relative p-5 rounded-2xl cursor-pointer border-2 transition-all duration-200 transform hover:-translate-y-1 ${
                    isSelected
                      ? 'bg-zinc-950/60 border-zinc-400 shadow-xl shadow-zinc-700/20 ring-2 ring-zinc-400/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl p-2 bg-white/10 rounded-xl">{item.emoji}</span>
                      <div>
                        <h3 className="text-lg font-bold text-white">{item.title}</h3>
                        <span className="text-xs text-zinc-300 font-medium">{item.tag}</span>
                      </div>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-6 h-6 text-zinc-400 flex-shrink-0 animate-scale-in" />
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 mb-2 leading-relaxed">{item.desc}</p>
                  <p className="text-[11px] text-zinc-200/90 font-medium italic bg-black/20 p-2 rounded-lg">
                    {item.symptom}
                  </p>
                </div>
              );
            })}
          </div>

          <button
            onClick={handleStep1Submit}
            disabled={!selectedLevel}
            className={`px-8 py-3.5 rounded-xl font-bold text-base transition-all duration-200 flex items-center justify-center gap-2 mx-auto ${
              selectedLevel
                ? 'bg-gradient-to-r from-zinc-900 to-zinc-800 text-white hover:from-zinc-700 hover:to-zinc-700 shadow-lg shadow-zinc-900/30 cursor-pointer transform hover:scale-105'
                : 'bg-white/10 text-gray-400 cursor-not-allowed'
            }`}
          >
            Aage Badho <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* STEP 2: Age of Anpadhata */}
      {step === 2 && (
        <div className="max-w-3xl w-full text-center animate-fade-in">
          <div className="mb-8">
            <span className="inline-block px-3 py-1 bg-zinc-700/20 border border-zinc-400/30 text-zinc-300 text-xs font-semibold rounded-full uppercase tracking-wider mb-3">
              Step 2 of 2 — Anpadhata Experience
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-3">
              AAPKI ANPADHATA KI UMAR KITNI HAI? ⏳
            </h1>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto">
              Aap is glorious ignorance state mein kab se exist kar rahe hain?
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 text-left mb-8">
            {durations.map((item) => {
              const isSelected = selectedDuration === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedDuration(item.id)}
                  className={`p-4 rounded-xl cursor-pointer border-2 transition-all duration-200 flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-zinc-950/70 border-zinc-400 shadow-lg shadow-zinc-700/20 ring-2 ring-zinc-400/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/25'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-white">{item.label}</h3>
                    <p className="text-[11px] text-gray-300 truncate">{item.subtext}</p>
                  </div>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-zinc-400 flex-shrink-0" />}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/15 text-gray-300 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleStep2Submit}
              disabled={!selectedDuration}
              className={`px-8 py-3.5 rounded-xl font-bold text-base transition-all duration-200 flex items-center gap-2 ${
                selectedDuration
                  ? 'bg-gradient-to-r from-zinc-900 to-zinc-800 text-white hover:from-zinc-700 hover:to-zinc-400 shadow-lg shadow-zinc-900/30 cursor-pointer transform hover:scale-105'
                  : 'bg-white/10 text-gray-400 cursor-not-allowed'
              }`}
            >
              Verify Anpadh Status <Sparkles className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Welcome Popup / Anpadh Identity Card */}
      {step === 3 && (
        <div className="max-w-lg w-full text-center animate-scale-in">
          <div className="bg-gradient-to-b from-zinc-900 to-black border border-zinc-700/40 p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden">
            {/* Ribbon */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-zinc-700 to-zinc-800 text-black font-extrabold text-xs uppercase tracking-wider rounded-full shadow-md mb-4">
              <Award className="w-4 h-4 text-black" /> Official Student ID
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
              🎉 WELCOME TO ANPADH WALLAH!
            </h2>
            <p className="text-zinc-300 text-sm font-medium mb-6">
              "Ab aap officially hamare anpadh parivaar ka hissa hain."
            </p>

            {/* Hilarious ID Card */}
            <div className="bg-black/30 border border-zinc-400/30 rounded-2xl p-5 text-left mb-6 relative">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-xl font-black shadow-inner">
                    AW
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white uppercase tracking-wider">Anpadh Wallah Institute</div>
                    <div className="text-[10px] text-zinc-300 font-mono">ID: AW-2026-999-∞</div>
                  </div>
                </div>
                <span className="text-2xl">🗿</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">Class/Rank:</span>
                  <span className="font-bold text-white">{selectedLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Experience:</span>
                  <span className="font-bold text-white">{selectedDuration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Course Fee:</span>
                  <span className="font-bold text-emerald-400">₹∞ (Waived Off by Faculty)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Starting Confidence:</span>
                  <span className="font-bold text-zinc-400">100% UNLIMITED</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleFinalEnter}
              className="w-full py-4 rounded-xl font-extrabold text-base bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-800 text-white shadow-xl hover:shadow-zinc-700/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              ENTER THE WORLD OF ANPADHNESS 🚀
            </button>
            <p className="text-[11px] text-gray-400 mt-3">
              *Notice: No real marks will be harmed in this experience.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
