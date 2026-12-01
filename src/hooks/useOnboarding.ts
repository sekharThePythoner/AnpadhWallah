import { useApp } from '../context/AppContext';

export const useOnboarding = () => {
  const { profile, hasCompletedOnboarding, completeOnboarding, resetOnboarding } = useApp();
  return {
    profile,
    hasCompletedOnboarding,
    completeOnboarding,
    resetOnboarding
  };
};
