import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { SceneOut, Title } from "../components";
import { C } from "../theme";

const star = (cx: number, cy: number, R: number, r: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? R : r;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return `M ${pts.join(" L ")} Z`;
};

export const ICONS: Record<string, string[]> = {
  balao: [
    "M50 8 C73 8 84 28 80 47 C76 63 62 74 50 74 C38 74 24 63 20 47 C16 28 27 8 50 8 Z",
    "M37 24 C32 30 30 37 31 44",
    "M45 74 L50 81 L55 74",
    "M50 81 C42 88 58 94 50 104",
  ],
  bolo: [
    "M20 56 L80 56 L80 92 L20 92 Z",
    "M20 68 C27 76 33 60 40 68 C47 76 53 60 60 68 C67 76 73 60 80 68",
    "M12 92 L88 92",
    "M35 56 L35 40 M50 56 L50 40 M65 56 L65 40",
    "M35 34 C31 30 34 25 35 22 C36 25 39 30 35 34 Z M50 34 C46 30 49 25 50 22 C51 25 54 30 50 34 Z M65 34 C61 30 64 25 65 22 C66 25 69 30 65 34 Z",
  ],
  laco: [
    "M50 48 C40 32 12 26 12 44 C12 62 40 60 50 48 C60 60 88 62 88 44 C88 26 60 32 50 48 Z",
    "M50 44 C54 44 55 52 50 52 C45 52 46 44 50 44 Z",
    "M47 52 L34 84 L40 80 L44 86 L50 54",
    "M53 52 L66 84 L60 80 L56 86 L50 54",
  ],
  estrelas: [
    star(42, 48, 30, 12.5),
    "M78 12 C79 20 82 23 90 24 C82 25 79 28 78 36 C77 28 74 25 66 24 C74 23 77 20 78 12 Z",
    "M80 74 C81 79 83 81 88 82 C83 83 81 85 80 90 C79 85 77 83 72 82 C77 81 79 79 80 74 Z",
  ],
  brilho: ["M50 10 C53 40 60 47 90 50 C60 53 53 60 50 90 C47 60 40 53 10 50 C40 47 47 40 50 10 Z"],
};

export const Icon: React.FC<{
  name: keyof typeof ICONS;
  x: number;
  y: number;
  size: number;
  delay: number;
  rotate?: number;
  color?: string;
  strokeWidth?: number;
}> = ({ name, x, y, size, delay, rotate = 0, color = C.ink, strokeWidth = 2.2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const paths = ICONS[name];
  const appear = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const bob = Math.sin((frame + delay * 3) / 26) * 8;
  return (
    <svg
      viewBox="-4 -4 108 112"
      width={size}
      height={size * 1.04}
      style={{
        position: "absolute",
        left: x,
        top: y,
        overflow: "visible",
        transform: `translateY(${bob}px) rotate(${rotate}deg) scale(${interpolate(appear, [0, 1], [0.9, 1])})`,
      }}
    >
      {paths.map((d, i) => {
        const start = delay + i * 9;
        const p = interpolate(frame, [start, start + 34], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
        const { strokeDasharray, strokeDashoffset } = evolvePath(p, d);
        return (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            opacity={p > 0 ? 1 : 0}
          />
        );
      })}
    </svg>
  );
};

export const Scene3: React.FC<{ duration: number }> = ({ duration }) => {
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <SceneOut duration={duration}>
        <Icon name="balao" x={90} y={300} size={250} delay={8} rotate={-8} />
        <Icon name="estrelas" x={720} y={290} size={260} delay={20} />
        <Icon name="brilho" x={560} y={520} size={90} delay={44} />
        <Icon name="laco" x={90} y={1290} size={290} delay={32} rotate={-6} />
        <Icon name="bolo" x={700} y={1260} size={290} delay={26} />
        <Icon name="brilho" x={420} y={1480} size={70} delay={56} />
        <Icon name="brilho" x={130} y={640} size={60} delay={62} />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <Title lines={["Meses", "escolhendo", "cada *detalhe*."]} size={136} delay={4} stagger={7} />
        </AbsoluteFill>
      </SceneOut>
    </AbsoluteFill>
  );
};
