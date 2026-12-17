import themesRaw from "./themes.json";
import faqRaw from "./json-ld/04-FAQPage.json";
import orgRaw from "./json-ld/01-Organization.json";
import websiteRaw from "./json-ld/02-WebSite.json";
import appRaw from "./json-ld/03-SoftwareApplication.json";
import itemListRaw from "./json-ld/05-ItemList.json";

export interface ThemeItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  priceDisplay: string;
  extraVersionPrice: number;
  extraVersionPriceDisplay: string;
  coverImage: string;
  previewImage: string;
  iframeUrl?: string | null;
  status?: "live" | "coming-soon";
  isCustomCreated?: boolean;
  createdAt?: string;
  tags: string[];
  popular: boolean;
  isNew?: boolean;
  featuredRank?: number;
  previewMode: string;
  previewFolder: string;
  previewVideo: string | null;
  secondVersionPrices: {
    copy: number;
    fresh: number;
  };
}

export const themes: ThemeItem[] = themesRaw as ThemeItem[];

export const PICKER_TONES = [
  "#EAEFF5",
  "#ECEEF4",
  "#E5EBF3",
  "#E8EFEA",
  "#EDEFF4",
  "#E3ECEB",
  "#EEF0F5",
  "#E3EDF3",
  "#F2EFE7",
  "#EAEBF2",
  "#F3EFE3",
  "#F1EFE9",
  "#ECEEF2",
  "#E6ECE8",
  "#E4ECE9",
  "#E9ECF3",
  "#F0EDE6",
  "#E5ECE8",
];

// Map each theme id to its fast 800w picker thumbnail where available
export const THEME_PICKER_THUMB: Record<string, string> = {};

export interface ReviewItem {
  couple: string;
  role: string;
  quote: string;
  image: string;
  rotation: string;
  halfStar?: boolean;
}

// Startup single demo review showcase — all 9 full client reviews preserved below in comments for post-launch
export const REVIEWS: ReviewItem[] = [
  {
    couple: "Demo · Simran & Arjun",
    role: "First Client Stories Launching Soon",
    quote:
      "Your wedding story will be featured right here. We are currently taking early WhatsApp bookings for bespoke wedding invitation websites.",
    image: "/assets/images/misc/demo-review.webp",
    rotation: "-3deg",
  },
];

// Add new verified client reviews here as weddings launch.

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = (faqRaw.mainEntity || []).map((item) => ({
  question: item.name,
  answer: item.acceptedAnswer.text,
}));

export const JSON_LD_BLOCKS = [orgRaw, websiteRaw, appRaw, faqRaw, itemListRaw];

export const FONT_VAR_CLASSES = [
  "playfair_display_62e2a34d-module__4K6g-a__variable",
  "lato_5c1452ca-module__h_iqNq__variable",
  "pinyon_script_d52b3e44-module__zxQ-uq__variable",
  "cormorant_garamond_d19f9ad9-module___BnLRa__variable",
  "jost_beeaa365-module__ItdWea__variable",
  "great_vibes_ed37bd9a-module__rZEBqa__variable",
  "tenor_sans_5f5e9190-module__771MPG__variable",
  "caveat_d94263f1-module__hh6msq__variable",
].join(" ");

export const THEME_SLUG_MAP: Record<string, string> = {
  punjabisikhtheme: "heer-and-pheras",
  fairytaletheme: "fairytale-storybook",
  radhakrishnatheme: "radha-krishna",
  gardenwindowtheme: "garden-window",
  rubywaltztheme: "starlight-reception",
  noornikahtheme: "noornikahtheme",
  royalblushtheme: "royal-blush",
  beachtheme: "beach-coastal",
  blushtheme: "blush-gold",
  modernblisstemplate: "modern-bliss",
  goldenmemoriestemplate: "golden-memories",
};
