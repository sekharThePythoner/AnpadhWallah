import { useApp } from '../context/AppContext';

export const useXP = () => {
  const { totalXP, awardLectureXP, xpPopups } = useApp();
  return {
    totalXP,
    awardLectureXP,
    xpPopups
  };
};
