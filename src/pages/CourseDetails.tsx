import React, { useState } from 'react';
import { 
  ArrowLeft, 
  BookOpen, 
  Clock, 
  Sparkles, 
  ChevronDown, 
  ChevronRight, 
  Play, 
  Award, 
  CheckCircle2, 
  User, 
  Info,
  HelpCircle,
  FileText
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById } from '../data/courses';
import { useApp } from '../context/AppContext';
import { ProgressBar } from '../components/ProgressBar';

export const CourseDetails: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { getCourseProgress, isLectureCompleted, isBatchEnrolled, enrollBatch } = useApp();

  const course = getCourseById(courseId || '');
  const enrolled = course ? isBatchEnrolled(course.id) : false;

  // Keep track of which section accordion is open (default all open)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'section-0': true,
    'section-1': true,
    'section-2': true
  });

  if (!course) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="text-5xl">🗿</div>
        <h2 className="text-2xl font-black text-gray-800">Batch Nahi Mila!</h2>
        <p className="text-sm text-gray-500">Kripya available batches par wapas jayein.</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl font-bold text-sm hover:bg-black"
        >
          Back to Batches
        </button>
      </div>
    );
  }

  const { completed, total, percentage } = getCourseProgress(course.id);

  const toggleSection = (secId: string) => {
    setOpenSections(prev => ({ ...prev, [secId]: !prev[secId] }));
  };

  // Find first uncompleted lecture for "Continue Learning"
  let firstUncompletedChapterId = course.sections[0]?.chapters[0]?.id;
  for (const sec of course.sections) {
    for (const ch of sec.chapters) {
      if (ch.lectures.some(l => !isLectureCompleted(l.id))) {
        firstUncompletedChapterId = ch.id;
        break;
      }
    }
  }

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      
      {/* Top Back Navigation Bar matching PW Screenshot 2 & 3 */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-600 hover:text-black transition-colors py-1.5 px-3 rounded-xl hover:bg-zinc-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Classes / Batches</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-black bg-zinc-100 px-3 py-1 rounded-full border border-zinc-300">
            {course.batchNumber}
          </span>
          <span className="text-xs font-bold text-black bg-zinc-100 px-2.5 py-1 rounded-full">
            {course.languageBadge}
          </span>
        </div>
      </div>

      {/* Hero Course Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-zinc-700/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-900/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-zinc-800/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-zinc-300 text-black shadow-xs">
                {course.discountBadge}
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-zinc-300 backdrop-blur-xs">
                Price: {course.price}
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                {course.title}
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 font-semibold mt-1">
                {course.subtitle}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
              {course.detailedDescription}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-3 max-w-lg">
              <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
                <span className="text-[10px] text-gray-400 uppercase font-bold block">Chapters</span>
                <span className="text-lg font-black text-white">
                  {course.sections.reduce((acc, s) => acc + s.chapters.length, 0)}
                </span>
              </div>
              <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
                <span className="text-[10px] text-gray-400 uppercase font-bold block">Lectures</span>
                <span className="text-lg font-black text-white">{total}</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
                <span className="text-[10px] text-gray-400 uppercase font-bold block">Completed</span>
                <span className="text-lg font-black text-emerald-400">{percentage}%</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={() => navigate(`/batch/${course.id}/chapter/${firstUncompletedChapterId}`)}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-800 hover:from-zinc-700 hover:to-zinc-700 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-zinc-900/30 hover:scale-102 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{completed > 0 ? 'Continue Learning' : 'Start First Chapter'}</span>
              </button>

              {!enrolled ? (
                <button
                  onClick={() => enrollBatch(course.id, course.title)}
                  className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all cursor-pointer"
                >
                  Enroll in Study (₹∞)
                </button>
              ) : (
                <button
                  onClick={() => navigate('/study')}
                  className="px-5 py-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enrolled in Study</span>
                </button>
              )}

              <div className="text-xs text-zinc-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-white" />
                <span>Earn 100 XP per completed lecture</span>
              </div>
            </div>
          </div>

          {/* Faculty Card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 text-center space-y-3">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-zinc-900 to-zinc-800 text-4xl flex items-center justify-center mx-auto shadow-lg">
              {course.facultyAvatar}
            </div>

            <div>
              <span className="text-[10px] font-bold text-zinc-200 uppercase tracking-wider block">
                Primary Faculty
              </span>
              <h3 className="text-lg font-black text-white mt-0.5">
                {course.facultyName}
              </h3>
              <p className="text-xs text-zinc-300 font-semibold mt-0.5">
                {course.facultyTitle}
              </p>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed italic bg-black/20 p-3 rounded-xl border border-white/5">
              "{course.facultyBio}"
            </p>
          </div>

        </div>
      </div>

      {/* Progress Notification Bar inspired by PW Screenshot 2 */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white px-5 py-3 rounded-2xl flex items-center justify-between text-xs shadow-sm">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-zinc-400 flex-shrink-0" />
          <span className="font-medium text-gray-200">
            Completion percentage updates in real-time as you complete lectures and solve DPP quizzes!
          </span>
        </div>
        <div className="hidden sm:block font-bold text-zinc-300">
          {completed} of {total} Lectures Done ({percentage}%)
        </div>
      </div>

      {/* Sections and Chapters Hierarchy */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">
            Course Curriculum & Syllabus 📚
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Click on any section or chapter below to access lecture videos, DPP quizzes, notes, and study material.
          </p>
        </div>

        <div className="space-y-5">
          {course.sections.map((section, sIndex) => {
            const isOpen = openSections[`section-${sIndex}`] ?? true;
            return (
              <div 
                key={section.id}
                className="bg-white rounded-3xl border border-gray-200/90 overflow-hidden shadow-sm transition-all"
              >
                {/* Section Header Accordion */}
                <div
                  onClick={() => toggleSection(`section-${sIndex}`)}
                  className="p-5 sm:p-6 flex items-center justify-between cursor-pointer hover:bg-gray-50/80 transition-colors select-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-zinc-100 text-black flex items-center justify-center font-black text-sm shadow-inner">
                      0{sIndex + 1}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-gray-900">
                        {section.title}
                      </h3>
                      {section.subtitle && (
                        <p className="text-xs text-gray-500 mt-0.5 font-medium">
                          {section.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-400 hidden sm:inline-block">
                      {section.chapters.length} Chapters
                    </span>
                    <div className={`p-1.5 rounded-lg bg-gray-100 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Section Content: Grid of Chapter Cards matching PW Screenshot 2 & 3 */}
                {isOpen && (
                  <div className="p-5 sm:p-6 pt-0 border-t border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      {section.chapters.map((chapter) => {
                        const chapterCompleted = chapter.lectures.every(l => isLectureCompleted(l.id));
                        const completedCount = chapter.lectures.filter(l => isLectureCompleted(l.id)).length;
                        return (
                          <div
                            key={chapter.id}
                            onClick={() => navigate(`/batch/${course.id}/chapter/${chapter.id}`)}
                            className="p-4 sm:p-5 rounded-2xl border border-gray-200 hover:border-zinc-300 hover:shadow-md transition-all cursor-pointer bg-[#FDFDFE] hover:bg-zinc-100/30 flex items-center justify-between group"
                          >
                            <div className="flex items-start gap-3.5 min-w-0 pr-3">
                              <div className="w-10 h-10 rounded-xl bg-zinc-200/70 text-zinc-900 font-extrabold text-xs flex items-center justify-center flex-shrink-0 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                                {chapter.numberFormatted.replace('CH - ', '')}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-bold text-zinc-900 uppercase tracking-wider">
                                    {chapter.numberFormatted}
                                  </span>
                                  {chapterCompleted && (
                                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.2 rounded-full">
                                      <CheckCircle2 className="w-3 h-3" /> Done
                                    </span>
                                  )}
                                </div>
                                <h4 className="text-sm font-bold text-gray-900 group-hover:text-black transition-colors truncate mt-0.5">
                                  {chapter.title}
                                </h4>
                                <p className="text-xs text-gray-500 truncate mt-0.5">
                                  {chapter.subtitle}
                                </p>
                                <div className="flex items-center gap-3 text-[11px] font-semibold text-gray-400 mt-2">
                                  <span>Lectures: {completedCount}/{chapter.lectures.length}</span>
                                  <span>•</span>
                                  <span>DPP Available</span>
                                </div>
                              </div>
                            </div>

                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all flex-shrink-0" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
