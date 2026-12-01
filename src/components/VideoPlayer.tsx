import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Sparkles, 
  FileText, 
  ChevronLeft, 
  ChevronRight,
  Coffee,
  Info
} from 'lucide-react';
import { Lecture } from '../types';
import { useApp } from '../context/AppContext';

interface VideoPlayerProps {
  lecture: Lecture;
  courseTitle: string;
  chapterTitle: string;
  courseId: string;
  chapterId: string;
  onPrevLecture?: () => void;
  onNextLecture?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  onOpenNotes?: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  lecture,
  courseTitle,
  chapterTitle,
  courseId,
  chapterId,
  onPrevLecture,
  onNextLecture,
  hasPrev = false,
  hasNext = false,
  onOpenNotes
}) => {
  const { markLectureCompleted, isLectureCompleted, awardLectureXP } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [useEmbed, setUseEmbed] = useState(false);
  const [showRoast, setShowRoast] = useState(true);

  const completed = isLectureCompleted(lecture.id);

  useEffect(() => {
    setIsPlaying(false);
    setUseEmbed(false);
  }, [lecture.id]);

  const handleStartVideo = () => {
    setIsPlaying(true);
    setUseEmbed(true);
    // Award 100 XP upon opening / playing for the first time
    awardLectureXP(lecture.id, lecture.title);
  };

  const handleToggleComplete = () => {
    markLectureCompleted(
      courseId,
      chapterId,
      lecture.id,
      courseTitle,
      chapterTitle,
      lecture.title
    );
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200/90 shadow-md overflow-hidden flex flex-col">
      {/* Video Canvas Container (16:9 Aspect Ratio) */}
      <div className="relative aspect-video bg-black w-full overflow-hidden flex items-center justify-center group">
        
        {useEmbed ? (
          <iframe
            src={`${lecture.videoUrl}${lecture.videoUrl.includes('?') ? '&' : '?'}autoplay=1&rel=0`}
            title={lecture.title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : isPlaying ? (
          /* Custom Interactive Cinema Player with Faculty Commentary */
          <div className="relative w-full h-full bg-gradient-to-br from-slate-950 via-zinc-900 to-slate-900 text-white flex flex-col justify-between p-6">
            
            {/* Top Overlay Bar */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                <span className="text-xs font-black text-zinc-300 uppercase tracking-wider">
                  AW STREAMING • {lecture.duration}
                </span>
              </div>
              <button
                onClick={() => setUseEmbed(true)}
                className="text-[11px] font-bold px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-gray-200 transition-colors"
                title="Switch to YouTube embed player"
              >
                Switch to Web Player
              </button>
            </div>

            {/* Central Animated Lecture Visualizer */}
            <div className="text-center my-auto space-y-4 max-w-lg mx-auto z-10 animate-fade-in">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-zinc-900 to-zinc-800 flex items-center justify-center text-4xl mx-auto shadow-2xl animate-float-slow">
                {lecture.facultyAvatar}
              </div>

              <div>
                <span className="text-xs font-bold text-zinc-200 uppercase tracking-widest block">
                  {lecture.facultyName} (Live Monologue)
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                  "{lecture.title}"
                </h3>
              </div>

              {lecture.transcriptSnippet && (
                <div className="bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-xs text-zinc-300 leading-relaxed italic">
                  💬 {lecture.transcriptSnippet}
                </div>
              )}
            </div>

            {/* Bottom Controls Bar */}
            <div className="z-10 space-y-2">
              {/* Progress Slider (Simulation) */}
              <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden cursor-pointer">
                <div className="bg-gradient-to-r from-zinc-700 to-zinc-800 h-full w-2/3 animate-pulse" />
              </div>

              <div className="flex items-center justify-between text-xs text-gray-300 pt-1">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(false)}
                    className="p-1.5 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Pause className="w-4 h-4 fill-current" />
                  </button>
                  <button
                    onClick={handleToggleComplete}
                    className="text-xs font-bold text-white hover:text-zinc-200 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{completed ? 'Marked Completed' : 'Finish & Claim 100 XP'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-gray-400">08:14 / {lecture.duration}</span>
                  <button
                    onClick={() => setUseEmbed(!useEmbed)}
                    className="p-1.5 hover:text-white rounded-lg hover:bg-white/10"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* Thumbnail & Watch Trigger */
          <div className="relative w-full h-full">
            <img
              src={lecture.thumbnail}
              alt={lecture.title}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 flex flex-col justify-between p-6">
              
              {/* Top Banner */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-zinc-900/90 text-[10px] font-extrabold text-white uppercase tracking-wider backdrop-blur-xs">
                  Lecture #{lecture.lectureNumber} • {lecture.duration}
                </span>

                {completed && (
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-md">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed (+100 XP)
                  </span>
                )}
              </div>

              {/* Center Play Button */}
              <div className="my-auto text-center">
                <button
                  onClick={handleStartVideo}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-zinc-900 to-zinc-800 hover:from-zinc-700 hover:to-zinc-700 text-white flex items-center justify-center mx-auto shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer group-hover:ring-4 group-hover:ring-zinc-400/50"
                  title="Watch Lecture"
                >
                  <Play className="w-7 h-7 sm:w-9 sm:h-9 fill-current ml-1 text-white" />
                </button>
                <p className="text-xs text-white/90 font-bold mt-3 tracking-wide drop-shadow-md">
                  Click to Stream Lecture (+100 XP)
                </p>
              </div>

              {/* Bottom Faculty Meta */}
              <div className="flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{lecture.facultyAvatar}</span>
                  <span className="font-bold text-gray-200">{lecture.facultyName}</span>
                </div>
                <span className="font-mono text-gray-300">{lecture.duration}</span>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Video Details Bar & Actions */}
      <div className="p-5 sm:p-6 space-y-4">
        
        {/* Title & Completion Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 uppercase tracking-wider">
              <span>{courseTitle}</span>
              <span>•</span>
              <span>{chapterTitle}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
              {lecture.title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {onOpenNotes && (
              <button
                onClick={onOpenNotes}
                className="px-4 py-2.5 rounded-xl border border-gray-200 hover:border-zinc-300 hover:bg-zinc-100 text-gray-700 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-zinc-900" />
                <span>Notes & More</span>
              </button>
            )}

            <button
              onClick={handleToggleComplete}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm ${
                completed
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-zinc-900 hover:bg-black text-white shadow-zinc-900/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{completed ? 'Completed ✓' : 'Mark as Completed'}</span>
            </button>
          </div>
        </div>

        {/* Faculty Roast Callout Box */}
        {lecture.facultyRoast && showRoast && (
          <div className="bg-zinc-100/80 border border-zinc-300 rounded-2xl p-4 flex items-start justify-between gap-3 text-xs">
            <div className="flex items-start gap-2.5">
              <span className="text-xl flex-shrink-0">☕</span>
              <div>
                <span className="font-extrabold text-zinc-950 block">Faculty Punchline:</span>
                <p className="text-zinc-900 font-medium italic mt-0.5 leading-relaxed">
                  "{lecture.facultyRoast}"
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowRoast(false)}
              className="text-zinc-300 hover:text-zinc-800 font-bold p-1"
            >
              ✕
            </button>
          </div>
        )}

        {/* Previous & Next Navigation */}
        <div className="flex items-center justify-between pt-2 text-xs font-bold">
          <button
            onClick={onPrevLecture}
            disabled={!hasPrev}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-colors ${
              hasPrev ? 'text-gray-700 hover:bg-gray-100 cursor-pointer' : 'text-gray-300 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Lecture</span>
          </button>

          <button
            onClick={onNextLecture}
            disabled={!hasNext}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-colors ${
              hasNext ? 'text-black hover:bg-zinc-100 cursor-pointer' : 'text-gray-300 cursor-not-allowed'
            }`}
          >
            <span>Next Lecture</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
