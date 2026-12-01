import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import { UserProfile, UserProgress, AnpadhLevel, AnpadhAge } from '../types';
import { 
  getStoredProfile, 
  saveStoredProfile, 
  clearStoredProfile, 
  getStoredProgress, 
  saveStoredProgress, 
  resetAllStorage,
  INITIAL_PROGRESS 
} from '../utils/storage';
import { COURSES, getTotalLectureCount } from '../data/courses';

interface ToastInfo {
  id: string;
  title: string;
  message: string;
  type?: 'info' | 'success' | 'xp';
}

interface XpPopupInfo {
  id: number;
  amount: number;
  message: string;
}

interface AppContextType {
  // Profile / Onboarding
  profile: UserProfile | null;
  hasCompletedOnboarding: boolean;
  completeOnboarding: (level: AnpadhLevel, duration: AnpadhAge) => void;
  resetOnboarding: () => void;

  // Progress & XP
  progress: UserProgress;
  totalXP: number;
  awardLectureXP: (lectureId: string, lectureTitle: string) => boolean;
  markLectureCompleted: (
    courseId: string, 
    chapterId: string, 
    lectureId: string, 
    courseTitle: string, 
    chapterTitle: string, 
    lectureTitle: string
  ) => void;
  isLectureCompleted: (lectureId: string) => boolean;
  getCourseProgress: (courseId: string) => { completed: number; total: number; percentage: number };
  getChapterProgress: (chapterId: string) => { completed: number; total: number; percentage: number };
  getOverallProgress: () => { completed: number; total: number; percentage: number };
  saveDPPScore: (dppId: string, score: number, total: number) => void;
  getDPPResult: (dppId: string) => { score: number; total: number; completedAt: string } | undefined;
  enrollBatch: (courseId: string, courseTitle?: string) => void;
  isBatchEnrolled: (courseId: string) => boolean;
  enrollTestSeries: (seriesId: string, seriesTitle?: string) => void;
  isTestSeriesEnrolled: (seriesId: string) => boolean;
  completeTestSeries: (seriesId: string, seriesTitle: string, score: number, total: number) => boolean;
  getTestSeriesResult: (seriesId: string) => { score: number; total: number; completedAt: string } | undefined;
  recordRecentlyWatched: (
    courseId: string, 
    chapterId: string, 
    lectureId: string, 
    courseTitle: string, 
    chapterTitle: string, 
    lectureTitle: string
  ) => void;
  resetAllProgress: () => void;

  // UI state & Toasts
  showComingSoon: (featureName?: string) => void;
  toasts: ToastInfo[];
  removeToast: (id: string) => void;
  xpPopups: XpPopupInfo[];
  selectedBatchFilter: string;
  setSelectedBatchFilter: (val: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile | null>(() => getStoredProfile());
  const [progress, setProgress] = useState<UserProgress>(() => getStoredProgress());
  const [toasts, setToasts] = useState<ToastInfo[]>([]);
  const [xpPopups, setXpPopups] = useState<XpPopupInfo[]>([]);
  const [selectedBatchFilter, setSelectedBatchFilter] = useState<string>('All Batches');

  // Sync profile changes
  const completeOnboarding = (level: AnpadhLevel, duration: AnpadhAge) => {
    const newProfile: UserProfile = {
      level,
      duration,
      completedOnboarding: true,
      onboardedAt: new Date().toISOString()
    };
    setProfile(newProfile);
    saveStoredProfile(newProfile);

    // Fire celebration confetti!
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // safe fallback
    }
  };

  const resetOnboarding = () => {
    clearStoredProfile();
    setProfile(null);
  };

  const awardLectureXP = (lectureId: string, lectureTitle: string): boolean => {
    // Check if XP already awarded for this unique lecture
    if (progress.awardedXpLectures && progress.awardedXpLectures[lectureId]) {
      return false;
    }

    const newXp = (progress.xp || 0) + 100;
    const newAwarded = { ...(progress.awardedXpLectures || {}), [lectureId]: true };
    const updated: UserProgress = {
      ...progress,
      xp: newXp,
      awardedXpLectures: newAwarded
    };

    setProgress(updated);
    saveStoredProgress(updated);

    // Trigger XP pop up animation
    const popupId = Date.now();
    setXpPopups(prev => [...prev, { id: popupId, amount: 100, message: `+100 XP Earned! (${lectureTitle})` }]);
    setTimeout(() => {
      setXpPopups(prev => prev.filter(p => p.id !== popupId));
    }, 2800);

    // Confetti effect
    try {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.2, x: 0.85 },
        colors: ['#6C45D9', '#FF8735', '#F59E0B']
      });
    } catch (e) {
      // safe fallback
    }

    return true;
  };

  const markLectureCompleted = (
    courseId: string, 
    chapterId: string, 
    lectureId: string, 
    courseTitle: string, 
    chapterTitle: string, 
    lectureTitle: string
  ) => {
    const alreadyCompleted = !!progress.completedLectures[lectureId];
    const newCompletedLectures = {
      ...progress.completedLectures,
      [lectureId]: true
    };

    // Also award XP if not yet awarded
    let newXp = progress.xp || 0;
    const newAwarded = { ...(progress.awardedXpLectures || {}) };
    if (!newAwarded[lectureId]) {
      newAwarded[lectureId] = true;
      newXp += 100;

      const popupId = Date.now();
      setXpPopups(prev => [...prev, { id: popupId, amount: 100, message: `+100 XP! Lecture Completed 🎉` }]);
      setTimeout(() => {
        setXpPopups(prev => prev.filter(p => p.id !== popupId));
      }, 2800);
    }

    // Update recently watched list
    const filteredRecent = (progress.recentlyWatched || []).filter(item => item.lectureId !== lectureId);
    const updatedRecent = [
      {
        lectureId,
        chapterId,
        courseId,
        courseTitle,
        chapterTitle,
        lectureTitle,
        watchedAt: new Date().toISOString()
      },
      ...filteredRecent
    ].slice(0, 5);

    const currentEnrolled = progress.enrolledBatches || [];
    const updatedEnrolled = currentEnrolled.includes(courseId)
      ? currentEnrolled
      : [...currentEnrolled, courseId];

    const updated: UserProgress = {
      ...progress,
      enrolledBatches: updatedEnrolled,
      completedLectures: newCompletedLectures,
      awardedXpLectures: newAwarded,
      xp: newXp,
      recentlyWatched: updatedRecent
    };

    setProgress(updated);
    saveStoredProgress(updated);

    if (!alreadyCompleted) {
      addToast('Lecture Completed! 🎓', `"${lectureTitle}" marked as completed. Progress updated.`, 'success');
    }
  };

  const isLectureCompleted = (lectureId: string): boolean => {
    return !!progress.completedLectures[lectureId];
  };

  const getCourseProgress = (courseId: string) => {
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return { completed: 0, total: 0, percentage: 0 };

    let total = 0;
    let completed = 0;

    for (const sec of course.sections) {
      for (const ch of sec.chapters) {
        for (const lec of ch.lectures) {
          total++;
          if (progress.completedLectures[lec.id]) {
            completed++;
          }
        }
      }
    }

    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  const getChapterProgress = (chapterId: string) => {
    let total = 0;
    let completed = 0;

    for (const course of COURSES) {
      for (const sec of course.sections) {
        const ch = sec.chapters.find(c => c.id === chapterId);
        if (ch) {
          total = ch.lectures.length;
          completed = ch.lectures.filter(l => progress.completedLectures[l.id]).length;
          const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
          return { completed, total, percentage };
        }
      }
    }

    return { completed: 0, total: 0, percentage: 0 };
  };

  const getOverallProgress = () => {
    const total = getTotalLectureCount();
    const completed = Object.values(progress.completedLectures).filter(Boolean).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  const saveDPPScore = (dppId: string, score: number, total: number) => {
    const updated: UserProgress = {
      ...progress,
      completedDPPs: {
        ...progress.completedDPPs,
        [dppId]: { score, total, completedAt: new Date().toISOString() }
      }
    };
    setProgress(updated);
    saveStoredProgress(updated);
  };

  const getDPPResult = (dppId: string) => {
    return progress.completedDPPs[dppId];
  };

  const recordRecentlyWatched = (
    courseId: string, 
    chapterId: string, 
    lectureId: string, 
    courseTitle: string, 
    chapterTitle: string, 
    lectureTitle: string
  ) => {
    const filteredRecent = (progress.recentlyWatched || []).filter(item => item.lectureId !== lectureId);
    const updatedRecent = [
      {
        lectureId,
        chapterId,
        courseId,
        courseTitle,
        chapterTitle,
        lectureTitle,
        watchedAt: new Date().toISOString()
      },
      ...filteredRecent
    ].slice(0, 5);

    const updated: UserProgress = {
      ...progress,
      recentlyWatched: updatedRecent
    };
    setProgress(updated);
    saveStoredProgress(updated);
  };

  const isBatchEnrolled = (courseId: string): boolean => {
    return (progress.enrolledBatches || []).includes(courseId);
  };

  const enrollBatch = (courseId: string, courseTitle?: string) => {
    if (isBatchEnrolled(courseId)) return;
    const updated: UserProgress = {
      ...progress,
      enrolledBatches: [...(progress.enrolledBatches || []), courseId]
    };
    setProgress(updated);
    saveStoredProgress(updated);
    addToast(
      'Batch Enrolled! 🎉',
      `${courseTitle || 'Batch'} ab aapke Study section mein available hai (Fee: ₹∞ Waived!).`,
      'success'
    );
  };

  const isTestSeriesEnrolled = (seriesId: string): boolean => {
    return (progress.enrolledTestSeries || []).includes(seriesId);
  };

  const enrollTestSeries = (seriesId: string, seriesTitle?: string) => {
    if (isTestSeriesEnrolled(seriesId)) return;
    const updated: UserProgress = {
      ...progress,
      enrolledTestSeries: [...(progress.enrolledTestSeries || []), seriesId]
    };
    setProgress(updated);
    saveStoredProgress(updated);
    addToast(
      'Test Series Enrolled! 📝',
      `${seriesTitle || 'Test Series'} ab My Test section mein unlock ho gaya hai!`,
      'success'
    );
  };

  const completeTestSeries = (seriesId: string, seriesTitle: string, score: number, total: number): boolean => {
    const alreadyAwarded = !!(progress.awardedXpTestSeries && progress.awardedXpTestSeries[seriesId]);
    let newXp = progress.xp || 0;
    const newAwarded = { ...(progress.awardedXpTestSeries || {}) };

    if (!alreadyAwarded) {
      newAwarded[seriesId] = true;
      newXp += 200;

      const popupId = Date.now();
      setXpPopups(prev => [...prev, { id: popupId, amount: 200, message: `+200 XP! Test Series Completed (${seriesTitle})` }]);
      setTimeout(() => {
        setXpPopups(prev => prev.filter(p => p.id !== popupId));
      }, 2800);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#6C45D9', '#FF8735', '#10B981']
        });
      } catch (e) {
        // safe fallback
      }
    }

    const updated: UserProgress = {
      ...progress,
      xp: newXp,
      awardedXpTestSeries: newAwarded,
      completedTestSeries: {
        ...(progress.completedTestSeries || {}),
        [seriesId]: { score, total, completedAt: new Date().toISOString() }
      }
    };
    setProgress(updated);
    saveStoredProgress(updated);
    return !alreadyAwarded;
  };

  const getTestSeriesResult = (seriesId: string) => {
    return (progress.completedTestSeries || {})[seriesId];
  };

  const resetAllProgress = () => {
    resetAllStorage();
    setProgress(INITIAL_PROGRESS);
    setProfile(null);
    addToast('System Reset', 'All local progress, XP, and onboarding data have been reset.', 'info');
  };

  const addToast = (title: string, message: string, type: 'info' | 'success' | 'xp' = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const showComingSoon = (featureName?: string) => {
    const feature = featureName ? `"${featureName}"` : 'Yeh feature';
    addToast(
      'COMING SOON 🚧',
      `Anpadh Faculty abhi chai break par hai! ${feature} agle software update mein live hoga. Tab tak chai piyo!`,
      'info'
    );
  };

  return (
    <AppContext.Provider
      value={{
        profile,
        hasCompletedOnboarding: !!profile?.completedOnboarding,
        completeOnboarding,
        resetOnboarding,
        progress,
        totalXP: progress.xp || 0,
        awardLectureXP,
        markLectureCompleted,
        isLectureCompleted,
        getCourseProgress,
        getChapterProgress,
        getOverallProgress,
        saveDPPScore,
        getDPPResult,
        enrollBatch,
        isBatchEnrolled,
        enrollTestSeries,
        isTestSeriesEnrolled,
        completeTestSeries,
        getTestSeriesResult,
        recordRecentlyWatched,
        resetAllProgress,
        showComingSoon,
        toasts,
        removeToast,
        xpPopups,
        selectedBatchFilter,
        setSelectedBatchFilter
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
