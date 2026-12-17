import { defineTheme } from "c15t/tanstack-start";

/** C64 colours for the cookie banner and dialog (see `:root` in styles.css). */
export const consentTheme = defineTheme({
  colors: {
    primary: "#b8b7f5", // c64-lightblue-pale
    primaryHover: "#ffffff", // c64-white
    textOnPrimary: "#12114a", // c64-blue-ink
    surface: "#242279", // c64-blue-deep
    surfaceHover: "#4a42b4", // c64-blue-lift
    border: "#867ade", // c64-lightblue
    borderHover: "#a2a0f2", // c64-lightblue-soft
    text: "#b8b7f5", // c64-lightblue-pale
    textMuted: "#a2a0f2", // c64-lightblue-soft
    switchTrack: "#483aaa", // c64-blue
    switchTrackActive: "#b8b7f5", // c64-lightblue-pale
    switchThumb: "#12114a", // c64-blue-ink
  },
  typography: {
    fontFamily: "var(--font-body)",
  },
  radius: {
    sm: "0px",
    md: "0px",
    lg: "0px",
    full: "0px",
  },
});
