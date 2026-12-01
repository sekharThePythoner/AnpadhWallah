import React, { useState } from 'react';
import { Zap, Send, AlertTriangle, Bot, Sparkles, Coffee } from 'lucide-react';

export const Pi: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'bot'; text: string }>>([
    {
      role: 'bot',
      text: 'Namaste! Main hoon Pi (AW AI Tutor). Pehle hi bata doon: yeh section abhi INCOMPLETE hai! Faculty ne mujhe abhi samosa aur chai laane bheja hai, toh main sirf aadhe-adhure jokes hi maar sakta hoon. 🚧'
    }
  ]);

  const botReplies = [
    '🚧 System Incomplete: Mera neural network abhi chai break par hai. Kripya lectures section mein jaakar padhai karein!',
    '⚠️ Work In Progress: Yeh feature abhi complete nahi hua hai! Lekin mera confidence 100% hai ki aap pass ho jaoge.',
    '☕ Error 404 (Gyaan Not Found): Pi AI abhi training par hai. Tab tak Nindshastra ka Lecture 1 dekh lo!',
    '🗿 Incomplete Module: Main abhi beta v0.001 mein hoon. Aapne jo pucha uska jawab "Option C" ho sakta hai (shayad).'
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    const reply = botReplies[Math.floor(Math.random() * botReplies.length)];
    setMessages(prev => [...prev, { role: 'user', text: userMsg }, { role: 'bot', text: reply }]);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in pb-16">
      {/* Incomplete Warning Banner */}
      <div className="bg-zinc-100 border-2 border-zinc-200 rounded-3xl p-5 sm:p-6 flex items-start gap-4 shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-zinc-300 text-black flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600 text-white">
              Incomplete Section
            </span>
            <span className="text-xs font-bold text-zinc-900">v0.001 Alpha Preview</span>
          </div>
          <h1 className="text-lg sm:text-xl font-black text-gray-900">
            Pi (AW AI Tutor) is Currently Incomplete! 🚧
          </h1>
          <p className="text-xs sm:text-sm text-zinc-950 leading-relaxed">
            Dhyan dein: Yeh AI section abhi <strong>complete nahi hai</strong> (under construction). Full AI doubt-solving future update mein aayegi. Neeche sirf ek demo preview hai!
          </p>
        </div>
      </div>

      {/* Preview Chat Container */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-[500px]">
        <div className="px-6 py-4 bg-gradient-to-r from-zinc-900 to-black text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-zinc-900 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-black flex items-center gap-2">
                Pi — Anpadh AI <span className="text-[10px] px-2 py-0.5 bg-zinc-300 text-black rounded-full font-extrabold">INCOMPLETE</span>
              </h2>
              <span className="text-[11px] text-zinc-300">Status: Chai Break Mode ☕</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50/50">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-zinc-900 text-white rounded-br-none font-medium'
                    : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-xs'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-3 sm:p-4 bg-white border-t border-gray-100 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Pi anything (warning: incomplete AI)..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-gray-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-black text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
