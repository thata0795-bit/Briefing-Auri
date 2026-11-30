import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const f = (family: string, file: string, style = "normal", weight = "400") =>
  loadFont({ family, url: staticFile(`fonts/${file}.woff2`), style, weight, format: "woff2" });

f("Instrument Serif", "InstrumentSerif-Regular");
f("Instrument Serif", "InstrumentSerif-Italic", "italic");
f("IBM Plex Mono", "IBMPlexMono-Regular");
f("IBM Plex Mono", "IBMPlexMono-Medium", "normal", "500");
f("Mrs Saint Delafield", "MrsSaintDelafield-Regular");

export const FONTS = {
  serif: "'Instrument Serif', serif",
  mono: "'IBM Plex Mono', monospace",
  script: "'Mrs Saint Delafield', cursive",
};

export const C = {
  paper: "#F5F7FA", // branco frio
  ink: "#0F2147", // azul escuro
  card: "#17305E",
  dark: "#081430",
  silver: "#BFC6D1", // prata
  silverLight: "#E3E7ED",
};

export const FPS = 30;
export const SAFE_TOP = 250;
export const SAFE_BOTTOM = 250;
export const SMOOTH = { damping: 200 };
