import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";

// Vox-style: bold display font (Anton) + clean body (Inter) + mono (HUD/labels)
export const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "600", "800", "900"],
  subsets: ["latin"],
});

export const { fontFamily: anton } = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const { fontFamily: mono } = loadJetBrains("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});
