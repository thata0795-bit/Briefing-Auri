import React from "react";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SceneOut, Title } from "../components";
import { C, FONTS } from "../theme";

const Polaroid: React.FC<{
  src: string;
  delay: number;
  x: number;
  y: number;
  r: number;
  caption: string;
}> = ({ src, delay, x, y, r, caption }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 90, mass: 1.1 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 560,
        padding: "28px 28px 0",
        background: "#FFFDF9",
        boxShadow: "0 30px 70px rgba(44,10,21,0.28), 0 6px 14px rgba(44,10,21,0.12)",
        transform: `translateY(${interpolate(p, [0, 1], [-1700, 0])}px) rotate(${interpolate(p, [0, 1], [r * 4, r])}deg)`,
      }}
    >
      <div style={{ width: 504, height: 600, overflow: "hidden", background: C.champagne }}>
        <Sequence from={delay} layout="none">
          <OffthreadVideo src={staticFile(src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      </div>
      <div
        style={{
          height: 120,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONTS.mono,
          fontSize: 28,
          letterSpacing: "0.16em",
          color: C.wine,
          textTransform: "uppercase",
        }}
      >
        {caption}
      </div>
    </div>
  );
};

export const Scene5: React.FC<{ duration: number }> = ({ duration }) => {
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <SceneOut duration={duration}>
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 280 }}>
          <Title lines={["E um vídeo para", "guardar depois que", "a festa *acaba*."]} size={100} />
        </AbsoluteFill>
        <Polaroid src="festa1.mp4" delay={22} x={110} y={790} r={-6} caption="o grande dia" />
        <Polaroid src="festa2.mp4" delay={62} x={400} y={880} r={5} caption="pra sempre" />
      </SceneOut>
    </AbsoluteFill>
  );
};
