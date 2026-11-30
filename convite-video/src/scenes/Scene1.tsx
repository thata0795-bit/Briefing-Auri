import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Mono } from "../components";
import { C, FONTS } from "../theme";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hit = spring({ frame, fps, config: { damping: 13, stiffness: 170, mass: 0.9 } });
  const scale = interpolate(hit, [0, 1], [1.9, 1]);
  const blur = interpolate(frame, [0, 8], [12, 0], { extrapolateRight: "clamp" });
  const line2 = spring({ frame: frame - 7, fps, config: { damping: 14, stiffness: 160 } });
  const rule = spring({ frame: frame - 22, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ background: C.paper, justifyContent: "center", alignItems: "center" }}>
      <div style={{ textAlign: "center", color: C.wine, fontFamily: FONTS.serif, textTransform: "uppercase" }}>
        <div
          style={{
            fontSize: 150,
            lineHeight: 0.9,
            transform: `scale(${scale})`,
            filter: `blur(${blur}px)`,
            opacity: interpolate(frame, [0, 4], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          A festa dura
        </div>
        <div
          style={{
            fontSize: 250,
            lineHeight: 0.92,
            fontStyle: "italic",
            transform: `scale(${interpolate(line2, [0, 1], [1.6, 1])})`,
            opacity: interpolate(frame, [7, 11], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          4 horas.
        </div>
        <div
          style={{
            height: 2,
            width: 520 * rule,
            background: C.wine,
            margin: "56px auto 48px",
          }}
        />
        <Mono delay={26} size={40} style={{ textTransform: "none" }}>
          O convite chega 1 mês antes.
        </Mono>
      </div>
    </AbsoluteFill>
  );
};
