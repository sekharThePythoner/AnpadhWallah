import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, Video, FileText, ChevronRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COURSES } from '../data/courses';
import { SearchResultItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const hits: SearchResultItem[] = [];

    COURSES.forEach((course) => {
      // Course match
      if (
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.batchNumber.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `course-${course.id}`,
          type: 'course',
          title: `${course.batchNumber}: ${course.title}`,
          subtitle: course.subtitle,
          path: `/batch/${course.id}`,
          badge: 'Batch'
        });
      }

      course.sections.forEach((section) => {
        // Section match
        if (section.title.toLowerCase().includes(q) || (section.subtitle && section.subtitle.toLowerCase().includes(q))) {
          hits.push({
            id: `sec-${section.id}`,
            type: 'section',
            title: section.title,
            subtitle: `${course.title} • ${section.subtitle || ''}`,
            path: `/batch/${course.id}`,
            badge: 'Section'
          });
        }

        section.chapters.forEach((chapter) => {
          // Chapter match
          if (
            chapter.title.toLowerCase().includes(q) ||
            chapter.subtitle.toLowerCase().includes(q) ||
            chapter.numberFormatted.toLowerCase().includes(q)
          ) {
            hits.push({
              id: `ch-${chapter.id}`,
              type: 'chapter',
              title: `${chapter.numberFormatted}: ${chapter.title}`,
              subtitle: `${course.title} • ${chapter.subtitle}`,
              path: `/batch/${course.id}/chapter/${chapter.id}`,
              badge: 'Chapter'
            });
          }

          // Lecture match
          chapter.lectures.forEach((lecture) => {
            if (
              lecture.title.toLowerCase().includes(q) ||
              (lecture.facultyRoast && lecture.facultyRoast.toLowerCase().includes(q))
            ) {
              hits.push({
                id: `lec-${lecture.id}`,
                type: 'lecture',
                title: lecture.title,
                subtitle: `${course.title} • ${chapter.title} (${lecture.duration})`,
                path: `/batch/${course.id}/chapter/${chapter.id}?tab=lectures`,
                badge: 'Lecture'
              });
            }
          });

          // Notes match
          if (
            chapter.notes.title.toLowerCase().includes(q) ||
            chapter.notes.keyPoints.some((kp) => kp.toLowerCase().includes(q))
          ) {
            hits.push({
              id: `notes-${chapter.notes.id}`,
              type: 'notes',
              title: chapter.notes.title,
              subtitle: `${course.title} • ${chapter.title}`,
              path: `/batch/${course.id}/chapter/${chapter.id}?tab=notes`,
              badge: 'Notes'
            });
          }
        });
      });
    });

    setResults(hits);
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[80vh] animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center gap-3 bg-gray-50/50">
          <Search className="w-5 h-5 text-zinc-900 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search batches, chapters, lectures, notes, or comedy quotes..."
            className="w-full bg-transparent text-sm sm:text-base font-medium text-gray-900 placeholder-gray-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-semibold bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto flex-1 p-3 sm:p-4 divide-y divide-gray-50">
          {query.trim() === '' ? (
            <div className="py-12 text-center text-gray-400">
              <Sparkles className="w-8 h-8 text-zinc-300 mx-auto mb-2 animate-bounce" />
              <p className="text-sm font-semibold text-gray-600">Type anything to explore Anpadh Wallah</p>
              <p className="text-xs text-gray-400 mt-1">Try "Sleep", "Percentage", "AI", "Procrastination", or "Tukka"</p>
            </div>
          ) : results.length > 0 ? (
            results.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelect(item.path)}
                className="py-3 px-3 rounded-2xl hover:bg-zinc-100/60 cursor-pointer transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 min-w-0 pr-3">
                  <div className="w-9 h-9 rounded-xl bg-zinc-200/70 text-black flex items-center justify-center flex-shrink-0 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                    {item.type === 'lecture' ? (
                      <Video className="w-4 h-4" />
                    ) : item.type === 'notes' ? (
                      <FileText className="w-4 h-4" />
                    ) : (
                      <BookOpen className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-gray-900 truncate group-hover:text-black">
                        {item.title}
                      </h4>
                      {item.badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-gray-100 text-gray-600 group-hover:bg-zinc-200 group-hover:text-black">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </div>
            ))
          ) : (
            <div className="py-12 text-center">
              <div className="text-4xl mb-3">🗿</div>
              <h3 className="text-base font-bold text-gray-800">
                Kuch nahi mila! Shayad ye bhi anpadh hai.
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Kripya spelling check karein ya thoda chai break lein!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
