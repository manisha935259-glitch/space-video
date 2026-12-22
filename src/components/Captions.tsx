import { useCurrentFrame, useVideoConfig } from "remotion";
import { inter } from "../fonts";

export type CaptionWord = {
  text: string;
  startMs: number;
  endMs: number;
};

type Props = {
  words: CaptionWord[];
  accent?: string;
};

export const Captions: React.FC<Props> = ({ words, accent = "#FF3B30" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 10,
        padding: "0 120px",
      }}
    >
      {words.map((w, i) => {
        const isActive = timeMs >= w.startMs && timeMs <= w.endMs;
        const isPast = timeMs > w.endMs;

        return (
          <span
            key={i}
            style={{
              fontFamily: inter,
              fontSize: 44,
              fontWeight: 800,
              color: isActive ? accent : isPast ? "#FFFFFF" : "#666666",
              opacity: isActive ? 1 : isPast ? 0.9 : 0.35,
              transform: isActive ? "scale(1.08)" : "scale(1)",
              display: "inline-block",
              textShadow: "0 2px 12px rgba(0,0,0,0.8)",
              backgroundColor: isActive ? "rgba(0,0,0,0.6)" : "transparent",
              padding: "6px 10px",
              borderRadius: 8,
              transition: "none",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
