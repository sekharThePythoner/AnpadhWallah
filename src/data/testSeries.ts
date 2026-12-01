import { COURSES } from './courses';
import { DPPQuestion } from '../types';

export interface CombinedTestSeries {
  id: string;
  courseId: string;
  batchNumber: string;
  title: string;
  subtitle: string;
  facultyName: string;
  facultyAvatar: string;
  xpReward: number;
  price: string;
  questions: Array<DPPQuestion & { chapterTitle: string; chapterNumber: string }>;
}

export const TEST_SERIES_LIST: CombinedTestSeries[] = COURSES.map((course) => {
  const combinedQuestions = course.sections.flatMap((sec) =>
    sec.chapters.flatMap((ch) =>
      ch.dpp.questions.map((q) => ({
        ...q,
        chapterTitle: ch.title,
        chapterNumber: ch.numberFormatted
      }))
    )
  );

  return {
    id: `ts-${course.id}`,
    courseId: course.id,
    batchNumber: course.batchNumber,
    title: `${course.title} — All-Chapter Test Series`,
    subtitle: `Combines all ${course.sections.reduce((a, s) => a + s.chapters.length, 0)} chapters' DPPs into one mega exam`,
    facultyName: course.facultyName,
    facultyAvatar: course.facultyAvatar,
    xpReward: 200,
    price: '₹∞',
    questions: combinedQuestions
  };
});

export const getTestSeriesById = (id: string) => TEST_SERIES_LIST.find(t => t.id === id);
