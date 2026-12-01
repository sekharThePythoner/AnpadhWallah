import React from 'react';
import { BookOpen, Sparkles, ArrowRight, CheckCircle2, Play, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COURSES } from '../data/courses';
import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/CourseCard';

export const Study: React.FC = () => {
  const navigate = useNavigate();
  const { progress, getCourseProgress } = useApp();

  const enrolledIds = progress.enrolledBatches || [];
  const enrolledCourses = COURSES.filter(c => enrolledIds.includes(c.id));

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-black text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-zinc-700/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-700/20 border border-zinc-400/30 text-zinc-300 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-zinc-300" /> My Study Room
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Your Enrolled Batches 📚
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
            Yahan sirf wohi batches dikhenge jinmein aapne enroll kiya hai. Ek click mein padhai shuru karo!
          </p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-2 transition-colors self-start sm:self-center cursor-pointer"
        >
          <Layers className="w-4 h-4 text-zinc-400" />
          <span>Explore All Batches</span>
        </button>
      </div>

      {/* Enrolled Batches List */}
      {enrolledCourses.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-gray-900">
              Active Enrollments ({enrolledCourses.length})
            </h2>
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Synced Locally
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 text-center space-y-5 shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-zinc-100 text-zinc-900 flex items-center justify-center text-4xl mx-auto">
            🎒
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-xl font-black text-gray-900">
              Abhi Tak Kisi Batch Mein Enroll Nahi Kiya!
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              Batches section mein jaakar kisi bhi batch par <strong>"Enroll"</strong> dabao (Fee: ₹∞, bilkul free!) aur woh turant yahan aa jayega.
            </p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-black text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md shadow-zinc-900/20 cursor-pointer"
          >
            <span>Browse Available Batches</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
