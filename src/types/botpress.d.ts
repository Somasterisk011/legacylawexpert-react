export {};

declare global {
  interface Window {
    botpress?: {
      open: () => void;
      close: () => void;
      toggle: () => void;
      [key: string]: unknown;
    };
  }
}
