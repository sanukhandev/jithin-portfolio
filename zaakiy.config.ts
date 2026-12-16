import { defineStyleConfig } from "@zaakiyjs/styles";

const config = defineStyleConfig({
  brand: {
    identity: {
      name: "Jithin K — Chief Innovation Officer",
      slug: "jithin-portfolio",
    },
    colors: {
      white: "#FFFFFF",
      grey: "#E5E5E5",
      black: "#0A0A0A",
      surface: "#FFFFFF",
      "surface-raised": "#FAFAFA",
      "surface-panel": "#E5E5E5",
      ink: "#0A0A0A",
      "ink-muted": "#474747",
      border: "#E5E5E5",
      "border-strong": "#525252",
      action: "#0A0A0A",
      "action-text": "#FFFFFF",
    },
    spacing: {
      "0": "0px",
      "1": "0.25rem",
      "2": "0.5rem",
      "3": "0.75rem",
      "4": "1rem",
      "5": "1.25rem",
      "6": "1.5rem",
      "8": "2rem",
      "10": "2.5rem",
      "12": "3rem",
      "16": "4rem",
      "20": "5rem",
      "24": "6rem",
    },
    fonts: {
      sans: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
      mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    },
    radii: {
      none: "0px",
      sm: "0.375rem",
      md: "0.5rem",
      lg: "0.75rem",
      xl: "1rem",
      "2xl": "1.25rem",
      full: "9999px",
    },
    shadows: {
      none: "none",
      sm: "0 1px 2px rgba(10, 10, 10, 0.05)",
      md: "0 10px 24px -10px rgba(10, 10, 10, 0.1)",
    },
    typography: {
      fontSizes: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "2.25rem",
        "4xl": "3rem",
        "5xl": "3.75rem",
      },
      fontWeights: {
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      lineHeights: {
        none: "1.05",
        tight: "1.12",
        snug: "1.3",
        normal: "1.55",
        relaxed: "1.68",
      },
      letterSpacing: {
        tight: "-0.025em",
        normal: "0em",
        wide: "0.04em",
        wider: "0.08em",
        widest: "0.14em",
      },
    },
    motion: {
      durations: {
        feedback: "140ms",
        enter: "240ms",
        slow: "360ms",
      },
      easings: {
        standard: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
    breakpoints: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    appearance: {
      light: {
        colors: {
          surface: "#FFFFFF",
          "surface-raised": "#FAFAFA",
          "surface-panel": "#E5E5E5",
          ink: "#0A0A0A",
          "ink-muted": "#474747",
          border: "#E5E5E5",
        },
      },
      dark: {
        colors: {
          surface: "#0A0A0A",
          "surface-raised": "#141414",
          "surface-panel": "#262626",
          ink: "#FFFFFF",
          "ink-muted": "#B8B8B8",
          border: "#2E2E2E",
        },
      },
    },
  },
  mode: "light",
  safelist: [],
});

export default config;
