import React, { useState } from 'react';
import { 
  Library as LibraryIcon, 
  FileText, 
  Download, 
  ExternalLink, 
  Search, 
  Eye, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COURSES } from '../data/courses';

export const Library: React.FC = () => {
  const navigate = useNavigate();
  const [selectedBatch, setSelectedBatch] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [previewNote, setPreviewNote] = useState<{ title: string; pdfUrl: string; chapterNum: string } | null>(null);

  // Flatten all 24 chapters' notes
  const allNotes = COURSES.flatMap((course) =>
    course.sections.flatMap((section) =>
      section.chapters.map((chapter) => ({
        courseId: course.id,
        courseTitle: course.title,
        batchNumber: course.batchNumber,
        chapterId: chapter.id,
        chapterNumber: chapter.numberFormatted,
        chapterTitle: chapter.title,
        notes: chapter.notes
      }))
    )
  );

  const filteredNotes = allNotes.filter((item) => {
    const matchesBatch = selectedBatch === 'all' || item.courseId === selectedBatch;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      item.chapterTitle.toLowerCase().includes(q) ||
      item.notes.title.toLowerCase().includes(q) ||
      item.courseTitle.toLowerCase().includes(q);
    return matchesBatch && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-black text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-zinc-700/20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-700/20 border border-zinc-400/30 text-zinc-300 text-xs font-bold uppercase tracking-wider mb-3">
          <LibraryIcon className="w-3.5 h-3.5 text-zinc-300" /> AW Central Library
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          All Chapter Notes & Study Material 📖
        </h1>
        <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-2xl">
          Sabhi 24 chapters ke official notes ek jagah. Preview karein, PDF download karein, ya sidha chapter kholein.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedBatch('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
              selectedBatch === 'all'
                ? 'bg-zinc-900 text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            All Batches ({allNotes.length})
          </button>
          {COURSES.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedBatch(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                selectedBatch === c.id
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter notes by topic..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-gray-200 text-xs font-medium text-gray-800 focus:outline-none focus:border-zinc-400"
          />
        </div>
      </div>

      {/* Notes Grid */}
      {filteredNotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNotes.map((item) => {
            const hasPdf = Boolean(item.notes.pdfUrl && item.notes.pdfUrl.trim() !== '');
            return (
              <div
                key={item.chapterId}
                className="bg-white rounded-3xl border border-gray-200/90 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-zinc-100 text-black border border-zinc-200">
                      {item.courseTitle}
                    </span>
                    <span className="text-[11px] font-bold text-gray-400">
                      {item.chapterNumber}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-gray-900 leading-snug">
                    {item.chapterTitle}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-2">
                    {item.notes.keyPoints[0]}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 space-y-2">
                  {hasPdf ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setPreviewNote({
                            title: item.notes.title,
                            pdfUrl: item.notes.pdfUrl,
                            chapterNum: item.chapterNumber
                          })
                        }
                        className="flex-1 py-2 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-zinc-900" />
                        <span>Preview</span>
                      </button>

                      <a
                        href={item.notes.pdfUrl}
                        download={item.notes.pdfUrl.split('/').pop() || 'Notes.pdf'}
                        className="flex-1 py-2 px-3 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-zinc-100 border border-zinc-300 text-[11px] font-semibold text-zinc-900 text-center">
                      Notes abhi faculty ke dimaag mein hain. Coming Soon!
                    </div>
                  )}

                  <button
                    onClick={() => navigate(`/batch/${item.courseId}/chapter/${item.chapterId}?tab=notes`)}
                    className="w-full py-2 text-xs font-bold text-black hover:bg-zinc-100 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Open Full Chapter Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-16 text-center bg-white rounded-3xl border border-gray-200">
          <div className="text-4xl mb-2">🗿</div>
          <h3 className="text-base font-bold text-gray-800">Kuch nahi mila! Shayad ye bhi anpadh hai.</h3>
        </div>
      )}

      {/* PDF Preview Modal */}
      {previewNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-scale-in">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-zinc-900 uppercase tracking-wider block">
                  {previewNote.chapterNum} Official Notes PDF
                </span>
                <h3 className="text-base sm:text-lg font-black text-gray-900 truncate">
                  {previewNote.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={previewNote.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <a
                  href={previewNote.pdfUrl}
                  download={previewNote.pdfUrl.split('/').pop() || 'Notes.pdf'}
                  className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  onClick={() => setPreviewNote(null)}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
            <iframe
              src={previewNote.pdfUrl}
              title={previewNote.title}
              className="w-full flex-1 border-0 bg-gray-100"
            />
          </div>
        </div>
      )}
    </div>
  );
};
