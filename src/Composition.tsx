import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const SpaceVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "white",
          fontSize: 140,
          fontFamily: "Inter, sans-serif",
          fontWeight: 900,
          opacity,
        }}
      >
        Hello Space
      </h1>
    </AbsoluteFill>
  );
};
