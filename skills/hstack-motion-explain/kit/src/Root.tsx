import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, staticFile } from "remotion";
import { Film } from "./Film";
import { C, FONT, TOTAL } from "./stage";

const Whole = () => (
  <AbsoluteFill style={{ fontFamily: FONT, color: C.ink, background: C.sun }}>
    <Film />
    <Audio src={staticFile("voice.wav")} volume={1.25} />
    <Audio src={staticFile("sound.wav")} />
  </AbsoluteFill>
);
export const Root = () => <Composition id="Film" component={Whole} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />;
