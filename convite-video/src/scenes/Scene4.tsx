import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneOut, Title } from "../components";
import { C, FONTS } from "../theme";

const TAGS = [
  { t: "Tema", x: 70, y: 820, r: -7, filled: true },
  { t: "Cores", x: 700, y: 900, r: 5, filled: false },
  { t: "Nomes", x: 60, y: 1330, r: 4, filled: false },
  { t: "História", x: 590, y: 1470, r: -5, filled: true },
];

const Pill: React.FC<(typeof TAGS)[number] & { delay: number }> = ({ t, x, y, r, filled, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 13, stiffness: 140 } });
  const sway = Math.sin((frame - delay) / 30) * 1.2;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        padding: "26px 52px",
        borderRadius: 999,
        background: filled ? C.card : C.paper,
        border: `3px solid ${C.card}`,
        color: filled ? C.paper : C.ink,
        fontFamily: FONTS.mono,
        fontWeight: 500,
        fontSize: 46,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        boxShadow: "0 18px 40px rgba(8,20,48,0.18)",
        opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
        transform: `translateY(${interpolate(p, [0, 1], [-60, 0])}px) rotate(${interpolate(p, [0, 1], [r * 3, r]) + sway}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
      }}
    >
      {t}
    </div>
  );
};

const InviteCard: React.FC<{ src: string; p: number; x: number; y: number; r: number }> = ({ src, p, x, y, r }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 420,
      height: 747,
      borderRadius: 18,
      overflow: "hidden",
      border: `6px solid ${C.paper}`,
      boxShadow: "0 40px 80px rgba(8,20,48,0.28)",
      opacity: p,
      transform: `translateY(${interpolate(p, [0, 1], [90, 0])}px) rotate(${interpolate(p, [0, 1], [r * 2, r])}deg)`,
    }}
  >
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </div>
);

export const Scene4: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card = spring({ frame: frame - 8, fps, config: { damping: 200 }, durationInFrames: 40 });
  const card2 = spring({ frame: frame - 18, fps, config: { damping: 200 }, durationInFrames: 40 });
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <SceneOut duration={duration}>
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 280 }}>
          <Title lines={["Merece um convite", "feito *só* para", "essa festa."]} size={108} />
        </AbsoluteFill>
        <InviteCard src="convite-miguel.jpg" p={card} x={120} y={760} r={-7} />
        <InviteCard src="convite-rafael.jpg" p={card2} x={540} y={800} r={6} />
        {TAGS.map((tag, i) => (
          <Pill key={tag.t} {...tag} delay={34 + i * 16} />
        ))}
      </SceneOut>
    </AbsoluteFill>
  );
};
