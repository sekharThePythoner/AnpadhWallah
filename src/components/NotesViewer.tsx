import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  BookOpen, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle,
  HelpCircle,
  Printer,
  Copy,
  Check
} from 'lucide-react';
import { ChapterNotes } from '../types';
import { useApp } from '../context/AppContext';

interface NotesViewerProps {
  notes: ChapterNotes;
  chapterNumber: string;
}

export const NotesViewer: React.FC<NotesViewerProps> = ({ notes, chapterNumber }) => {
  const { showComingSoon } = useApp();
  const [copied, setCopied] = useState(false);
  const [showFullPdfPreview, setShowFullPdfPreview] = useState(false);

  const handleCopyNotes = () => {
    const text = `${notes.title}\n\nKey Points:\n${notes.keyPoints.map(k => `• ${k}`).join('\n')}\n\nRecap:\n${notes.recap}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hasPdf = Boolean(notes.pdfUrl && notes.pdfUrl.trim() !== '');

  const handleDownload = () => {
    if (hasPdf) {
      const a = document.createElement('a');
      a.href = notes.pdfUrl;
      a.download = notes.pdfUrl.split('/').pop() || `${chapterNumber}-AW-Notes.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }

    // Fallback: Generate text/markdown downloadable blob for offline reading
    const content = `# ${notes.title}\nANPADH WALLAH OFFICIAL NOTES — ${chapterNumber}\n\n## Key Summary Points\n${notes.keyPoints.map(kp => `- ${kp}`).join('\n')}\n\n## Important Definitions\n${notes.terms.map(t => `- **${t.term}**: ${t.definition}`).join('\n')}\n\n## Worked Scenario\n**Problem:** ${notes.workedExample.problem}\n**Solution:** ${notes.workedExample.solution}\n\n## Common Myths vs Reality\n${notes.mythsVsReality.map(m => `- **Myth:** ${m.myth}\n  - **Reality:** ${m.reality}`).join('\n')}\n\n## One-Minute Recap\n${notes.recap}\n\n---\nANPADH WALLAH — Padhega India, Tabhi Toh Hasega India!`;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${chapterNumber}-AW-Notes.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200/90 shadow-sm p-6 sm:p-8 space-y-6 animate-fade-in">
      
      {/* Top Notes Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-zinc-100 text-black flex items-center justify-center font-black text-xl shadow-inner">
            <FileText className="w-6 h-6 text-zinc-900" />
          </div>
          <div>
            <span className="text-xs font-extrabold text-zinc-900 uppercase tracking-wider">
              {chapterNumber} Study Material
            </span>
            <h3 className="text-xl font-black text-gray-900 mt-0.5">
              {notes.title}
            </h3>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleCopyNotes}
            className="px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Copy notes summary"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-zinc-900/20 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Notes</span>
          </button>
        </div>
      </div>

      {/* Structured Notes Content Container */}
      <div className="space-y-6">
        
        {/* Key Points */}
        <div className="space-y-3">
          <h4 className="text-sm font-black text-gray-900 uppercase tracking-wide flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-zinc-900" />
            Core Concepts & Key Points
          </h4>
          <ul className="space-y-2">
            {notes.keyPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-zinc-900 flex-shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Important Terms with Short Definitions */}
        {notes.terms.length > 0 && (
          <div className="space-y-3 pt-2">
            <h4 className="text-sm font-black text-gray-900 uppercase tracking-wide flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-zinc-800" />
              Important Terms & Vocabulary
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {notes.terms.map((t, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 space-y-1">
                  <span className="text-xs font-bold text-zinc-950 block">{t.term}</span>
                  <p className="text-xs text-gray-600 leading-relaxed">{t.definition}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Worked Example */}
        {notes.workedExample && (
          <div className="space-y-2 pt-2">
            <h4 className="text-sm font-black text-gray-900 uppercase tracking-wide">
              Relatable Scenario & Solution
            </h4>
            <div className="p-4 rounded-2xl bg-zinc-100/70 border border-zinc-200 text-xs sm:text-sm space-y-2">
              <div className="font-semibold text-black">
                <strong className="text-black">Scenario:</strong> {notes.workedExample.problem}
              </div>
              <div className="text-zinc-950">
                <strong className="text-black">Faculty Breakdown:</strong> {notes.workedExample.solution}
              </div>
            </div>
          </div>
        )}

        {/* Common Myths vs Reality */}
        {notes.mythsVsReality.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-sm font-black text-gray-900 uppercase tracking-wide">
              Common Myths vs Reality
            </h4>
            <div className="space-y-2.5">
              {notes.mythsVsReality.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-zinc-100/60 border border-zinc-300/80 text-xs space-y-1">
                  <div className="text-zinc-950 font-bold">
                    ❌ Myth: "{item.myth}"
                  </div>
                  <div className="text-gray-800 font-medium">
                    ✅ Reality: {item.reality}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* One-Minute Recap */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-gray-900 to-slate-800 text-white text-xs space-y-1">
          <span className="font-extrabold text-zinc-200 uppercase tracking-wider block text-[10px]">
            ⚡ One-Minute Rapid Recap
          </span>
          <p className="text-gray-200 leading-relaxed font-medium">
            {notes.recap}
          </p>
        </div>

      </div>

      {/* PDF Download Bar */}
      <div className="p-4 rounded-2xl border border-dashed border-gray-300 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-gray-400" />
          <div>
            <span className="font-bold text-gray-800 block">Complete Colored PDF Slide Deck</span>
            <span className="text-gray-500 text-[11px]">Formatted for high-speed revision before tests</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFullPdfPreview(true)}
            className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:bg-gray-100 text-gray-700 font-semibold cursor-pointer"
          >
            Open Notes Preview
          </button>
          <button
            onClick={handleDownload}
            className="px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-black text-white font-bold cursor-pointer"
          >
            Download PDF
          </button>
        </div>
      </div>

      {/* PDF Preview Modal */}
      {showFullPdfPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          {hasPdf ? (
            <div className="bg-white rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-scale-in">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-zinc-900 uppercase tracking-wider block">
                    {chapterNumber} Official Notes PDF
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-gray-900 truncate">
                    {notes.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={notes.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Open Tab</span>
                  </a>
                  <button
                    onClick={handleDownload}
                    className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                  <button
                    onClick={() => setShowFullPdfPreview(false)}
                    className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
              <iframe
                src={notes.pdfUrl}
                title={notes.title}
                className="w-full flex-1 border-0 bg-gray-100"
              />
            </div>
          ) : (
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl animate-scale-in text-center">
              <div className="w-16 h-16 rounded-2xl bg-zinc-100 text-zinc-900 flex items-center justify-center mx-auto text-3xl">
                📄
              </div>
              <h3 className="text-xl font-black text-gray-900">
                {notes.title} — PDF Preview
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Notes abhi faculty ke dimaag mein hain. Coming Soon! <br />
                Lekin aap formatted markdown notes abhi ke abhi download kar sakte hain!
              </p>
              <div className="flex items-center justify-center gap-3 pt-3">
                <button
                  onClick={() => setShowFullPdfPreview(false)}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold"
                >
                  Close Preview
                </button>
                <button
                  onClick={() => {
                    handleDownload();
                    setShowFullPdfPreview(false);
                  }}
                  className="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white rounded-xl text-xs font-bold"
                >
                  Download Markdown Notes
                </button>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
