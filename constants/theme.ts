/**
 * Modern color palette and design system for ShopEase
 * Features a professional blue-based color scheme with proper contrast ratios
 */

import { Platform } from "react-native";

// Primary brand colors
const primaryBlue = "#2563eb";
const primaryBlueLight = "#3b82f6";
const primaryBlueDark = "#1d4ed8";

// Secondary colors
const accentOrange = "#f59e0b";
const accentGreen = "#10b981";
const accentRed = "#ef4444";

// Neutral colors
const gray50 = "#f9fafb";
const gray100 = "#f3f4f6";
const gray200 = "#e5e7eb";
const gray300 = "#d1d5db";
const gray400 = "#9ca3af";
const gray500 = "#6b7280";
const gray600 = "#4b5563";
const gray700 = "#374151";
const gray800 = "#1f2937";
const gray900 = "#111827";

const tintColorLight = primaryBlue;
const tintColorDark = "#ffffff";

export const Colors = {
  light: {
    // Text colors
    text: gray900,
    textSecondary: gray600,
    textMuted: gray500,
    textInverse: "#ffffff",

    // Background colors
    background: gray50,
    backgroundSecondary: "#ffffff",
    backgroundTertiary: gray100,

    // Brand colors
    primary: primaryBlue,
    primaryLight: primaryBlueLight,
    primaryDark: primaryBlueDark,

    // Accent colors
    accent: accentOrange,
    success: accentGreen,
    error: accentRed,
    warning: "#f59e0b",

    // UI colors
    border: gray200,
    borderLight: gray100,
    shadow: "rgba(0, 0, 0, 0.1)",
    overlay: "rgba(0, 0, 0, 0.5)",

    // Legacy support
    tint: tintColorLight,
    icon: gray500,
    tabIconDefault: gray400,
    tabIconSelected: tintColorLight,
  },
  dark: {
    // Text colors
    text: "#ffffff",
    textSecondary: gray300,
    textMuted: gray400,
    textInverse: gray900,

    // Background colors
    background: gray900,
    backgroundSecondary: gray800,
    backgroundTertiary: gray700,

    // Brand colors
    primary: primaryBlueLight,
    primaryLight: primaryBlue,
    primaryDark: primaryBlueDark,

    // Accent colors
    accent: accentOrange,
    success: accentGreen,
    error: accentRed,
    warning: "#f59e0b",

    // UI colors
    border: gray700,
    borderLight: gray600,
    shadow: "rgba(0, 0, 0, 0.3)",
    overlay: "rgba(0, 0, 0, 0.7)",

    // Legacy support
    tint: tintColorDark,
    icon: gray400,
    tabIconDefault: gray500,
    tabIconSelected: tintColorDark,
  },
};

// Additional design tokens
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  xl: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
