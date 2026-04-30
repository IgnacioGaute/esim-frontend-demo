import { Bundle } from '~/types/bundle';

export const bundleAmount = (
  bundleData: Bundle | any
): { unlimited: boolean; dataAmount: number } | null => {
  if (!bundleData) return null;

  return {
    unlimited: bundleData.unlimited,
    dataAmount: bundleData.dataAmount / 1000,
  };
};
