// Layout
export const ROW_HEIGHT = 48;
export const OVERSCAN = 8;
// Carousel
export const CAROUSEL_INTERVAL_MS = 5000;

// Gestures
export const SWIPE_THRESHOLD = 100;

// Media queries
export const MOBILE_BREAKPOINT = "(max-width: 767px)";

// API
export const BASE_URL =
	(import.meta.env.VITE_API_BASE_URL as string) || "https://www.thesportsdb.com/api/v1/json/3";

// Environment
export const IS_DEV = import.meta.env.DEV;

// Storage keys
export const STORAGE_KEY_THEME = "theme";
export const STORAGE_KEY_FAVORITES = "league-list-favorites";
