import { useCurrentFrame, interpolate, Easing } from "remotion";

export const ClipReveal: React.FC<{
  delay?: number;
  duration?: number;
  direction?: "left" | "right" | "top" | "bottom";
  children: React.ReactNode;
}> = ({ delay = 0, duration = 25, direction = "left", children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + duration], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const clip =
    direction === "left"
      ? `inset(0 ${100 - p}% 0 0)`
      : direction === "right"
      ? `inset(0 0 0 ${100 - p}%)`
      : direction === "top"
      ? `inset(0 0 ${100 - p}% 0)`
      : `inset(${100 - p}% 0 0 0)`;

  return <div style={{ clipPath: clip }}>{children}</div>;
};

export const CircleMask: React.FC<{
  delay?: number;
  duration?: number;
  children: React.ReactNode;
}> = ({ delay = 0, duration = 30, children }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + duration], [0, 75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div style={{ clipPath: `circle(${p}% at 50% 50%)` }}>{children}</div>
  );
};
