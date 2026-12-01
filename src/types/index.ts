export type AnpadhLevel = 'Seedhe-Saadhe' | 'Bhole-Bhaale' | 'Maha-Buddhu' | 'Certified Paglu';

export type AnpadhAge = 
  | 'Bachpan Se' 
  | '10 Saal Se' 
  | '5 Saal Se' 
  | '1 Saal Se' 
  | '6 Months Se' 
  | 'Abhi-Abhi Shuru Hui';

export interface UserProfile {
  level: AnpadhLevel;
  duration: AnpadhAge;
  completedOnboarding: boolean;
  onboardedAt: string;
  avatarSeed?: string;
}

export interface DPPQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  memeRoast?: string;
}

export interface DPP {
  id: string;
  title: string;
  chapterId: string;
  totalQuestions: number;
  pdfUrl: string;
  solutionVideoUrl: string;
  questions: DPPQuestion[];
}

export interface ChapterNotes {
  id: string;
  chapterId: string;
  title: string;
  pdfUrl: string;
  keyPoints: string[];
  terms: { term: string; definition: string }[];
  workedExample: { problem: string; solution: string };
  mythsVsReality: { myth: string; reality: string }[];
  recap: string;
}

export interface Lecture {
  id: string;
  videoId: string;
  chapterId: string;
  title: string;
  lectureNumber: number;
  duration: string;
  facultyName: string;
  facultyAvatar: string;
  videoUrl: string;
  thumbnail: string;
  notesUrl: string;
  dateAdded?: string;
  transcriptSnippet?: string;
  facultyRoast?: string;
  completed?: boolean;
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  numberFormatted: string; // "CH - 01"
  title: string;
  subtitle: string;
  sectionId: string;
  lectures: Lecture[];
  dpp: DPP;
  notes: ChapterNotes;
}

export interface CourseSection {
  id: string;
  title: string;
  subtitle?: string;
  chapters: Chapter[];
}

export interface Course {
  id: string;
  batchNumber: string; // "BATCH 01"
  title: string;
  subtitle: string;
  shortDescription: string;
  detailedDescription: string;
  facultyName: string;
  facultyTitle: string;
  facultyBio: string;
  facultyAvatar: string;
  bannerGradient: string;
  thumbnail: string;
  languageBadge: string; // "HINGLISH"
  price: string; // "₹∞"
  originalPrice: string; // "₹99,999"
  discountBadge: string; // "100% CONFIDENCE"
  tags: string[];
  sections: CourseSection[];
}

export interface UserProgress {
  completedLectures: Record<string, boolean>; // lectureId -> boolean
  completedDPPs: Record<string, { score: number; total: number; completedAt: string }>;
  enrolledBatches: string[]; // courseIds enrolled by user
  enrolledTestSeries: string[]; // testSeriesIds enrolled by user
  completedTestSeries: Record<string, { score: number; total: number; completedAt: string }>;
  awardedXpTestSeries: Record<string, boolean>; // prevents double-awarding for test series
  xp: number;
  awardedXpLectures: Record<string, boolean>; // prevents double-awarding
  recentlyWatched: Array<{
    lectureId: string;
    chapterId: string;
    courseId: string;
    courseTitle: string;
    chapterTitle: string;
    lectureTitle: string;
    watchedAt: string;
  }>;
}

export interface SearchResultItem {
  id: string;
  type: 'course' | 'section' | 'chapter' | 'lecture' | 'notes';
  title: string;
  subtitle: string;
  path: string;
  badge?: string;
}
