import { AbsoluteFill, useCurrentFrame, random } from "remotion";
import { useMemo } from "react";

export const Starfield: React.FC<{
  density?: number;
  drift?: number;
}> = ({ density = 180, drift = 0.2 }) => {
  const frame = useCurrentFrame();

  const stars = useMemo(
    () =>
      Array.from({ length: density }, (_, i) => ({
        x: random(`star-x-${i}`) * 100,
        y: random(`star-y-${i}`) * 100,
        size: random(`star-s-${i}`) * 2 + 0.6,
        depth: random(`star-d-${i}`),
        phase: random(`star-p-${i}`) * Math.PI * 2,
      })),
    [density]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {stars.map((s, i) => {
        const twinkle = 0.4 + Math.sin(frame * 0.04 + s.phase) * 0.3;
        const parallaxX = frame * drift * s.depth * 0.2;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `calc(${s.x}% + ${parallaxX}px)`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              borderRadius: "50%",
              background: "#fff",
              opacity: twinkle * (0.3 + s.depth * 0.7),
              boxShadow: s.depth > 0.7 ? `0 0 ${s.size * 3}px #fff` : undefined,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
