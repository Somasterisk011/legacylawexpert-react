import { type NavigateFunction } from "react-router";

export const navigateToSearchResult = (
  url: string,
  navigate: NavigateFunction,
) => {
  // Home section
  if (url.startsWith("/#")) {
    const id = url.replace("/#", "");

    // Already on home page
    if (window.location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      return;
    }

    // Go to home page first
    navigate("/", {
      state: {
        scrollTo: "about",
      },
    });

    return;
  }

  // Any normal page/blog
  navigate(url);
};
