import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneOut, Title } from "../components";
import { C, FONTS } from "../theme";

const TAGS = [
  { t: "Tema", x: 90, y: 860, r: -7, filled: true },
  { t: "Cores", x: 640, y: 1010, r: 5, filled: false },
  { t: "Nomes", x: 120, y: 1220, r: 4, filled: false },
  { t: "História", x: 560, y: 1400, r: -5, filled: true },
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
        color: filled ? C.paper : C.wine,
        fontFamily: FONTS.mono,
        fontWeight: 500,
        fontSize: 46,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        boxShadow: "0 18px 40px rgba(44,10,21,0.18)",
        opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
        transform: `translateY(${interpolate(p, [0, 1], [-60, 0])}px) rotate(${interpolate(p, [0, 1], [r * 3, r]) + sway}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
      }}
    >
      {t}
    </div>
  );
};

export const Scene4: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card = spring({ frame: frame - 10, fps, config: { damping: 200 }, durationInFrames: 40 });
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <SceneOut duration={duration}>
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 280 }}>
          <Title lines={["Merece um convite", "feito *só* para", "essa festa."]} size={108} />
        </AbsoluteFill>
        <AbsoluteFill style={{ alignItems: "center", top: 720 }}>
          <div
            style={{
              width: 470,
              height: 836,
              borderRadius: 14,
              overflow: "hidden",
              boxShadow: "0 40px 80px rgba(44,10,21,0.25)",
              opacity: card,
              transform: `translateY(${interpolate(card, [0, 1], [80, 0])}px) rotate(${interpolate(card, [0, 1], [-4, 2])}deg)`,
            }}
          >
            <Img src={staticFile("convite2.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </AbsoluteFill>
        {TAGS.map((tag, i) => (
          <Pill key={tag.t} {...tag} delay={34 + i * 16} />
        ))}
      </SceneOut>
    </AbsoluteFill>
  );
};
