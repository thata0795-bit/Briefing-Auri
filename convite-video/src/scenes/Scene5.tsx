import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneOut, Title } from "../components";
import { C, FONTS } from "../theme";
import { Icon, ICONS } from "./Scene3";

const pad = (n: number) => String(n).padStart(2, "0");

// "Foto" ilustrada: cena noturna com luzes em bokeh, ícone desenhado e marcação REC
const MemoryFrame: React.FC<{ icon: keyof typeof ICONS; delay: number; seed: string; startSec: number }> = ({
  icon,
  delay,
  seed,
  startSec,
}) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - delay);
  const secs = startSec + Math.floor(t / 30);
  const blink = Math.floor(frame / 15) % 2 === 0;
  return (
    <div
      style={{
        position: "relative",
        width: 414,
        height: 470,
        overflow: "hidden",
        background: `radial-gradient(90% 80% at 50% 60%, ${C.card} 0%, ${C.ink} 55%, ${C.dark} 100%)`,
      }}
    >
      {new Array(14).fill(0).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const s = 18 + r("s") * 60;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: r("x") * 414 - s / 2,
              top: r("y") * 470 - s / 2 - t * (0.2 + r("v") * 0.5),
              width: s,
              height: s,
              borderRadius: "50%",
              background: i % 3 === 0 ? C.silver : "#FFFFFF",
              opacity: 0.08 + r("o") * 0.22 + Math.sin(t / 12 + r("p") * 6) * 0.06,
              filter: `blur(${2 + r("b") * 5}px)`,
            }}
          />
        );
      })}
      <Icon name={icon} x={92} y={110} size={230} delay={delay + 18} color={C.silverLight} strokeWidth={2} />
      <div
        style={{
          position: "absolute",
          left: 22,
          top: 20,
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: FONTS.mono,
          fontSize: 20,
          letterSpacing: "0.12em",
          color: C.silverLight,
        }}
      >
        <span style={{ width: 12, height: 12, borderRadius: 6, background: "#FFFFFF", opacity: blink ? 1 : 0.25 }} />
        REC 00:{pad(Math.floor(secs / 60))}:{pad(secs % 60)}
      </div>
      <div
        style={{
          position: "absolute",
          inset: 16,
          border: `1px solid rgba(227,231,237,0.25)`,
        }}
      />
    </div>
  );
};

const Polaroid: React.FC<{
  icon: keyof typeof ICONS;
  delay: number;
  x: number;
  y: number;
  r: number;
  caption: string;
  startSec: number;
}> = ({ icon, delay, x, y, r, caption, startSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 90, mass: 1.1 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 470,
        padding: "28px 28px 0",
        background: "#FFFFFF",
        boxShadow: "0 30px 70px rgba(8,20,48,0.28), 0 6px 14px rgba(8,20,48,0.12)",
        transform: `translateY(${interpolate(p, [0, 1], [-1700, 0])}px) rotate(${interpolate(p, [0, 1], [r * 4, r])}deg)`,
      }}
    >
      <MemoryFrame icon={icon} delay={delay} seed={caption} startSec={startSec} />
      <div
        style={{
          height: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONTS.mono,
          fontSize: 26,
          letterSpacing: "0.16em",
          color: C.ink,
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
        <Polaroid icon="balao" delay={18} x={80} y={790} r={-7} caption="a chegada" startSec={4} />
        <Polaroid icon="bolo" delay={46} x={530} y={830} r={6} caption="os parabéns" startSec={47} />
        <Polaroid icon="laco" delay={76} x={300} y={1010} r={-2} caption="as lembranças" startSec={112} />
      </SceneOut>
    </AbsoluteFill>
  );
};
