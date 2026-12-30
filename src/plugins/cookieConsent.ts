import * as CookieConsent from "vanilla-cookieconsent";

export function initCookieConsent() {
  CookieConsent.run({
    guiOptions: {
      consentModal: {
        layout: "box",
        position: "bottom right",
        equalWeightButtons: true,
        flipButtons: false,
      },

      preferencesModal: {
        layout: "box",
        equalWeightButtons: true,
        flipButtons: false,
      },
    },

    categories: {
      necessary: {
        enabled: true,
        readOnly: true,
      },

      analytics: {},

      functionality: {},

      marketing: {},
    },

    language: {
      default: "en",

      translations: {
        en: {
          consentModal: {
            title: "We use cookies",

            description:
              "We use cookies to improve your experience, analyze website traffic, and remember your preferences.",

            acceptAllBtn: "Accept All",

            acceptNecessaryBtn: "Reject Optional",

            showPreferencesBtn: "Cookie Settings",
          },

          preferencesModal: {
            title: "Cookie Preferences",

            acceptAllBtn: "Accept All",

            acceptNecessaryBtn: "Reject Optional",

            savePreferencesBtn: "Save Preferences",

            sections: [
              {
                title: "Necessary Cookies",

                description:
                  "These cookies are essential for the website to function properly.",

                linkedCategory: "necessary",
              },

              {
                title: "Analytics Cookies",

                description: "Help us understand how visitors use the website.",

                linkedCategory: "analytics",
              },

              {
                title: "Functional Cookies",

                description:
                  "Remember your preferences such as language and theme.",

                linkedCategory: "functionality",
              },

              {
                title: "Marketing Cookies",

                description: "Used for advertising and campaign measurement.",

                linkedCategory: "marketing",
              },
            ],
          },
        },
      },
    },

    // onFirstConsent: () => {
    //   if (CookieConsent.acceptedCategory("analytics")) {
    //     // Load GA4 here
    //   }
    // },
  });
}
