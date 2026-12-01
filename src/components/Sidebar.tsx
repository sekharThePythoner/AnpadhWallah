import React from 'react';
import { 
  BookOpen, 
  Layers, 
  Library, 
  Zap, 
  CheckSquare, 
  Award, 
  MapPin, 
  ShoppingBag, 
  Compass, 
  BookMarked, 
  MessageSquare,
  Settings,
  Flame,
  Radio,
  FileText
} from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const Sidebar: React.FC = () => {
  const { showComingSoon } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleIncompleteClick = (name: string, e: React.MouseEvent) => {
    e.preventDefault();
    showComingSoon(name);
  };

  const navSectionClass = "text-[11px] font-black text-gray-400 uppercase tracking-wider px-3 mb-2";

  return (
    <aside className="w-64 bg-white border-r border-gray-200/80 flex flex-col flex-shrink-0 min-h-[calc(100vh-4rem)] select-none">
      <div className="flex-1 py-5 px-3 space-y-6 overflow-y-auto">
        
        {/* LEARN ONLINE */}
        <div>
          <div className={navSectionClass}>Learn Online</div>
          <div className="space-y-1">
            <NavLink
              to="/study"
              className={({ isActive }) =>
                `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive ? 'bg-zinc-100 text-black shadow-xs' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-4 h-4" />
                <span>Study</span>
              </div>
            </NavLink>

            <NavLink
              to="/pi"
              className={({ isActive }) =>
                `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive ? 'bg-zinc-100 text-black shadow-xs' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Zap className="w-4 h-4" />
                <span>Pi</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.2 bg-zinc-200 text-zinc-900 font-bold rounded">
                BETA
              </span>
            </NavLink>

            <NavLink
              to="/library"
              className={({ isActive }) =>
                `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive ? 'bg-zinc-100 text-black shadow-xs' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Library className="w-4 h-4" />
                <span>Library</span>
              </div>
            </NavLink>
          </div>
        </div>

        {/* STUDY PACKS */}
        <div>
          <div className={navSectionClass}>Study Packs</div>
          <div className="space-y-1">
            {/* Functional Batches Link */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive && (location.pathname === '/' || location.pathname === '/batches')
                    ? 'bg-zinc-100 text-black shadow-xs'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Layers className={`w-4 h-4 ${location.pathname === '/' || location.pathname === '/batches' ? 'text-black' : 'text-gray-400'}`} />
                <span>Batches</span>
              </div>
            </NavLink>

            <button
              onClick={(e) => handleIncompleteClick('Power Batch', e)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Flame className="w-4 h-4 text-gray-400 group-hover:text-zinc-800 transition-colors" />
                <span>Power Batch</span>
              </div>
            </button>

            <NavLink
              to="/test-series"
              className={({ isActive }) =>
                `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive ? 'bg-zinc-100 text-black shadow-xs' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4" />
                <span>Test Series</span>
              </div>
            </NavLink>

            <NavLink
              to="/my-tests"
              className={({ isActive }) =>
                `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive ? 'bg-zinc-100 text-black shadow-xs' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <CheckSquare className="w-4 h-4" />
                <span>My Test</span>
              </div>
            </NavLink>

            <NavLink
              to="/scholarship"
              className={({ isActive }) =>
                `w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive ? 'bg-zinc-100 text-black shadow-xs' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4" />
                <span>Scholarship</span>
              </div>
            </NavLink>
          </div>
        </div>

        {/* OFFLINE */}
        <div>
          <div className={navSectionClass}>Offline</div>
          <div className="space-y-1">
            <button
              onClick={(e) => handleIncompleteClick('AW Vidyapeeth Centres', e)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gray-400 group-hover:text-zinc-900 transition-colors" />
                <span>AW Centres</span>
              </div>
            </button>
          </div>
        </div>

        {/* EXPLORE AW */}
        <div>
          <div className={navSectionClass}>Explore AW</div>
          <div className="space-y-1">
            <button
              onClick={(e) => handleIncompleteClick('AW Official Merch Store', e)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-gray-400 group-hover:text-zinc-900 transition-colors" />
                <span>AW Store</span>
              </div>
            </button>

            <button
              onClick={(e) => handleIncompleteClick('Career Pass', e)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Compass className="w-4 h-4 text-gray-400 group-hover:text-zinc-900 transition-colors" />
                <span>Career Pass</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.2 bg-red-100 text-red-600 font-bold rounded">
                NEW
              </span>
            </button>

            <button
              onClick={(e) => handleIncompleteClick('AW Books Publications', e)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <BookMarked className="w-4 h-4 text-gray-400 group-hover:text-zinc-900 transition-colors" />
                <span>AW Books</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.2 bg-red-100 text-red-600 font-bold rounded">
                NEW
              </span>
            </button>

            <button
              onClick={(e) => handleIncompleteClick('AW Talk & Live Pods', e)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-gray-400 group-hover:text-zinc-900 transition-colors" />
                <span>AW Talk</span>
              </div>
            </button>
          </div>
        </div>

      </div>

      {/* Footer / Settings Link */}
      <div className="p-3 border-t border-gray-100 bg-gray-50/50">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isActive ? 'bg-zinc-200 text-black font-bold' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`
          }
        >
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
};
