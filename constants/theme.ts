import { Platform } from "react-native";

const primaryRed = "#DC143C";
const accentRed = "#FF1744";

export const Colors = {
  light: {
    text: "#1A1A1A",
    textSecondary: "#666666",
    buttonText: "#FFFFFF",
    tabIconDefault: "#666666",
    tabIconSelected: primaryRed,
    link: primaryRed,
    primary: primaryRed,
    accent: accentRed,
    border: "#E5E5E5",
    searchBackground: "#F5F5F5",
    success: "#4CAF50",
    error: "#F44336",
    backgroundRoot: "#FFFFFF", // Elevation 0
    backgroundDefault: "#FFFFFF", // Elevation 1
    backgroundSecondary: "#F9F9F9", // Elevation 2
    backgroundTertiary: "#F5F5F5", // Elevation 3
  },
  dark: {
    text: "#1A1A1A",
    textSecondary: "#666666",
    buttonText: "#FFFFFF",
    tabIconDefault: "#666666",
    tabIconSelected: primaryRed,
    link: primaryRed,
    primary: primaryRed,
    accent: accentRed,
    border: "#E5E5E5",
    searchBackground: "#F5F5F5",
    success: "#4CAF50",
    error: "#F44336",
    backgroundRoot: "#FFFFFF", // Elevation 0
    backgroundDefault: "#FFFFFF", // Elevation 1
    backgroundSecondary: "#F9F9F9", // Elevation 2
    backgroundTertiary: "#F5F5F5", // Elevation 3
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  headingLarge: {
    fontSize: 28,
    fontWeight: "700" as const,
  },
  headingMedium: {
    fontSize: 22,
    fontWeight: "600" as const,
  },
  bodyLarge: {
    fontSize: 17,
    fontWeight: "400" as const,
  },
  bodyRegular: {
    fontSize: 15,
    fontWeight: "400" as const,
  },
  priceLarge: {
    fontSize: 24,
    fontWeight: "700" as const,
  },
  priceRegular: {
    fontSize: 19,
    fontWeight: "600" as const,
  },
  caption: {
    fontSize: 13,
    fontWeight: "400" as const,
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
