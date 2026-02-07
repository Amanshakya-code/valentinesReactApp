// Generates a random unique ID to simulate a database entry
export const generateUniqueId = (): string => {
  // Combine random string and timestamp for uniqueness
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
};
