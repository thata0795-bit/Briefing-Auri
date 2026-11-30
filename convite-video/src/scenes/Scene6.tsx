import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Confetti, Mono, Title } from "../components";
import { C, FONTS } from "../theme";

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wipe = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const rule = spring({ frame: frame - 30, fps, config: { damping: 200 } });
  const btn = spring({ frame: frame - 52, fps, config: { damping: 14, stiffness: 130 } });
  // assinatura se escrevendo
  const sign = interpolate(frame, [78, 132], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => t * t * (3 - 2 * t),
  });
  const edge = sign * 120 - 10;
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 80% at 50% 40%, ${C.wine} 0%, ${C.wine} 45%, ${C.dark} 100%)`,
          clipPath: `inset(${interpolate(wipe, [0, 1], [100, 0])}% 0 0 0)`,
        }}
      >
        <Confetti count={28} speed={0.45} colors={[C.champagne, C.card, "#F3E6DA"]} seed="s6" delay={10} opacity={0.8} />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 120 }}>
          <Mono delay={10} size={28} color={C.champagne} style={{ letterSpacing: "0.3em", marginBottom: 48 }}>
            AURI · 2026
          </Mono>
          <Title lines={["Convites e vídeos", "*personalizados*"]} size={118} color={C.paper} delay={12} stagger={8} />
          <div style={{ height: 2, width: 420 * rule, background: C.champagne, margin: "56px 0 44px" }} />
          <Mono delay={36} size={40} color={C.paper}>
            Vagas para dezembro e janeiro
          </Mono>
          <div
            style={{
              marginTop: 60,
              padding: "28px 56px",
              borderRadius: 999,
              background: C.paper,
              color: C.wine,
              fontFamily: FONTS.mono,
              fontWeight: 500,
              fontSize: 36,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              opacity: interpolate(btn, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
              transform: `scale(${interpolate(btn, [0, 1], [0.8, 1])})`,
            }}
          >
            Envie uma mensagem →
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300 }}>
          <div
            style={{
              fontFamily: FONTS.script,
              fontSize: 210,
              color: C.champagne,
              lineHeight: 1,
              padding: "0 40px",
              WebkitMaskImage: `linear-gradient(90deg, #000 ${edge}%, transparent ${edge + 10}%)`,
              maskImage: `linear-gradient(90deg, #000 ${edge}%, transparent ${edge + 10}%)`,
            }}
          >
            Thauana
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
