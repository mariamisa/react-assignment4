export const generateNumbers = (max) => {
  return Array.from({ length: max }, (_, i) => i + 1);
};