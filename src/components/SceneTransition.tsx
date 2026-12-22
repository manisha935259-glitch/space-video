import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";

type Props = {
  type: "fade" | "zoom-blur" | "whip-pan" | "light-leak";
  durationInFrames: number;
  children: React.ReactNode;
};

export const SceneTransition: React.FC<Props> = ({
  type,
  durationInFrames,
  children,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  if (type === "fade") {
    return <AbsoluteFill style={{ opacity: p }}>{children}</AbsoluteFill>;
  }

  if (type === "zoom-blur") {
    const scale = interpolate(p, [0, 1], [1.4, 1]);
    const blur = interpolate(p, [0, 1], [24, 0]);
    return (
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          filter: `blur(${blur}px)`,
          opacity: p,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (type === "whip-pan") {
    const x = interpolate(p, [0, 1], [80, 0]);
    const blur = interpolate(p, [0, 1], [35, 0]);
    return (
      <AbsoluteFill
        style={{
          transform: `translateX(${x}%)`,
          filter: `blur(${blur}px)`,
          opacity: p,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  // light-leak
  const sceneOp = interpolate(p, [0, 0.5, 1], [0, 1, 1]);
  const leakOp = interpolate(p, [0, 0.3, 0.6, 1], [0, 0.6, 0.3, 0]);
  return (
    <>
      <AbsoluteFill style={{ opacity: sceneOp }}>{children}</AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #FFB347, transparent 60%)",
          opacity: leakOp,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />
    </>
  );
};
