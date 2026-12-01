import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  RotateCcw, 
  Award, 
  Sparkles, 
  ArrowRight, 
  Download,
  AlertTriangle,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DPP, DPPQuestion } from '../types';
import { useApp } from '../context/AppContext';

interface DPPQuizProps {
  dpp: DPP;
  chapterTitle: string;
}

export const DPPQuiz: React.FC<DPPQuizProps> = ({ dpp, chapterTitle }) => {
  const { saveDPPScore, getDPPResult, showComingSoon } = useApp();
  
  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<number, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);

  const previousResult = getDPPResult(dpp.id);
  const questions = dpp.questions;
  const currentQ = questions[currentQuestionIndex];

  const handleSelectOption = (index: number) => {
    if (submittedQuestions[currentQuestionIndex]) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQuestionIndex]: index }));
  };

  const handleSubmitCurrent = () => {
    setSubmittedQuestions(prev => ({ ...prev, [currentQuestionIndex]: true }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate score and finish
      let score = 0;
      questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctIndex) {
          score++;
        }
      });
      saveDPPScore(dpp.id, score, questions.length);
      setIsFinished(true);

      // Trigger celebration if passed
      if (score >= Math.ceil(questions.length / 2)) {
        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7 }
          });
        } catch (e) {
          // safe fallback
        }
      }
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setSubmittedQuestions({});
    setIsFinished(false);
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-gray-200 text-center space-y-3">
        <span className="text-4xl">📝</span>
        <h3 className="text-lg font-bold text-gray-800">DPP Test Abhi Prepare Ho Raha Hai</h3>
        <p className="text-xs text-gray-500">Faculty is writing more impossible questions. Tab tak chai piyo!</p>
      </div>
    );
  }

  // Quiz Results Screen
  if (isFinished) {
    let finalScore = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) finalScore++;
    });
    const percentage = Math.round((finalScore / questions.length) * 100);

    return (
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm text-center space-y-6 animate-scale-in">
        <div className="w-20 h-20 rounded-3xl bg-zinc-100 text-black flex items-center justify-center text-4xl mx-auto shadow-inner">
          {percentage >= 70 ? '🏆' : percentage >= 40 ? '😎' : '🗿'}
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-900 bg-zinc-100 px-3 py-1 rounded-full">
            DPP Scorecard
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-2">
            {percentage >= 70
              ? 'Maha-Genius Certified!'
              : percentage >= 40
              ? 'Average Se Thoda Upar!'
              : 'Certified Anpadh Legend!'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {chapterTitle} — {dpp.title}
          </p>
        </div>

        {/* Score Ring */}
        <div className="max-w-xs mx-auto bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-2">
          <div className="text-4xl font-black text-gray-900">
            {finalScore} <span className="text-xl text-gray-400">/ {questions.length}</span>
          </div>
          <div className="text-xs font-bold text-black">
            Accuracy: {percentage}%
          </div>
          <p className="text-[11px] text-gray-500 italic">
            {percentage === 100
              ? '100% Tukka Accuracy! IIT Professor bhi hairaan hain.'
              : percentage >= 50
              ? 'Passing marks aa gaye. Ab relax karo.'
              : 'Fikar mat karo, confidence hamesha 100% rehna chahiye!'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={handleRetry}
            className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-black text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry DPP Test</span>
          </button>

          <button
            onClick={() => showComingSoon('DPP Official Answer Sheet Download')}
            className="px-5 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Solution Sheet</span>
          </button>
        </div>
      </div>
    );
  }

  const isSubmitted = !!submittedQuestions[currentQuestionIndex];
  const userSelected = selectedAnswers[currentQuestionIndex];

  return (
    <div className="bg-white rounded-3xl border border-gray-200/90 shadow-sm p-5 sm:p-8 space-y-6 animate-fade-in">
      
      {/* Quiz Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-zinc-900 uppercase tracking-wider">
              {dpp.title}
            </span>
            {previousResult && (
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                Prev Score: {previousResult.score}/{previousResult.total}
              </span>
            )}
          </div>
          <h3 className="text-lg sm:text-xl font-black text-gray-900 mt-0.5">
            Daily Practice Problem Test ✍️
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-500">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === currentQuestionIndex
                    ? 'bg-zinc-900 ring-2 ring-zinc-300'
                    : submittedQuestions[i]
                    ? 'bg-emerald-500'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Question Text */}
      <div className="space-y-4">
        <div className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
          <span className="text-zinc-900 mr-2 font-black">Q{currentQuestionIndex + 1}.</span>
          {currentQ.question}
        </div>

        {/* 4 Options Grid */}
        <div className="space-y-2.5 pt-2">
          {currentQ.options.map((option, optIdx) => {
            const isChosen = userSelected === optIdx;
            const isCorrect = currentQ.correctIndex === optIdx;

            let optionStyle = "border-gray-200 hover:border-zinc-300 hover:bg-zinc-100/40 text-gray-800";
            if (isSubmitted) {
              if (isCorrect) {
                optionStyle = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold ring-1 ring-emerald-400";
              } else if (isChosen && !isCorrect) {
                optionStyle = "bg-red-50 border-red-400 text-red-900 font-bold";
              } else {
                optionStyle = "border-gray-100 text-gray-400 opacity-60";
              }
            } else if (isChosen) {
              optionStyle = "bg-zinc-100 border-zinc-900 text-zinc-950 font-bold shadow-xs";
            }

            return (
              <div
                key={optIdx}
                onClick={() => handleSelectOption(optIdx)}
                className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black ${
                    isChosen 
                      ? 'bg-zinc-900 text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="text-xs sm:text-sm font-medium">{option}</span>
                </div>

                {isSubmitted && (
                  isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  ) : isChosen ? (
                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  ) : null
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Explanation & Roast Box (After Submission) */}
      {isSubmitted && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5 animate-slide-up">
          <div className="flex items-center gap-2 text-xs font-black text-gray-800">
            <HelpCircle className="w-4 h-4 text-zinc-900" />
            <span>Explanation & Solution:</span>
          </div>
          <p className="text-xs text-gray-700 leading-relaxed">
            {currentQ.explanation}
          </p>

          {currentQ.memeRoast && (
            <div className="text-[11px] font-bold text-zinc-950 bg-zinc-200/70 p-2.5 rounded-xl border border-zinc-300/60 flex items-center gap-2">
              <span className="text-base">🗿</span>
              <span>Faculty Roast: {currentQ.memeRoast}</span>
            </div>
          )}
        </div>
      )}

      {/* Action Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-xs text-gray-400 font-medium">
          Select one option and click submit
        </span>

        <div className="flex items-center gap-3">
          {!isSubmitted ? (
            <button
              onClick={handleSubmitCurrent}
              disabled={userSelected === undefined}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                userSelected !== undefined
                  ? 'bg-zinc-900 hover:bg-black text-white shadow-md shadow-zinc-900/20 cursor-pointer'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-zinc-900 to-zinc-800 hover:from-zinc-700 hover:to-zinc-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
            >
              <span>{currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'View Final Score'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
