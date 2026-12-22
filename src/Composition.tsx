import {
  AbsoluteFill,
  Series,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";
import { Camera } from "./components/Camera";
import { OverlayStack, LightLeak } from "./components/Overlays";
import { Starfield } from "./components/Starfield";
import { ClipReveal, CircleMask } from "./components/MaskReveal";
import { SceneTransition } from "./components/SceneTransition";
import { KineticText } from "./components/KineticText";
import { LowerThird } from "./components/LowerThird";
import { CinematicBg } from "./components/CinematicBg";
import { inter, anton, mono } from "./fonts";

const SCENE_DURATION = 150;
const TRANSITION = 15;

// --- Scene 1: Intro (starfield + kinetic title) ---
const IntroScene: React.FC = () => (
  <AbsoluteFill>
    <Starfield density={220} drift={0.3} />
    <OverlayStack grain={0.06} vignette={0.7} />
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <KineticText
        text="THE UNIVERSE"
        fontSize={200}
        accent="#FF3B30"
        delay={10}
      />
      <div
        style={{
          fontFamily: mono,
          fontSize: 28,
          color: "#aaa",
          letterSpacing: "0.4em",
          textTransform: "uppercase",
          marginTop: 40,
        }}
      >
        A journey through the cosmos
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

// --- Scene 2: Chapter (camera pan + clip reveal + lower third) ---
const ChapterScene: React.FC = () => (
  <AbsoluteFill>
    <CinematicBg accent="#007AFF" />
    <Camera
      from={{ scale: 1.0, x: 0 }}
      to={{ scale: 1.15, x: -80 }}
      durationInFrames={SCENE_DURATION}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "0 160px",
        }}
      >
        <ClipReveal direction="left" duration={30}>
          <div
            style={{
              fontFamily: anton,
              fontSize: 180,
              color: "#fff",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            EVENT
            <br />
            HORIZON
          </div>
        </ClipReveal>
        <ClipReveal direction="left" delay={25} duration={30}>
          <div
            style={{
              fontFamily: inter,
              fontSize: 40,
              color: "#aaa",
              marginTop: 30,
              fontWeight: 600,
            }}
          >
            Where gravity wins over light
          </div>
        </ClipReveal>
      </AbsoluteFill>
    </Camera>
    <OverlayStack grain={0.07} vignette={0.55} />
    <LowerThird
      title="The Event Horizon"
      subtitle="Black Holes · 101"
      accent="#007AFF"
      delay={20}
    />
  </AbsoluteFill>
);

// --- Scene 3: Stat (counter + light leak) ---
const StatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const value = Math.floor(
    interpolate(frame, [15, 100], [0, 4000000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );
  const formatted = value
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return (
    <AbsoluteFill>
      <CinematicBg accent="#34C759" />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            fontFamily: mono,
            fontSize: 32,
            color: "#aaa",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          MASS
        </div>
        <div
          style={{
            fontFamily: anton,
            fontSize: 300,
            color: "#34C759",
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            textShadow: "0 0 80px #34C75966",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {formatted}
        </div>
        <div
          style={{
            fontFamily: inter,
            fontSize: 44,
            color: "#fff",
            fontWeight: 700,
            marginTop: 20,
          }}
        >
          Solar Masses
        </div>
      </AbsoluteFill>
      <OverlayStack grain={0.08} vignette={0.6} />
      <LightLeak color="#34C759" delay={15} duration={40} />
    </AbsoluteFill>
  );
};

// --- Scene 4: Outro (circle mask reveal) ---
const OutroScene: React.FC = () => (
  <AbsoluteFill>
    <Starfield density={150} drift={0.15} />
    <OverlayStack grain={0.08} vignette={0.75} />
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <CircleMask duration={30}>
        <div
          style={{
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "#FF3B30",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 100px #FF3B3088",
          }}
        >
          <div
            style={{
              fontFamily: anton,
              fontSize: 140,
              color: "#000",
              fontWeight: 900,
            }}
          >
            →
          </div>
        </div>
      </CircleMask>
      <div style={{ marginTop: 60 }}>
        <KineticText
          text="MORE SOON"
          fontSize={72}
          accent="#FF3B30"
          delay={30}
        />
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

export const SpaceVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <IntroScene />
        </Series.Sequence>
        <Series.Sequence
          durationInFrames={SCENE_DURATION}
          offset={-TRANSITION}
        >
          <SceneTransition type="zoom-blur" durationInFrames={TRANSITION}>
            <ChapterScene />
          </SceneTransition>
        </Series.Sequence>
        <Series.Sequence
          durationInFrames={SCENE_DURATION}
          offset={-TRANSITION}
        >
          <SceneTransition type="whip-pan" durationInFrames={TRANSITION}>
            <StatScene />
          </SceneTransition>
        </Series.Sequence>
        <Series.Sequence
          durationInFrames={SCENE_DURATION}
          offset={-TRANSITION}
        >
          <SceneTransition type="light-leak" durationInFrames={TRANSITION}>
            <OutroScene />
          </SceneTransition>
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
