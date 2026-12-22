import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { anton } from "../fonts";

type Props = {
  text: string;
  delay?: number;
  fontSize?: number;
  color?: string;
  accent?: string;
  mode?: "word" | "line";
};

export const KineticText: React.FC<Props> = ({
  text,
  delay = 0,
  fontSize = 140,
  color = "#FFFFFF",
  accent = "#FF3B30",
  mode = "word",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chunks = mode === "word" ? text.split(" ") : [text];

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: mode === "word" ? 18 : 0,
      }}
    >
      {chunks.map((chunk, i) => {
        const s = spring({
          frame: frame - delay - i * 4,
          fps,
          config: { damping: 14, stiffness: 180, mass: 0.8 },
        });

        const y = interpolate(s, [0, 1], [60, 0]);
        const opacity = interpolate(s, [0, 0.6], [0, 1], {
          extrapolateRight: "clamp",
        });
        const scale = interpolate(s, [0, 1], [0.85, 1]);

        return (
          <span
            key={i}
            style={{
              fontFamily: anton,
              fontSize,
              color,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              transform: `translateY(${y}px) scale(${scale})`,
              opacity,
              display: "inline-block",
              textShadow: `0 0 40px ${accent}44`,
            }}
          >
            {chunk}
          </span>
        );
      })}
    </div>
  );
};
