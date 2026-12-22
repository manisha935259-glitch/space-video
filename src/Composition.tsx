import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CinematicBg } from "./components/CinematicBg";
import { KineticText } from "./components/KineticText";
import { LowerThird } from "./components/LowerThird";
import { Captions, CaptionWord } from "./components/Captions";
import { inter } from "./fonts";

const ACCENT = "#FF3B30";

const captionWords: CaptionWord[] = [
  { text: "Space", startMs: 0, endMs: 500 },
  { text: "is", startMs: 500, endMs: 800 },
  { text: "not", startMs: 800, endMs: 1200 },
  { text: "empty.", startMs: 1200, endMs: 1800 },
  { text: "It's", startMs: 1800, endMs: 2100 },
  { text: "full", startMs: 2100, endMs: 2500 },
  { text: "of", startMs: 2500, endMs: 2800 },
  { text: "secrets.", startMs: 2800, endMs: 3500 },
];

export const SpaceVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      {/* Layer 1: Cinematic background */}
      <CinematicBg accent={ACCENT} />

      {/* Layer 2: Main kinetic title */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <KineticText
          text="THE UNIVERSE"
          fontSize={180}
          accent={ACCENT}
          delay={10}
        />
        <div
          style={{
            fontFamily: inter,
            fontSize: 36,
            color: "#AAAAAA",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginTop: 30,
            opacity: frame > 40 ? 1 : 0,
          }}
        >
          A journey through the cosmos
        </div>
      </AbsoluteFill>

      {/* Layer 3: Lower third */}
      <LowerThird
        title="The Observable Universe"
        subtitle="NASA / ESA Data"
        accent={ACCENT}
        delay={20}
      />

      {/* Layer 4: Word-by-word captions */}
      <Captions words={captionWords} accent={ACCENT} />
    </AbsoluteFill>
  );
};
