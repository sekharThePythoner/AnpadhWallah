import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { MobileMenu } from './components/MobileMenu';
import { ToastContainer } from './components/ToastContainer';
import { XPAnimation } from './components/XPAnimation';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { CourseDetails } from './pages/CourseDetails';
import { ChapterDetails } from './pages/ChapterDetails';
import { Settings } from './pages/Settings';
import { Study } from './pages/Study';
import { Library } from './pages/Library';
import { TestSeries } from './pages/TestSeries';
import { MyTests } from './pages/MyTests';
import { Scholarship } from './pages/Scholarship';
import { Pi } from './pages/Pi';

// Scroll to top helper on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const MainLayout: React.FC = () => {
  const { hasCompletedOnboarding } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // If first-time visitor, show full-screen onboarding experience!
  if (!hasCompletedOnboarding) {
    return <Onboarding />;
  }

  return (
    <div className="min-h-screen bg-[#F8F8FA] text-[#202124] flex flex-col font-sans selection:bg-zinc-200 selection:text-zinc-950">
      <ScrollToTop />
      
      {/* Top Navigation */}
      <Navbar onToggleMobileMenu={() => setIsMobileMenuOpen(true)} />

      {/* Main Body with Persistent Left Sidebar on Desktop */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        
        {/* Desktop Sidebar (hidden on mobile) */}
        <div className="hidden lg:block sticky top-16 h-[calc(100vh-4rem)]">
          <Sidebar />
        </div>

        {/* Content Area */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/batches" element={<Dashboard />} />
            <Route path="/study" element={<Study />} />
            <Route path="/pi" element={<Pi />} />
            <Route path="/library" element={<Library />} />
            <Route path="/test-series" element={<TestSeries />} />
            <Route path="/my-tests" element={<MyTests />} />
            <Route path="/scholarship" element={<Scholarship />} />
            <Route path="/batch/:courseId" element={<CourseDetails />} />
            <Route path="/batch/:courseId/chapter/:chapterId" element={<ChapterDetails />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {/* Mobile Slide-Out Drawer */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />

      {/* Global Interactive Floats */}
      <ToastContainer />
      <XPAnimation />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppProvider>
        <MainLayout />
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;
