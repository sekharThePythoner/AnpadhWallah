import React, { useState, useEffect } from 'react';
import { 
  CheckSquare, 
  Play, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  RotateCcw, 
  Sparkles, 
  ArrowLeft,
  Trophy
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TEST_SERIES_LIST, CombinedTestSeries, getTestSeriesById } from '../data/testSeries';
import { useApp } from '../context/AppContext';

export const MyTests: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { progress, isTestSeriesEnrolled, completeTestSeries, getTestSeriesResult } = useApp();

  const [activeTestId, setActiveTestId] = useState<string | null>(() => searchParams.get('attempt'));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<number, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const attemptParam = searchParams.get('attempt');
    if (attemptParam && isTestSeriesEnrolled(attemptParam)) {
      startTest(attemptParam);
    }
  }, [searchParams]);

  const enrolledIds = progress.enrolledTestSeries || [];
  const enrolledSeries = TEST_SERIES_LIST.filter(t => enrolledIds.includes(t.id));

  const activeTest: CombinedTestSeries | undefined = activeTestId ? getTestSeriesById(activeTestId) : undefined;

  const startTest = (id: string) => {
    setActiveTestId(id);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setSubmittedQuestions({});
    setIsFinished(false);
  };

  const exitTest = () => {
    setActiveTestId(null);
    setSearchParams({});
  };

  // Interactive Test Runner View
  if (activeTest) {
    const questions = activeTest.questions;
    const currentQ = questions[currentIdx];
    const isSubmitted = !!submittedQuestions[currentIdx];
    const userSelected = selectedAnswers[currentIdx];

    const handleSubmitCurrent = () => {
      setSubmittedQuestions(prev => ({ ...prev, [currentIdx]: true }));
    };

    const handleNext = () => {
      if (currentIdx < questions.length - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        let score = 0;
        questions.forEach((q, idx) => {
          if (selectedAnswers[idx] === q.correctIndex) score++;
        });
        completeTestSeries(activeTest.id, activeTest.title, score, questions.length);
        setIsFinished(true);
      }
    };

    if (isFinished) {
      let finalScore = 0;
      questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctIndex) finalScore++;
      });
      const percentage = Math.round((finalScore / questions.length) * 100);

      return (
        <div className="max-w-3xl mx-auto space-y-6 animate-scale-in pb-16">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm text-center space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-zinc-100 text-black flex items-center justify-center text-4xl mx-auto shadow-inner">
              {percentage >= 70 ? '🏆' : percentage >= 40 ? '😎' : '🗿'}
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-900 bg-zinc-100 px-3 py-1 rounded-full">
                Mega Test Series Complete
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-2">
                {activeTest.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {percentage >= 70
                  ? 'All-India Anpadh Rank #1! Faculty is shocked.'
                  : 'Confidence 100% raha, bas thoda revision aur chahiye!'}
              </p>
            </div>

            <div className="max-w-xs mx-auto bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-2">
              <div className="text-4xl font-black text-gray-900">
                {finalScore} <span className="text-xl text-gray-400">/ {questions.length}</span>
              </div>
              <div className="text-xs font-bold text-black">
                Accuracy: {percentage}%
              </div>
              <div className="text-[11px] font-extrabold text-zinc-800 flex items-center justify-center gap-1 pt-1">
                <Sparkles className="w-3.5 h-3.5" /> +200 XP Awarded (First Completion)
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => startTest(activeTest.id)}
                className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-black text-white font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Test Series</span>
              </button>
              <button
                onClick={exitTest}
                className="px-6 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-xs sm:text-sm cursor-pointer"
              >
                Back to My Tests
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-3xl mx-auto space-y-5 animate-fade-in pb-16">
        <button
          onClick={exitTest}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-black py-1.5 px-3 rounded-xl hover:bg-zinc-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit to My Tests</span>
        </button>

        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <span className="text-[11px] font-extrabold text-zinc-900 uppercase tracking-wider">
                {currentQ.chapterNumber} • {currentQ.chapterTitle}
              </span>
              <h2 className="text-lg font-black text-gray-900 mt-0.5">
                {activeTest.title}
              </h2>
            </div>
            <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full self-start">
              Q {currentIdx + 1} / {questions.length}
            </span>
          </div>

          <div className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
            <span className="text-zinc-900 mr-2 font-black">Q{currentIdx + 1}.</span>
            {currentQ.question}
          </div>

          <div className="space-y-2.5">
            {currentQ.options.map((option, optIdx) => {
              const isChosen = userSelected === optIdx;
              const isCorrect = currentQ.correctIndex === optIdx;

              let style = 'border-gray-200 hover:border-zinc-300 hover:bg-zinc-100/40 text-gray-800';
              if (isSubmitted) {
                if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                else if (isChosen) style = 'bg-red-50 border-red-400 text-red-900 font-bold';
                else style = 'border-gray-100 text-gray-400 opacity-60';
              } else if (isChosen) {
                style = 'bg-zinc-100 border-zinc-900 text-zinc-950 font-bold';
              }

              return (
                <div
                  key={optIdx}
                  onClick={() => !isSubmitted && setSelectedAnswers(prev => ({ ...prev, [currentIdx]: optIdx }))}
                  className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between cursor-pointer ${style}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black ${
                      isChosen ? 'bg-zinc-900 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">{option}</span>
                  </div>
                  {isSubmitted && (
                    isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    : isChosen ? <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    : null
                  )}
                </div>
              );
            })}
          </div>

          {isSubmitted && (
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 animate-slide-up">
              <div className="flex items-center gap-2 text-xs font-black text-gray-800">
                <HelpCircle className="w-4 h-4 text-zinc-900" />
                <span>Explanation:</span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">{currentQ.explanation}</p>
              {currentQ.memeRoast && (
                <div className="text-[11px] font-bold text-zinc-950 bg-zinc-200/70 p-2.5 rounded-xl flex items-center gap-2">
                  <span>🗿</span>
                  <span>Faculty Roast: {currentQ.memeRoast}</span>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-400">Complete all questions to earn +200 XP</span>
            {!isSubmitted ? (
              <button
                onClick={handleSubmitCurrent}
                disabled={userSelected === undefined}
                className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold ${
                  userSelected !== undefined
                    ? 'bg-zinc-900 hover:bg-black text-white cursor-pointer'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-zinc-900 to-zinc-800 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <span>{currentIdx < questions.length - 1 ? 'Next Question' : 'Finish & Claim +200 XP'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // My Tests Dashboard View
  return (
    <div className="space-y-8 animate-fade-in pb-16">
      <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-black text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-zinc-700/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <CheckSquare className="w-3.5 h-3.5" /> My Enrolled Tests
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            My Test Dashboard 🎯
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
            Aapne jin Test Series mein enroll kiya hai woh yahan hain. Attempt karein aur har Test Series par +200 XP kamaayein!
          </p>
        </div>

        <button
          onClick={() => navigate('/test-series')}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-2 transition-colors self-start sm:self-center cursor-pointer"
        >
          <Trophy className="w-4 h-4 text-white" />
          <span>Browse Test Series</span>
        </button>
      </div>

      {enrolledSeries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrolledSeries.map((ts) => {
            const result = getTestSeriesResult(ts.id);
            return (
              <div
                key={ts.id}
                className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-black bg-zinc-100 px-3 py-1 rounded-full">
                      {ts.batchNumber}
                    </span>
                    <span className="text-xs font-bold text-zinc-800">
                      +{ts.xpReward} XP
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-gray-900">{ts.title}</h3>
                  <p className="text-xs text-gray-500">
                    {ts.questions.length} Combined DPP Questions • {ts.facultyName}
                  </p>
                  {result && (
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                      Completed: {result.score}/{result.total} ({Math.round((result.score / result.total) * 100)}%)
                    </div>
                  )}
                </div>

                <button
                  onClick={() => startTest(ts.id)}
                  className="w-full py-3 rounded-xl bg-zinc-900 hover:bg-black text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{result ? 'Re-Attempt Test' : 'Attempt Test Now'}</span>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 text-center space-y-5 shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-zinc-100 text-zinc-800 flex items-center justify-center text-4xl mx-auto">
            📝
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-xl font-black text-gray-900">
              Abhi Koi Test Series Enrolled Nahi Hai!
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              Pehle <strong>Test Series</strong> section mein jaakar kisi bhi Mega Test Series mein enroll karein, phir woh yahan attempt karne ke liye unlock ho jayegi.
            </p>
          </div>
          <button
            onClick={() => navigate('/test-series')}
            className="px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-black text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md cursor-pointer"
          >
            <span>Go to Test Series</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
