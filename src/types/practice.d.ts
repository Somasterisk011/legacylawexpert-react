export interface PracticeTab {
  id: string;
  title: string;
  content: PracticeContent[];
}
export type PracticeContent =
  | {
      type: "heading";
      value: string;
    }
  | {
      type: "title";
      value: string;
    }
  | {
      type: "paragraph";
      value: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "video";
      src: string;
    }
  | {
      type: "list";
      items: string[];
    }
  | {
      type: "doc";
      items: string[];
    };
