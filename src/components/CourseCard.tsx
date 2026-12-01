import React from 'react';
import { BookOpen, Sparkles, ChevronRight, CheckCircle2, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Course } from '../types';
import { useApp } from '../context/AppContext';
import { ProgressBar } from './ProgressBar';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const navigate = useNavigate();
  const { getCourseProgress, isBatchEnrolled, enrollBatch } = useApp();
  const { completed, total, percentage } = getCourseProgress(course.id);
  const enrolled = isBatchEnrolled(course.id);

  return (
    <div className="bg-white rounded-3xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
      {/* Thumbnail Banner with Badges */}
      <div className="relative h-44 sm:h-48 overflow-hidden bg-gradient-to-br from-zinc-950 to-black">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[10px] font-bold text-zinc-200 border border-zinc-300/20 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-zinc-200" /> Multiple Plans: Infinity, Pro
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-zinc-900/90 backdrop-blur-md text-[10px] font-extrabold text-white shadow-xs">
            {course.batchNumber}
          </span>
        </div>

        {/* Bottom Title on Thumbnail */}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/20 backdrop-blur-xs text-white">
              CLASS 12 AW
            </span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-zinc-800 text-white">
              {course.languageBadge}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-black tracking-tight leading-tight drop-shadow-sm text-white">
            {course.title}
          </h3>
          <p className="text-xs text-gray-200 font-medium truncate drop-shadow-xs">
            {course.subtitle}
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Course Info */}
        <div className="space-y-2.5">
          <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
            {course.shortDescription}
          </p>

          {/* Meta Details */}
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 pt-1">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-zinc-900" />
              <span>{course.sections.reduce((acc, s) => acc + s.chapters.length, 0)} Chapters</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-zinc-800" />
              <span>{total} Lectures</span>
            </div>
          </div>

          {/* Progress (if started) */}
          {completed > 0 && (
            <div className="pt-2">
              <ProgressBar completed={completed} total={total} percentage={percentage} size="sm" />
            </div>
          )}
        </div>

        {/* Price & Action Row */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                {course.price}
              </span>
              <span className="text-xs text-gray-400 line-through font-semibold">
                {course.originalPrice}
              </span>
            </div>
            <span className="text-[10px] font-extrabold text-emerald-600 block">
              {course.discountBadge}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!enrolled ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  enrollBatch(course.id, course.title);
                }}
                className="px-3 py-2.5 rounded-xl border border-zinc-300 bg-zinc-100 hover:bg-zinc-200 text-black text-xs font-bold transition-all cursor-pointer"
              >
                Enroll
              </button>
            ) : (
              <span className="px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled
              </span>
            )}

            <button
              onClick={() => navigate(`/batch/${course.id}`)}
              className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-black active:bg-zinc-900 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md shadow-zinc-900/20 hover:shadow-lg transition-all cursor-pointer group-hover:scale-102"
            >
              <span>{completed > 0 ? 'Continue' : 'Explore'}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
