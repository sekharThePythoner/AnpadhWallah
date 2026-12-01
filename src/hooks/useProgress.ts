import { useApp } from '../context/AppContext';

export const useProgress = () => {
  const { 
    progress, 
    markLectureCompleted, 
    isLectureCompleted, 
    getCourseProgress, 
    getChapterProgress, 
    getOverallProgress,
    saveDPPScore,
    getDPPResult,
    recordRecentlyWatched,
    resetAllProgress
  } = useApp();

  return {
    progress,
    markLectureCompleted,
    isLectureCompleted,
    getCourseProgress,
    getChapterProgress,
    getOverallProgress,
    saveDPPScore,
    getDPPResult,
    recordRecentlyWatched,
    resetAllProgress
  };
};
