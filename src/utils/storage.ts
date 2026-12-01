import { UserProfile, UserProgress } from '../types';

const PROFILE_KEY = 'aw_user_profile';
const PROGRESS_KEY = 'aw_user_progress';

export const INITIAL_PROGRESS: UserProgress = {
  completedLectures: {},
  completedDPPs: {},
  enrolledBatches: [],
  enrolledTestSeries: [],
  completedTestSeries: {},
  awardedXpTestSeries: {},
  xp: 0,
  awardedXpLectures: {},
  recentlyWatched: []
};

export const getStoredProfile = (): UserProfile | null => {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Failed reading user profile from localStorage', e);
    return null;
  }
};

export const saveStoredProfile = (profile: UserProfile): void => {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed saving user profile to localStorage', e);
  }
};

export const clearStoredProfile = (): void => {
  try {
    localStorage.removeItem(PROFILE_KEY);
  } catch (e) {
    console.error('Failed clearing user profile', e);
  }
};

export const getStoredProgress = (): UserProgress => {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      completedLectures: parsed.completedLectures || {},
      completedDPPs: parsed.completedDPPs || {},
      enrolledBatches: Array.isArray(parsed.enrolledBatches) ? parsed.enrolledBatches : [],
      enrolledTestSeries: Array.isArray(parsed.enrolledTestSeries) ? parsed.enrolledTestSeries : [],
      completedTestSeries: parsed.completedTestSeries || {},
      awardedXpTestSeries: parsed.awardedXpTestSeries || {},
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      awardedXpLectures: parsed.awardedXpLectures || {},
      recentlyWatched: Array.isArray(parsed.recentlyWatched) ? parsed.recentlyWatched : []
    };
  } catch (e) {
    console.error('Failed reading user progress from localStorage', e);
    return INITIAL_PROGRESS;
  }
};

export const saveStoredProgress = (progress: UserProgress): void => {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed saving user progress to localStorage', e);
  }
};

export const resetAllStorage = (): void => {
  try {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(PROGRESS_KEY);
  } catch (e) {
    console.error('Failed resetting storage', e);
  }
};
