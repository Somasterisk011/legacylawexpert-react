export interface FeaturedMedia {
  source_url: string;
  alt_text: string;
}
export interface WordPressRenderedContent {
  rendered: string;
}

export interface WordPressGuid {
  rendered: string;
}
export interface Author {
  id: number;
  name: string;
  slug: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
}

export interface WordPressEmbedded {
  author?: Author[];
  "wp:featuredmedia"?: FeaturedMedia[];
  "wp:term"?: [Category[], Tag[]];
}

export interface WordPressPost {
  id: number;

  date: string;
  modified: string;

  excerpt: WordPressRenderedContent;
  slug: string;
  status: string;
  type: string;
  link: string;

  guid: WordPressGuid;

  title: WordPressRenderedContent;

  content: WordPressRenderedContent;

  author: number;

  featured_media: number;
  _embedded?: WordPressEmbedded;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  language: "en" | "hi" | "od" | "bn" | "te" | "ta";
}
