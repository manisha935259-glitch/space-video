import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { inter, mono } from "../fonts";

type Props = {
  title: string;
  subtitle?: string;
  accent?: string;
  delay?: number;
};

export const LowerThird: React.FC<Props> = ({
  title,
  subtitle,
  accent = "#FF3B30",
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const inStart = delay;
  const inEnd = delay + 0.5 * fps;
  const outStart = delay + 3.5 * fps;
  const outEnd = delay + 4 * fps;

  const opacity = interpolate(
    frame,
    [inStart, inEnd, outStart, outEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const slideX = interpolate(frame, [inStart, inEnd], [-60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [inStart + 10, inEnd + 15], [0, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        bottom: 140,
        opacity,
        transform: `translateX(${slideX}px)`,
      }}
    >
      <div
        style={{
          width: lineWidth,
          height: 8,
          background: accent,
          marginBottom: 18,
          borderRadius: 4,
          boxShadow: `0 0 24px ${accent}88`,
        }}
      />
      <div
        style={{
          fontFamily: inter,
          fontSize: 64,
          fontWeight: 800,
          color: "#FFFFFF",
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            fontFamily: mono,
            fontSize: 28,
            color: "#AAAAAA",
            marginTop: 10,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
