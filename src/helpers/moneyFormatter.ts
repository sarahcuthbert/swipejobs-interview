export const convertCentsToFormattedDollars = (hourlyRate: number) => {
  return (hourlyRate / 100).toFixed(2);
};
