import { useCurrentFrame, interpolate, Easing } from "remotion";

type Keyframe = {
  scale?: number;
  x?: number;
  y?: number;
  rotate?: number;
  blur?: number;
};

type Props = {
  from: Keyframe;
  to: Keyframe;
  durationInFrames: number;
  easing?: "linear" | "easeOut" | "easeInOut";
  children: React.ReactNode;
};

export const Camera: React.FC<Props> = ({
  from,
  to,
  durationInFrames,
  easing = "easeInOut",
  children,
}) => {
  const frame = useCurrentFrame();
  const easeFn =
    easing === "linear"
      ? Easing.linear
      : easing === "easeOut"
      ? Easing.out(Easing.cubic)
      : Easing.inOut(Easing.cubic);

  const t = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeFn,
  });

  const scale = interpolate(t, [0, 1], [from.scale ?? 1, to.scale ?? 1]);
  const x = interpolate(t, [0, 1], [from.x ?? 0, to.x ?? 0]);
  const y = interpolate(t, [0, 1], [from.y ?? 0, to.y ?? 0]);
  const rotate = interpolate(t, [0, 1], [from.rotate ?? 0, to.rotate ?? 0]);
  const blur = interpolate(t, [0, 1], [from.blur ?? 0, to.blur ?? 0]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${rotate}deg)`,
        filter: blur > 0.01 ? `blur(${blur}px)` : undefined,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};
