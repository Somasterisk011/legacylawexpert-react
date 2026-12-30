export const truncate = (text: string, limit = 120) => {
  if (text.length <= limit) return text;

  return text.substring(0, limit) + "...";
};
