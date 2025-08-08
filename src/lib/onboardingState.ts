let isFirstUse = true;

export const getIsFirstUse = () => {
  return isFirstUse;
};

export const setHasCompletedOnboarding = () => {
  isFirstUse = false;
};
