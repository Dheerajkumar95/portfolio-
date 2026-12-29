export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        // Computers and sideways tablets: one section per screen.
        desk: { raw: "(min-width: 1024px) and (min-height: 500px) and (orientation: landscape)" },
        // Very small phones.
        tiny: { raw: "(max-width: 379px)" },
        // Short screens.
        low: { raw: "(max-height: 720px)" },
        // A phone held sideways.
        side: { raw: "(max-width: 1023px) and (max-height: 500px) and (orientation: landscape)" },
      },
      colors: {
        ink: "#111C40", // page
        panel: "#1A2856", // raised surfaces
        line: "#34457F", // borders
        paper: "#F1F4FF", // main text
        mist: "#B4C0E4", // secondary text
        marigold: "#FFC145", // primary action
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "sans-serif"],
        body: ['"Figtree Variable"', "sans-serif"],
      },
      keyframes: {
        open: {
          from: { opacity: "0", transform: "scale(0.85)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: { open: "open 180ms ease-out" },
    },
  },
  plugins: [],
};
