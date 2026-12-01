import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Play, 
  CheckCircle2, 
  Clock, 
  FileText, 
  HelpCircle, 
  Download, 
  Video, 
  Info, 
  ChevronRight, 
  ChevronDown, 
  Sparkles,
  BookOpen,
  Coffee,
  Check
} from 'lucide-react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { getCourseById, getChapterById } from '../data/courses';
import { useApp } from '../context/AppContext';
import { VideoPlayer } from '../components/VideoPlayer';
import { DPPQuiz } from '../components/DPPQuiz';
import { NotesViewer } from '../components/NotesViewer';

type ContentTab = 'all' | 'lectures' | 'dpps' | 'notes' | 'dpp-pdfs' | 'dpp-videos';

export const ChapterDetails: React.FC = () => {
  const { courseId, chapterId } = useParams<{ courseId: string; chapterId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isLectureCompleted, showComingSoon } = useApp();

  const [activeTab, setActiveTab] = useState<ContentTab>(() => {
    const tabParam = searchParams.get('tab') as ContentTab;
    return ['all', 'lectures', 'dpps', 'notes', 'dpp-pdfs', 'dpp-videos'].includes(tabParam)
      ? tabParam
      : 'all';
  });

  const [showXpBanner, setShowXpBanner] = useState(true);
  const [isMobileChapterMenuOpen, setIsMobileChapterMenuOpen] = useState(false);
  const [activeLectureIndex, setActiveLectureIndex] = useState(0);

  // Sync tab with URL
  useEffect(() => {
    const tabParam = searchParams.get('tab') as ContentTab;
    if (tabParam && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const course = getCourseById(courseId || '');
  const chapterData = getChapterById(courseId || '', chapterId || '');

  if (!course || !chapterData) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="text-5xl">🗿</div>
        <h2 className="text-2xl font-black text-gray-800">Chapter Nahi Mila!</h2>
        <p className="text-sm text-gray-500">Kripya course page par wapas jayein.</p>
        <button
          onClick={() => navigate(courseId ? `/batch/${courseId}` : '/')}
          className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl font-bold text-sm"
        >
          Back
        </button>
      </div>
    );
  }

  const { chapter } = chapterData;

  // Gather all chapters in this course in sequential order for left sidebar
  const allChaptersInCourse: Array<{
    id: string;
    numberFormatted: string;
    title: string;
    lectureCount: number;
    completed: boolean;
  }> = [];

  course.sections.forEach((sec) => {
    sec.chapters.forEach((ch) => {
      const isCompleted = ch.lectures.every((l) => isLectureCompleted(l.id));
      allChaptersInCourse.push({
        id: ch.id,
        numberFormatted: ch.numberFormatted,
        title: ch.title,
        lectureCount: ch.lectures.length,
        completed: isCompleted
      });
    });
  });

  const handleTabChange = (tab: ContentTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const handleSelectChapter = (chId: string) => {
    navigate(`/batch/${course.id}/chapter/${chId}?tab=${activeTab}`);
    setIsMobileChapterMenuOpen(false);
  };

  const currentLecture = chapter.lectures[activeLectureIndex] || chapter.lectures[0];

  const handlePrevLecture = () => {
    if (activeLectureIndex > 0) setActiveLectureIndex(prev => prev - 1);
  };

  const handleNextLecture = () => {
    if (activeLectureIndex < chapter.lectures.length - 1) setActiveLectureIndex(prev => prev + 1);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      
      {/* Top Header Bar with Back Navigation matching PW Screenshot 4 */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <button
          onClick={() => navigate(`/batch/${course.id}`)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-600 hover:text-black transition-colors py-1 px-2.5 rounded-xl hover:bg-zinc-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{course.title} / All Chapters</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-black bg-zinc-100 px-3 py-1 rounded-full border border-zinc-300">
            {chapter.numberFormatted}
          </span>
        </div>
      </div>

      {/* Mobile Chapter Selector (Collapsible for Small Screens) */}
      <div className="lg:hidden bg-white p-3.5 rounded-2xl border border-gray-200 shadow-xs">
        <div 
          onClick={() => setIsMobileChapterMenuOpen(!isMobileChapterMenuOpen)}
          className="flex items-center justify-between cursor-pointer"
        >
          <div className="min-w-0 pr-2">
            <span className="text-[10px] font-bold text-zinc-900 uppercase tracking-wider block">
              Current Chapter ({chapter.numberFormatted})
            </span>
            <h3 className="text-sm font-black text-gray-900 truncate">
              {chapter.title}
            </h3>
          </div>
          <div className="p-1 rounded-lg bg-gray-100 text-gray-600">
            <ChevronDown className={`w-4 h-4 transition-transform ${isMobileChapterMenuOpen ? 'rotate-180' : ''}`} />
          </div>
        </div>

        {isMobileChapterMenuOpen && (
          <div className="mt-3 pt-3 border-t border-gray-100 max-h-60 overflow-y-auto space-y-1">
            {allChaptersInCourse.map((ch) => (
              <div
                key={ch.id}
                onClick={() => handleSelectChapter(ch.id)}
                className={`p-2.5 rounded-xl text-xs flex items-center justify-between cursor-pointer ${
                  ch.id === chapter.id
                    ? 'bg-zinc-100 text-black font-bold border border-zinc-300'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <span className="truncate">{ch.numberFormatted}: {ch.title}</span>
                {ch.completed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Two-Column Layout (Matching PW Screenshot 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: ALL CHAPTERS List (Desktop) */}
        <div className="hidden lg:block lg:col-span-4 bg-white rounded-3xl border border-gray-200/90 shadow-sm p-4 sticky top-20 max-h-[calc(100vh-6rem)] flex flex-col">
          <div className="px-3 py-2 border-b border-gray-100 mb-3 flex items-center justify-between">
            <span className="text-xs font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-zinc-900" /> All Chapters
            </span>
            <span className="text-[11px] font-bold text-gray-400">
              {allChaptersInCourse.length} Total
            </span>
          </div>

          {/* Scrollable Chapter Items List */}
          <div className="overflow-y-auto flex-1 space-y-1.5 pr-1">
            {allChaptersInCourse.map((ch) => {
              const isSelected = ch.id === chapter.id;
              return (
                <div
                  key={ch.id}
                  onClick={() => handleSelectChapter(ch.id)}
                  className={`p-3 rounded-2xl transition-all cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? 'bg-zinc-100/80 border-2 border-zinc-700 text-zinc-950 shadow-xs'
                      : 'border border-gray-100 hover:border-zinc-300 hover:bg-gray-50/80 text-gray-700'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider block ${
                      isSelected ? 'text-black' : 'text-gray-400'
                    }`}>
                      {ch.numberFormatted}
                    </span>
                    <h4 className={`text-xs font-bold truncate mt-0.5 ${
                      isSelected ? 'text-black font-black' : 'text-gray-800 group-hover:text-black'
                    }`}>
                      {ch.title}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-semibold block mt-1">
                      Lectures: {ch.lectureCount}
                    </span>
                  </div>

                  <div className="flex-shrink-0">
                    {ch.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <ChevronRight className={`w-4 h-4 transition-transform ${
                        isSelected ? 'text-zinc-900 translate-x-0.5' : 'text-gray-300 group-hover:text-gray-500'
                      }`} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Six Content Tabs & Dynamic Content */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Six Tabs Navigation Bar matching Screenshot 4 */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-1.5 shadow-xs overflow-x-auto">
            <div className="flex items-center gap-1 min-w-max">
              {[
                { id: 'all' as ContentTab, label: 'All', icon: Sparkles },
                { id: 'lectures' as ContentTab, label: 'Lectures', icon: Video },
                { id: 'dpps' as ContentTab, label: 'DPPs', icon: HelpCircle },
                { id: 'notes' as ContentTab, label: 'Notes', icon: FileText },
                { id: 'dpp-pdfs' as ContentTab, label: 'DPP PDFs', icon: Download },
                { id: 'dpp-videos' as ContentTab, label: 'DPP Videos', icon: Play }
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                      isActive
                        ? 'bg-zinc-900 text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* XP Informational Banner inspired by Screenshot 4 */}
          {showXpBanner && (
            <div className="bg-zinc-100 border border-zinc-300/70 text-zinc-950 px-4 py-3 rounded-2xl flex items-center justify-between text-xs animate-fade-in shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-zinc-900 text-white flex items-center justify-center flex-shrink-0 text-xs">
                  💎
                </div>
                <span className="font-medium text-black">
                  You can earn up to <strong>100 XP</strong> for completing lecture videos across all devices!
                </span>
              </div>
              <button
                onClick={() => setShowXpBanner(false)}
                className="text-zinc-400 hover:text-black font-bold p-1"
                title="Dismiss"
              >
                ✕
              </button>
            </div>
          )}

          {/* TAB 1: ALL */}
          {activeTab === 'all' && (
            <div className="space-y-6 animate-fade-in">
              {/* Primary Video Player */}
              <VideoPlayer
                lecture={currentLecture}
                courseTitle={course.title}
                chapterTitle={chapter.title}
                courseId={course.id}
                chapterId={chapter.id}
                hasPrev={activeLectureIndex > 0}
                hasNext={activeLectureIndex < chapter.lectures.length - 1}
                onPrevLecture={handlePrevLecture}
                onNextLecture={handleNextLecture}
                onOpenNotes={() => handleTabChange('notes')}
              />

              {/* Quick Jump Grid into DPP and Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* DPP Shortcut Card */}
                <div 
                  onClick={() => handleTabChange('dpps')}
                  className="bg-white p-5 rounded-3xl border border-gray-200 hover:border-zinc-300 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-10 h-10 rounded-2xl bg-zinc-200 text-zinc-900 flex items-center justify-center font-black">
                      ✍️
                    </span>
                    <span className="text-[10px] font-bold text-zinc-900 bg-zinc-100 px-2 py-0.5 rounded-full">
                      Interactive Quiz
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-gray-900 group-hover:text-black transition-colors">
                    Daily Practice Problems (DPP)
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Test your concept comprehension with {chapter.dpp.questions.length} questions, explanations, and faculty roasts.
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-bold text-zinc-900 group-hover:translate-x-1 transition-transform">
                    <span>Solve Practice Questions</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Notes Shortcut Card */}
                <div 
                  onClick={() => handleTabChange('notes')}
                  className="bg-white p-5 rounded-3xl border border-gray-200 hover:border-zinc-300 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-10 h-10 rounded-2xl bg-zinc-200 text-zinc-900 flex items-center justify-center font-black">
                      📄
                    </span>
                    <span className="text-[10px] font-bold text-zinc-900 bg-zinc-100 px-2 py-0.5 rounded-full">
                      Study Material
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-gray-900 group-hover:text-black transition-colors">
                    Official Chapter Notes
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Read concise bullet summaries, term definitions, myths vs reality, and download Markdown notes.
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-bold text-zinc-900 group-hover:translate-x-1 transition-transform">
                    <span>Read Complete Notes</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LECTURES */}
          {activeTab === 'lectures' && (
            <div className="space-y-6 animate-fade-in">
              <VideoPlayer
                lecture={currentLecture}
                courseTitle={course.title}
                chapterTitle={chapter.title}
                courseId={course.id}
                chapterId={chapter.id}
                hasPrev={activeLectureIndex > 0}
                hasNext={activeLectureIndex < chapter.lectures.length - 1}
                onPrevLecture={handlePrevLecture}
                onNextLecture={handleNextLecture}
                onOpenNotes={() => handleTabChange('notes')}
              />

              {/* Lecture List (inspired by PW Screenshot 4) */}
              <div className="space-y-3">
                <h3 className="text-base font-extrabold text-gray-900">
                  Lectures in this Chapter ({chapter.lectures.length})
                </h3>

                <div className="space-y-3">
                  {chapter.lectures.map((lec, idx) => {
                    const isCompleted = isLectureCompleted(lec.id);
                    const isCurrent = idx === activeLectureIndex;
                    return (
                      <div
                        key={lec.id}
                        className={`bg-white p-4 sm:p-5 rounded-3xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                          isCurrent
                            ? 'border-zinc-700 ring-2 ring-zinc-200 shadow-sm'
                            : 'border-gray-200 hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          {/* Faculty Avatar Thumbnail */}
                          <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-black to-zinc-900 flex items-center justify-center text-2xl flex-shrink-0 shadow-md">
                            {lec.facultyAvatar}
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-[10px]">
                              <Play className="w-2.5 h-2.5 fill-current" />
                            </div>
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold">
                              <span>Lecture</span>
                              <span>•</span>
                              <span>{lec.dateAdded || 'Official'}</span>
                              <span>•</span>
                              <span className="font-mono text-black">{lec.duration}</span>
                            </div>
                            <h4 className="text-sm sm:text-base font-bold text-gray-900 truncate mt-0.5">
                              {lec.title}
                            </h4>
                            <p className="text-xs text-gray-500 truncate mt-0.5 font-medium">
                              Faculty: {lec.facultyName}
                            </p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2.5 flex-shrink-0">
                          <button
                            onClick={() => setActiveLectureIndex(idx)}
                            className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>{isCurrent ? 'Playing' : 'Watch'}</span>
                          </button>

                          <button
                            onClick={() => handleTabChange('notes')}
                            className="px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Notes & More</span>
                          </button>

                          {isCompleted && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 ml-1" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DPPS */}
          {activeTab === 'dpps' && (
            <DPPQuiz dpp={chapter.dpp} chapterTitle={chapter.title} />
          )}

          {/* TAB 4: NOTES */}
          {activeTab === 'notes' && (
            <NotesViewer notes={chapter.notes} chapterNumber={chapter.numberFormatted} />
          )}

          {/* TAB 5: DPP PDFS */}
          {activeTab === 'dpp-pdfs' && (
            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 animate-fade-in">
              <div className="flex items-center gap-3.5 border-b border-gray-100 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 text-zinc-900 flex items-center justify-center font-black">
                  <Download className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                    Printable Worksheets
                  </span>
                  <h3 className="text-xl font-black text-gray-900 mt-0.5">
                    DPP Practice Question PDFs
                  </h3>
                </div>
              </div>

              {chapter.dpp.pdfUrl ? (
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-gray-900">
                        {chapter.numberFormatted} — Official DPP Sheet (Questions & Answer Key)
                      </h4>
                      <p className="text-xs text-gray-500">
                        High resolution offline PDF sheet with questions, space for rough calculations, and comic answer key.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <a
                        href={chapter.dpp.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-100 text-gray-700 font-bold text-xs flex items-center gap-1.5"
                      >
                        <span>Open PDF</span>
                      </a>
                      <a
                        href={chapter.dpp.pdfUrl}
                        download={chapter.dpp.pdfUrl.split('/').pop() || 'DPP.pdf'}
                        className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-black text-white font-bold text-xs flex items-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download DPP PDF</span>
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 h-[550px]">
                    <iframe
                      src={chapter.dpp.pdfUrl}
                      title={`${chapter.numberFormatted} DPP PDF`}
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-2xl border border-dashed border-gray-300 bg-gray-50 text-center space-y-2">
                  <div className="text-4xl">📄</div>
                  <h4 className="text-base font-black text-gray-900">
                    DPP PDF abhi faculty ke dimaag mein hai. Coming Soon!
                  </h4>
                  <p className="text-xs text-gray-500">
                    Tab tak aap DPPs tab mein interactive quiz solve kar sakte hain!
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: DPP VIDEOS */}
          {activeTab === 'dpp-videos' && (
            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 animate-fade-in">
              <div className="flex items-center gap-3.5 border-b border-gray-100 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 text-zinc-900 flex items-center justify-center font-black">
                  <Play className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                    Video Solutions
                  </span>
                  <h3 className="text-xl font-black text-gray-900 mt-0.5">
                    DPP Video Solutions & Faculty Breakdown
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-lg relative flex items-center justify-center text-white">
                  <iframe
                    src={chapter.dpp.solutionVideoUrl}
                    title="DPP Video Solutions"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>

                <div className="p-4 rounded-2xl bg-zinc-100/70 border border-zinc-200 text-xs text-zinc-950 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Coffee className="w-4 h-4 text-black" />
                    <span>Faculty Post-Mortem:</span>
                  </div>
                  <p className="leading-relaxed">
                    Watch our certified bakaiti faculty break down every option, explaining why option C was not the universal law of nature this time!
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
