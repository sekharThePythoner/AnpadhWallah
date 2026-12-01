import React from 'react';
import { FileText, Sparkles, CheckCircle2, ArrowRight, HelpCircle, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TEST_SERIES_LIST } from '../data/testSeries';
import { useApp } from '../context/AppContext';

export const TestSeries: React.FC = () => {
  const navigate = useNavigate();
  const { isTestSeriesEnrolled, enrollTestSeries, getTestSeriesResult } = useApp();

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-black text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-zinc-700/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800/20 border border-zinc-400/30 text-zinc-300 text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-zinc-400" /> All-India Anpadh Test Series
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            4 Mega Test Series (Combined DPPs) 📝
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">
            Har batch ke sabhi 6 chapters ke DPPs ko mila kar banayi gayi Mega Test Series! Pehle <strong>Enroll</strong> karein, phir <strong>My Test</strong> section mein jaakar attempt karein aur <strong>+200 XP</strong> jeetein!
          </p>
        </div>

        <button
          onClick={() => navigate('/my-tests')}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-2 transition-colors self-start sm:self-center cursor-pointer flex-shrink-0"
        >
          <span>Go to My Test</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* 4 Test Series Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TEST_SERIES_LIST.map((ts) => {
          const enrolled = isTestSeriesEnrolled(ts.id);
          const result = getTestSeriesResult(ts.id);

          return (
            <div
              key={ts.id}
              className="bg-white rounded-3xl border border-gray-200/90 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-zinc-100 text-black border border-zinc-200">
                    {ts.batchNumber}
                  </span>
                  <span className="text-xs font-black text-zinc-800 bg-zinc-100 px-3 py-1 rounded-full flex items-center gap-1 border border-zinc-300/60">
                    <Sparkles className="w-3.5 h-3.5" /> +{ts.xpReward} XP Reward
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-200 flex items-center justify-center text-2xl flex-shrink-0">
                    {ts.facultyAvatar}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 leading-snug">
                      {ts.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      {ts.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500 pt-1">
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-zinc-900" />
                    {ts.questions.length} Combined Questions
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-zinc-800" />
                    All 6 Chapters Included
                  </span>
                </div>

                {result && (
                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center justify-between">
                    <span>Best / Latest Score:</span>
                    <span>{result.score} / {result.total} ({Math.round((result.score / result.total) * 100)}%)</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xl font-black text-gray-900">{ts.price}</span>
                  <span className="text-[10px] font-extrabold text-emerald-600 block">
                    100% FREE ENROLLMENT
                  </span>
                </div>

                {!enrolled ? (
                  <button
                    onClick={() => enrollTestSeries(ts.id, ts.title)}
                    className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs sm:text-sm font-bold shadow-md shadow-zinc-900/20 transition-all cursor-pointer"
                  >
                    Enroll Now
                  </button>
                ) : (
                  <button
                    onClick={() => navigate(`/my-tests?attempt=${ts.id}`)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Attempt in My Test</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
