import React, { useState } from 'react';
import { Award, Sparkles, AlertTriangle, Laugh, CheckCircle2, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Scholarship: React.FC = () => {
  const [dodgeCount, setDodgeCount] = useState(0);
  const [buttonOffset, setButtonOffset] = useState({ x: 0, y: 0 });
  const [quizStep, setQuizStep] = useState<0 | 1 | 2>(0); // 0 = idle, 1 = ragebait questions, 2 = result
  const [selectedTrap, setSelectedTrap] = useState<string>('');

  const dodgeMessages = [
    'Claim ₹1,00,000 Cash Scholarship 💰',
    'Arey ruk jaa bhai, itni jaldi kya hai? 🏃',
    'Pakad ke dikhao! Skill issue hai kya? 😜',
    'Accha baba theek hai, ab click karo 🙄'
  ];

  const handleTrollClick = () => {
    if (dodgeCount < 3) {
      const nextCount = dodgeCount + 1;
      setDodgeCount(nextCount);
      setButtonOffset({
        x: (Math.random() > 0.5 ? 1 : -1) * (60 + Math.random() * 80),
        y: (Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 40)
      });
    } else {
      setButtonOffset({ x: 0, y: 0 });
      setQuizStep(1);
    }
  };

  const handleClaimFinal = () => {
    setQuizStep(2);
    try {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    } catch (e) {
      // safe fallback
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-zinc-400/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-zinc-800/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-300 text-black text-xs font-black uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5" /> AWAT 2026 — Mega Scholarship Scam*
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Win Up To <span className="text-white">100% Scholarship</span> on ₹∞ Fee! 🤑
          </h1>
          <p className="text-xs sm:text-sm text-zinc-200 max-w-2xl leading-relaxed">
            India's first scholarship test jahan aap jitna zyada confident jhooth bolenge, utna zyada discount milega. 
            <span className="text-zinc-200 font-bold"> (*Note: 100% discount on ₹∞ is mathematically still ₹∞. Cry about it.)</span>
          </p>
        </div>
      </div>

      {/* Ridiculous Scholarship Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            emoji: '🥈',
            rank: 'Rank 1 - 10',
            prize: '₹0.00 + Free Chai*',
            desc: 'Valid only in your dreams between 2 PM and 4 PM during Nindshastra lecture.',
            badge: 'Most Popular'
          },
          {
            emoji: '🥇',
            rank: 'Rank 11 - 1000',
            prize: '200% Confidence Boost',
            desc: 'You get official permission to argue with your Physics teacher using "Trust me bro".',
            badge: 'High Ego'
          },
          {
            emoji: '🗿',
            rank: 'All Participants',
            prize: '100% Fee Waiver',
            desc: 'Your ₹∞ tuition fee is waived down to ₹0! You still owe us 1 samosa though.',
            badge: 'Guaranteed'
          }
        ].map((tier, i) => (
          <div key={i} className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-3xl">{tier.emoji}</span>
              <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-zinc-100 text-black">
                {tier.badge}
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase">{tier.rank}</span>
              <h3 className="text-lg font-black text-gray-900 mt-0.5">{tier.prize}</h3>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">{tier.desc}</p>
          </div>
        ))}
      </div>

      {/* Interactive Ragebait Claim Box */}
      <div className="bg-white rounded-3xl border-2 border-dashed border-zinc-300 p-6 sm:p-10 text-center space-y-6 shadow-sm">
        {quizStep === 0 && (
          <div className="space-y-5">
            <div className="text-5xl animate-bounce">💸</div>
            <h2 className="text-2xl font-black text-gray-900">
              Ready to Claim Your Instant Scholarship?
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
              Bas neeche diye gaye button par click karo aur apna ₹1,00,000* ka imaginary cheque le jao!
            </p>

            <div className="py-6 flex justify-center">
              <button
                onMouseEnter={() => {
                  if (dodgeCount < 3) handleTrollClick();
                }}
                onClick={handleTrollClick}
                style={{
                  transform: `translate(${buttonOffset.x}px, ${buttonOffset.y}px)`
                }}
                className="px-7 py-4 rounded-2xl bg-gradient-to-r from-zinc-800 to-zinc-700 hover:from-zinc-900 hover:to-zinc-800 text-white font-black text-sm shadow-xl transition-transform duration-150 cursor-pointer"
              >
                {dodgeMessages[dodgeCount]}
              </button>
            </div>

            {dodgeCount > 0 && dodgeCount < 3 && (
              <p className="text-xs font-bold text-red-500 animate-pulse">
                Skill issue detected! Button bhi tumse fast bhaag raha hai 💀
              </p>
            )}
          </div>
        )}

        {quizStep === 1 && (
          <div className="max-w-lg mx-auto text-left space-y-5 animate-scale-in">
            <div className="flex items-center gap-2 text-xs font-black text-zinc-900 uppercase">
              <AlertTriangle className="w-4 h-4 text-zinc-800" />
              Final Verification Question
            </div>
            <h3 className="text-xl font-black text-gray-900">
              Sach batana: Jab last time 18-hour study timetable banaya tha, woh kitne din chala?
            </h3>

            <div className="space-y-2.5">
              {[
                '2 ghante (Lunch ke baad so gaya)',
                '1 din (Tuesday aate hi khatam)',
                'Sirf pen kharidne tak chala tha',
                'Main timetable banata hi nahi, seedha panic karta hoon'
              ].map((opt) => (
                <button
                  key={opt}
                  onClick={() => setSelectedTrap(opt)}
                  className={`w-full text-left p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedTrap === opt
                      ? 'border-zinc-900 bg-zinc-100 text-zinc-950 font-bold'
                      : 'border-gray-200 hover:border-zinc-300 text-gray-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <button
              onClick={handleClaimFinal}
              disabled={!selectedTrap}
              className={`w-full py-3.5 rounded-2xl font-black text-sm transition-all ${
                selectedTrap
                  ? 'bg-zinc-900 hover:bg-black text-white cursor-pointer shadow-lg'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Verify & Unlock My Reward 🎉
            </button>
          </div>
        )}

        {quizStep === 2 && (
          <div className="max-w-md mx-auto space-y-4 animate-scale-in">
            <div className="text-5xl">🤡</div>
            <h2 className="text-2xl font-black text-gray-900">
              CONGRATULATIONS! YOU WON ₹0.00!
            </h2>
            <div className="p-5 rounded-2xl bg-gradient-to-br from-zinc-950 to-black text-white text-left space-y-2 shadow-xl">
              <div className="text-[10px] font-bold text-zinc-200 uppercase tracking-wider">
                Official AW Scholarship Certificate
              </div>
              <p className="text-sm font-bold">
                Awarded for Brutal Honesty: <span className="text-white">"{selectedTrap}"</span>
              </p>
              <p className="text-xs text-zinc-300">
                Your ₹∞ course fee has been reduced to <strong>₹0</strong>. Jaake ab lectures dekho, free mein hi sab mil raha hai!
              </p>
            </div>
            <button
              onClick={() => {
                setQuizStep(0);
                setDodgeCount(0);
                setSelectedTrap('');
              }}
              className="text-xs font-bold text-zinc-900 hover:underline cursor-pointer"
            >
              Get Trolled Again ↻
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
