export const bundleDurationInDays = (days: number): { isDay: boolean; isDays: boolean } => {
  return {
    isDay: days === 1,
    isDays: days > 1,
  };
};
