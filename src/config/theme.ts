/**
 * Centralized theme configuration for the Deep Navy + Luxury Gold portfolio.
 * Update these tokens to adjust the palette across CSS variables and JS components.
 */
export const THEME_CONFIG = {
  colors: {
    background: {
      main: "#F8FAFC",
      secondary: "#F1F5F9",
      card: "#FFFFFF",
    },
    navy: {
      deep: "#081426",
      secondary: "#14243B",
    },
    gold: {
      primary: "#C9A227",
      hover: "#A98216",
      light: "#E6D5A3",
      border: "#E8D8AC",
    },
    text: {
      primary: "#0F172A",
      secondary: "#64748B",
      muted: "#94A3B8",
    },
    border: {
      subtle: "#E2E8F0",
      gold: "#E8D8AC",
    },
  },
} as const;

export type ThemeConfig = typeof THEME_CONFIG;
