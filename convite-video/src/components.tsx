import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONTS, SMOOTH } from "./theme";

// Linha com *itálico* marcado por asteriscos
const renderLine = (line: string) =>
  line.split("*").map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} style={{ fontStyle: "italic" }}>
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );

export const Title: React.FC<{
  lines: string[];
  size: number;
  color?: string;
  delay?: number;
  stagger?: number;
  align?: "center" | "left";
  lineHeight?: number;
}> = ({ lines, size, color = C.wine, delay = 0, stagger = 6, align = "center", lineHeight = 0.95 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        fontFamily: FONTS.serif,
        fontSize: size,
        lineHeight,
        color,
        textAlign: align,
        textTransform: "uppercase",
        letterSpacing: "-0.01em",
      }}
    >
      {lines.map((line, i) => {
        const p = spring({ frame: frame - delay - i * stagger, fps, config: SMOOTH, durationInFrames: 28 });
        return (
          <div key={i} style={{ overflow: "hidden", paddingTop: size * 0.22, marginTop: -size * 0.22, paddingBottom: size * 0.08 }}>
            <div
              style={{
                transform: `translateY(${interpolate(p, [0, 1], [size * 1.05, 0])}px)`,
                opacity: interpolate(p, [0, 0.4, 1], [0, 1, 1]),
              }}
            >
              {renderLine(line)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Mono: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, size = 34, color = C.wine, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: SMOOTH, durationInFrames: 24 });
  return (
    <div
      style={{
        fontFamily: FONTS.mono,
        fontSize: size,
        color,
        letterSpacing: "0.02em",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Fade de saída nos últimos frames da cena
export const SceneOut: React.FC<{ duration: number; frames?: number; children: React.ReactNode }> = ({
  duration,
  frames = 8,
  children,
}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [duration - frames, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

// Confetes discretos, determinísticos
export const Confetti: React.FC<{
  count?: number;
  colors?: string[];
  seed?: string;
  speed?: number;
  delay?: number;
  opacity?: number;
}> = ({ count = 40, colors = [C.wine, C.champagne], seed = "c", speed = 1, delay = 0, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = Math.max(0, frame - delay);
  const fadeIn = interpolate(frame - delay, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: fadeIn * opacity }}>
      {new Array(count).fill(0).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const x0 = r("x") * width;
        const v = (1.6 + r("v") * 2.2) * speed;
        const y = -60 - r("y") * height * 0.9 + t * v;
        const sway = Math.sin(t / (18 + r("s") * 20) + r("p") * 6) * (14 + r("a") * 26);
        const rot = r("r") * 360 + t * (r("rs") - 0.5) * 8;
        const flip = Math.cos(t / (10 + r("f") * 10) + r("p") * 3);
        const isCircle = r("shape") < 0.3;
        const w = isCircle ? 12 : 9 + r("w") * 8;
        const h = isCircle ? 12 : 18 + r("h") * 12;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x0 + sway,
              top: y,
              width: w,
              height: h,
              borderRadius: isCircle ? "50%" : 2,
              background: colors[i % colors.length],
              transform: `rotate(${rot}deg) scaleX(${flip})`,
              opacity: 0.85,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
