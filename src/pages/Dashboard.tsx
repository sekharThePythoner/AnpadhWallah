import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  ArrowRight, 
  Play, 
  Award, 
  Clock, 
  RefreshCw, 
  CheckCircle2, 
  BookOpen, 
  Zap, 
  Coffee,
  HelpCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COURSES } from '../data/courses';
import { DAILY_QUOTES, getRandomQuote } from '../data/quotes';
import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/CourseCard';
import { ProgressBar } from '../components/ProgressBar';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { profile, totalXP, getOverallProgress, progress, showComingSoon } = useApp();
  const [quote, setQuote] = useState(() => getRandomQuote());
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const overall = getOverallProgress();
  const recentlyWatched = progress.recentlyWatched || [];

  const handleRefreshQuote = () => {
    let next = getRandomQuote();
    while (next.quote === quote.quote && DAILY_QUOTES.length > 1) {
      next = getRandomQuote();
    }
    setQuote(next);
  };

  const filteredCourses = COURSES.filter((c) => {
    if (filterCategory === 'all') return true;
    return c.id.includes(filterCategory);
  });

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      
      {/* Promotional Comedy Banner (inspired by PW Black Friday Screenshot) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-black text-white p-6 sm:p-8 border border-zinc-700/30 shadow-xl">
        {/* Decorative background glows */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-zinc-700/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-zinc-800/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800/20 border border-zinc-400/30 text-zinc-300 text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-zinc-400" />
              Black Friday Parody Sale Is Live
            </div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
              Welcome to the institute jahan <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-200">gyaan se zyada confidence</span> milta hai!
            </h1>
            
            <p className="text-sm text-gray-300 leading-relaxed">
              Sabhi batches officially live hain at <strong className="text-white font-extrabold">₹∞ (Infinity Rupees)</strong>. 
              No login, no payments, no false promises. Sirf relatable comedy and honest study techniques.
            </p>
          </div>

          {/* Comedy Quick Pills matching PW banner */}
          <div className="flex flex-wrap lg:flex-col gap-2.5 w-full lg:w-auto">
            <div 
              onClick={() => showComingSoon('Lakshya AW 2027 Pro Pass')}
              className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 cursor-pointer transition-all flex items-center justify-between gap-3 text-xs"
            >
              <div>
                <span className="font-extrabold text-white block">Lakshya AW 2027</span>
                <span className="text-[10px] text-emerald-400 font-bold">Now @ ₹∞</span>
              </div>
              <Sparkles className="w-4 h-4 text-white" />
            </div>

            <div 
              onClick={() => showComingSoon('Nindshastra Pro Nap Kit')}
              className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 cursor-pointer transition-all flex items-center justify-between gap-3 text-xs"
            >
              <div>
                <span className="font-extrabold text-white block">Sleep Pass 2027</span>
                <span className="text-[10px] text-zinc-300 font-bold">Includes Pillow</span>
              </div>
              <Coffee className="w-4 h-4 text-zinc-300" />
            </div>
          </div>
        </div>
      </div>

      {/* Quote of the Day & Quick Progress Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Funny Quote of the Day Card */}
        <div className="md:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-gray-200/80 shadow-sm flex flex-col justify-between relative overflow-hidden group">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-zinc-100 text-black tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-zinc-900" /> Funny Quote of the Day
              </span>
              <button
                onClick={handleRefreshQuote}
                className="p-1.5 text-gray-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-xl transition-colors cursor-pointer"
                title="Next Meme Quote"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-base sm:text-lg font-bold text-gray-900 leading-snug italic">
              "{quote.quote}"
            </p>
          </div>

          <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs mt-3">
            <div className="font-bold text-black">— {quote.author}</div>
            <span className="text-gray-400 font-medium">{quote.context}</span>
          </div>
        </div>

        {/* Overall Progress & XP Summary Card */}
        <div className="bg-gradient-to-br from-black to-zinc-900 text-white rounded-3xl p-5 sm:p-6 shadow-md flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Overall Progress
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold text-white">
                Level: {profile?.level ? profile.level.split('-')[0] : 'Scholar'}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black tracking-tight">{totalXP}</span>
              <span className="text-sm font-extrabold text-zinc-300">Total XP 💎</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-zinc-300 font-medium">
                <span>{overall.completed} of {overall.total} Lectures</span>
                <span className="font-bold text-white">{overall.percentage}%</span>
              </div>
              <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-white h-full rounded-full transition-all duration-500"
                  style={{ width: `${overall.percentage}%` }}
                />
              </div>
            </div>
          </div>

          <div className="text-[11px] text-zinc-300 pt-2 font-medium">
            Earn +100 XP for every newly completed lecture video!
          </div>
        </div>

      </div>

      {/* Continue Learning / Recently Watched (if available) */}
      {recentlyWatched.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
              <Clock className="w-5 h-5 text-zinc-900" /> Continue Learning
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              Pick up right where you left off
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentlyWatched.slice(0, 3).map((item) => (
              <div
                key={item.lectureId}
                onClick={() => navigate(`/batch/${item.courseId}/chapter/${item.chapterId}`)}
                className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-zinc-300 hover:shadow-md cursor-pointer transition-all flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-200 text-black flex items-center justify-center flex-shrink-0 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold text-zinc-900 uppercase tracking-wider block truncate">
                    {item.courseTitle}
                  </span>
                  <h4 className="text-xs font-bold text-gray-900 truncate group-hover:text-black">
                    {item.lectureTitle}
                  </h4>
                  <p className="text-[11px] text-gray-500 truncate mt-0.5">
                    {item.chapterTitle}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Batches Section */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
              Available Batches 🎓
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Four revolutionary parody courses tailored to turn self-doubt into unlimited confidence.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'All Batches' },
              { id: 'nindshastra', label: 'Nindshastra' },
              { id: 'mathematics', label: 'Mathematics' },
              { id: 'intelligence', label: 'Intelligence' },
              { id: 'procrastination', label: 'Procrastination' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  filterCategory === tab.id
                    ? 'bg-zinc-900 text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid: 3-column desktop, responsive mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>

    </div>
  );
};
