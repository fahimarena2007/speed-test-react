/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ["class"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "rgba(0, 0, 0, 0.1)",
        input: "transparent",
        ring: "#B5B5B5",
        background: "#ffffff",
        foreground: "#252525",
        primary: {
          DEFAULT: "#030213",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#F2F4F7",
          foreground: "#030213",
        },
        muted: {
          DEFAULT: "#ECECF0",
          foreground: "#717182",
        },
        accent: {
          DEFAULT: "#E9EBEF",
          foreground: "#030213",
        },
        destructive: {
          DEFAULT: "#d4183d",
          foreground: "#FFFFFF",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#252525",
        },
        card: {
          DEFAULT: "#ffffff",
          foreground: "#252525",
        },
        // Custom colors for sidebar
        sidebar: {
          DEFAULT: "#FAFAFA",
          foreground: "#252525",
          primary: {
            DEFAULT: "#030213",
            foreground: "#FAFAFA",
          },
          accent: {
            DEFAULT: "#F5F5F5",
            foreground: "#353535",
          },
          border: "#E8E8E8",
          ring: "#B5B5B5",
        },
        // Chart colors
        chart: {
          "1": "#A3CC66",
          "2": "#99A9D0",
          "3": "#655E9A",
          "4": "#D9E87F",
          "5": "#C4D88A",
        }
      },
      borderRadius: {
        lg: "0.625rem",
        md: "calc(0.625rem - 2px)",
        sm: "calc(0.625rem - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": {
            opacity: "1",
          },
          "20%,50%": {
            opacity: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.2s ease-out infinite",
      },
    },
  },
  plugins: [],
}