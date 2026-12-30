export const formatBlogDate = (date: string): string => {
  const postDate = new Date(date);
  const now = new Date();

  const diffInDays = Math.floor(
    (now.getTime() - postDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffInDays <= 7) {
    return "Latest";
  }

  if (diffInDays <= 30) {
    return "1 Week Ago";
  }

  if (diffInDays < 365) {
    return "1 Month Ago";
  }

  return "1 Year Ago";
};
