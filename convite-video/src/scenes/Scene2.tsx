import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Confetti, SceneOut, Title } from "../components";
import { C } from "../theme";

export const Scene2: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame: frame - 14, fps, config: { damping: 22, stiffness: 70, mass: 1.1 } });
  const y = interpolate(rise, [0, 1], [1300, 0]);
  const tilt = interpolate(rise, [0, 1], [6, 0]);
  const float = Math.sin(frame / 22) * 6;
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <Confetti count={34} speed={0.55} seed="s2" delay={10} />
      <SceneOut duration={duration}>
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 290 }}>
          <Title lines={["É ele que anuncia", "o *sonho*."]} size={112} />
        </AbsoluteFill>
        <AbsoluteFill style={{ alignItems: "center", top: 600 }}>
          <div
            style={{
              width: 500,
              height: 1030,
              borderRadius: 78,
              background: C.dark,
              padding: 18,
              boxShadow: "0 50px 90px rgba(8,20,48,0.28), 0 10px 24px rgba(8,20,48,0.18)",
              transform: `translateY(${y + float}px) rotate(${tilt}deg)`,
              position: "relative",
            }}
          >
            <div style={{ width: "100%", height: "100%", borderRadius: 62, overflow: "hidden", background: C.paper }}>
              <Sequence from={14} layout="none">
                <OffthreadVideo src={staticFile("convite-isis.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </Sequence>
            </div>
            <div
              style={{
                position: "absolute",
                top: 36,
                left: "50%",
                transform: "translateX(-50%)",
                width: 130,
                height: 36,
                borderRadius: 20,
                background: C.dark,
              }}
            />
          </div>
        </AbsoluteFill>
      </SceneOut>
    </AbsoluteFill>
  );
};
