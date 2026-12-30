export interface SearchItem {
  id: number;
  title: string;
  description: string;
  type: "page" | "practice" | "service" | "faq" | "team";
  url: string;
  keywords: string[];
}

export const searchIndex: SearchItem[] = [
  {
    id: 1,
    title: "Home",
    description: "Legacy Law Expert Home Page",
    type: "page",
    url: "/",
    keywords: [
      "home",
      "legacy law expert",
      "advocate",
      "lawyer",
      "about",
      "company",
      "firm",
      "legacy",
      "contact",
      "appointment",
      "phone",
      "email",
      "location",
      "booking",
      "book",
      "consult",
      "consultation",
      "legal matters",
      "legal areas",
      "team",
      "whatsapp",
      "social media",
    ],
  },

  //   {
  //     id: 2,
  //     title: "About Us",
  //     description: "Know more about Legacy Law Expert.",
  //     type: "page",
  //     url: "/about",
  //     keywords: ["about", "company", "firm", "legacy"],
  //   },

  //   {
  //     id: 3,
  //     title: "Contact Us",
  //     description: "Book a consultation with our advocates.",
  //     type: "page",
  //     url: "/contact",
  //     keywords: ["contact", "appointment", "phone", "email", "location"],
  //   },

  // {
  //   id: 4,
  //   title: "Property & Real Estate Law",
  //   description: "Property disputes, land registration and verification.",
  //   type: "practice",
  //   url: "/practice-areas/property-law",
  //   keywords: [
  //     "property",
  //     "land",
  //     "registry",
  //     "registration",
  //     "real estate",
  //     "verification",
  //     "sale deed",
  //     "property dispute",
  //   ],
  // },

  // {
  //   id: 5,
  //   title: "Family Law",
  //   description: "Marriage, divorce, child custody and maintenance.",
  //   type: "practice",
  //   url: "/practice-areas/family-law",
  //   keywords: [
  //     "family",
  //     "divorce",
  //     "custody",
  //     "maintenance",
  //     "marriage",
  //     "wife",
  //     "husband",
  //   ],
  // },

  // {
  //   id: 6,
  //   title: "Corporate Law",
  //   description: "Business legal advisory and agreements.",
  //   type: "practice",
  //   url: "/practice-areas/corporate-law",
  //   keywords: [
  //     "company",
  //     "corporate",
  //     "business",
  //     "startup",
  //     "agreement",
  //     "nda",
  //   ],
  // },
];
