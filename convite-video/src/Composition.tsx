import { AbsoluteFill, Composition, Sequence } from "remotion";
import { Scene1 } from "./scenes/Scene1";
import { Scene2 } from "./scenes/Scene2";
import { Scene3 } from "./scenes/Scene3";
import { Scene4 } from "./scenes/Scene4";
import { Scene5 } from "./scenes/Scene5";
import { Scene6 } from "./scenes/Scene6";
import { C, FPS } from "./theme";

const s = (sec: number) => Math.round(sec * FPS);
const SCENES = [
  { from: 0, to: 3 },
  { from: 3, to: 7 },
  { from: 7, to: 13 },
  { from: 13, to: 19 },
  { from: 19, to: 25 },
  { from: 25, to: 30 },
];

export const MyComposition = () => {
  return (
    <Composition
      id="ConviteFesta"
      component={ConviteFesta}
      durationInFrames={s(30)}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

export const ConviteFesta: React.FC = () => {
  const d = SCENES.map(({ from, to }) => ({ from: s(from), dur: s(to - from) }));
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <Sequence from={d[0].from} durationInFrames={d[0].dur} name="1 · Festa dura 4h">
        <Scene1 />
      </Sequence>
      <Sequence from={d[1].from} durationInFrames={d[1].dur} name="2 · Anuncia o sonho">
        <Scene2 duration={d[1].dur} />
      </Sequence>
      <Sequence from={d[2].from} durationInFrames={d[2].dur} name="3 · Cada detalhe">
        <Scene3 duration={d[2].dur} />
      </Sequence>
      <Sequence from={d[3].from} durationInFrames={d[3].dur} name="4 · Feito só para essa festa">
        <Scene4 duration={d[3].dur} />
      </Sequence>
      <Sequence from={d[4].from} durationInFrames={d[4].dur} name="5 · Vídeo para guardar">
        <Scene5 duration={d[4].dur} />
      </Sequence>
      <Sequence from={d[5].from} durationInFrames={d[5].dur} name="6 · CTA">
        <Scene6 />
      </Sequence>
    </AbsoluteFill>
  );
};
