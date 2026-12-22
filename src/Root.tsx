import { Composition } from "remotion";
import { SpaceVideo } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SpaceVideo"
      component={SpaceVideo}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
