import { AbsoluteFill, useCurrentFrame } from "remotion";

type Props = {
  accent?: string;
};

export const CinematicBg: React.FC<Props> = ({ accent = "#FF3B30" }) => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.15) % 360;

  return (
    <AbsoluteFill style={{ backgroundColor: "#050505" }}>
      {/* Main radial glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 30% 40%, ${accent}22, transparent 55%),
                       radial-gradient(circle at 70% 60%, ${accent}11, transparent 50%)`,
          transform: `rotate(${drift * 0.03}deg)`,
        }}
      />
      {/* Subtle vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      {/* Film grain (CSS noise) */}
      <AbsoluteFill
        style={{
          opacity: 0.08,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
          mixBlendMode: "overlay",
        }}
      />
    </AbsoluteFill>
  );
};
