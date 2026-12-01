import { Course } from '../types';
import { courseNindshastra } from './courseNindshastra';
import { courseMaths } from './courseMaths';
import { courseFakeIntelligence } from './courseFakeIntelligence';
import { courseProcrastination } from './courseProcrastination';

export const COURSES: Course[] = [
  courseNindshastra,
  courseMaths,
  courseFakeIntelligence,
  courseProcrastination
];

// Helper functions for easy course and chapter retrieval
export const getCourseById = (id: string): Course | undefined => {
  return COURSES.find(c => c.id === id);
};

export const getChapterById = (courseId: string, chapterId: string) => {
  const course = getCourseById(courseId);
  if (!course) return undefined;
  for (const sec of course.sections) {
    const ch = sec.chapters.find(c => c.id === chapterId);
    if (ch) return { course, section: sec, chapter: ch };
  }
  return undefined;
};

export const getAllLectures = () => {
  const lectures: Array<{
    course: Course;
    chapter: any;
    lecture: any;
  }> = [];

  for (const course of COURSES) {
    for (const section of course.sections) {
      for (const chapter of section.chapters) {
        for (const lecture of chapter.lectures) {
          lectures.push({ course, chapter, lecture });
        }
      }
    }
  }
  return lectures;
};

export const getTotalLectureCount = (): number => {
  let count = 0;
  for (const course of COURSES) {
    for (const section of course.sections) {
      for (const chapter of section.chapters) {
        count += chapter.lectures.length;
      }
    }
  }
  return count;
};
