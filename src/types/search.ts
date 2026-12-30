export type SearchType =
  | "page"
  | "blog"
  | "practice"
  | "service"
  | "team"
  | "faq"
  | "contact";

export interface SearchResult {
  id: number | string;

  title: string;

  description: string;

  type: SearchType;

  url: string;

  keywords: string[];

  image?: string;
}
