import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => {
  const frame = useCurrentFrame();
  const offset = (frame * 37) % 200;
  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
        backgroundPosition: `${offset}px ${offset}px`,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    />
  );
};

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.6 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at center, transparent 35%, rgba(0,0,0,${strength}) 100%)`,
      pointerEvents: "none",
    }}
  />
);

export const LightLeak: React.FC<{
  color?: string;
  delay?: number;
  duration?: number;
}> = ({ color = "#FF6B35", delay = 0, duration = 40 }) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  const opacity = interpolate(
    local,
    [0, 8, duration - 10, duration],
    [0, 0.5, 0.35, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const x = interpolate(local, [0, duration], [-20, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity: Math.max(0, opacity),
        background: `radial-gradient(circle at ${x}% 50%, ${color}aa, transparent 55%)`,
        mixBlendMode: "screen",
      }}
    />
  );
};

export const OverlayStack: React.FC<{
  grain?: number;
  vignette?: number;
}> = ({ grain = 0.07, vignette = 0.6 }) => (
  <>
    <Vignette strength={vignette} />
    <Grain opacity={grain} />
  </>
);
