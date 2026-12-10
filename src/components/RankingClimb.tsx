import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  COMPETITOR_ENTRIES,
  HERO_ENTRY,
  type RankingClimbProps,
} from "../data/leaderboard";
import { LabLogo } from "./LabLogo";
import { LeaderboardHeader } from "./LeaderboardHeader";

const SANS =
  '-apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif';
const MONO =
  '"SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, "Courier New", monospace';

const CARD_WIDTH = 1080;
const HEADER_HEIGHT = 58 + 168 + 54 + 64; // 344px
const ROW_HEIGHT = 76;
const TOTAL_ROWS = 11;
const CARD_PADDING_BOTTOM = 36;
const CARD_HEIGHT = HEADER_HEIGHT + TOTAL_ROWS * ROW_HEIGHT + CARD_PADDING_BOTTOM; // 1216px

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export const RankingClimb: React.FC<RankingClimbProps> = ({
  title,
  dateLabel,
  votesLabel,
  labsLabel,
  heroLab,
  heroModel,
  heroScore,
  heroCi,
  targetRankIndex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // 1. HERO CLIMB PROGRESS (frames 12 -> 152)
  // Fast surge past bottom ranks, dramatic suspenseful ease-out near Rank 2
  // =========================================================================
  const climbT = interpolate(frame, [12, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3.15),
  });

  // Hero starts at slot index 10 (Rank 11, below DeepSeek) and climbs to targetRankIndex (1 -> Rank 2)
  const startRowIndex = TOTAL_ROWS - 1; // 10
  const heroRowFloat = interpolate(
    climbT,
    [0, 1],
    [startRowIndex, targetRankIndex]
  );

  // =========================================================================
  // 2. HERO LIFT & LOCK-IN SETTLE (frames 154 -> 178)
  // Elevated during climb, settles into slot #2 with a crisp spring beat
  // =========================================================================
  const settleSpring = spring({
    frame: Math.max(0, frame - 158),
    fps,
    config: { damping: 16, stiffness: 210, mass: 0.9 },
  });

  const liftAmount =
    frame < 158
      ? interpolate(frame, [0, 16], [0.7, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(settleSpring, [0, 1], [1, 0]);

  // Brief optical focus-rack / impact beat right as Alibaba locks into #2 (frames 159-170)
  const lockFocusPulse =
    Math.sin(
      interpolate(frame, [159, 171], [0, Math.PI], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    ) *
    (frame >= 159 && frame <= 171 ? 1 : 0);

  // Green score progress bar under 1496 ±10 grows across the climb
  const greenBarProgress = interpolate(frame, [26, 154], [0.12, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // =========================================================================
  // 3. CAMERA CHOREOGRAPHY (Entrance -> Tracking -> Lock-in -> Pull-back -> Hold)
  // =========================================================================
  // Entrance sweep-in from top-left (frames 0 -> 26)
  const enterT = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Pull-back & flatten to full hero card (frames 174 -> 226)
  const pullbackT = interpolate(frame, [174, 226], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // During the climb, camera gradually settles from dramatic close-up to wider tilt
  const climbCamT = interpolate(frame, [20, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Camera scale: starts zoomed in (1.78 -> 1.48), pulls back to 1.00
  const climbScale = interpolate(climbCamT, [0, 1], [1.78, 1.46]);
  const scale =
    interpolate(pullbackT, [0, 1], [climbScale, 1.0]) -
    lockFocusPulse * 0.035;

  // 3D rotations: tilted dynamically during climb, completely flat (0) at end
  const climbRotX = interpolate(climbCamT, [0, 1], [20, 9]);
  const climbRotY = interpolate(climbCamT, [0, 1], [6, 2.5]);
  const climbRotZ = interpolate(climbCamT, [0, 1], [-14.5, -5.2]);

  const rotateX = interpolate(pullbackT, [0, 1], [climbRotX, 0]);
  const rotateY = interpolate(pullbackT, [0, 1], [climbRotY, 0]);
  const rotateZ = interpolate(pullbackT, [0, 1], [climbRotZ, 0]);

  // Camera horizontal pan: keeps Alibaba logo/name comfortably on left-third and 1496 + green bar on right-third
  const climbPanX = interpolate(climbCamT, [0, 0.45, 1], [190, 130, 95]);
  const panX =
    interpolate(pullbackT, [0, 1], [climbPanX, 0]) +
    interpolate(enterT, [0, 1], [-120, 0]);

  // Camera vertical pan: tracks the climbing Alibaba row near vertical center of viewport,
  // then centers the whole card nicely in the 1920px frame
  const heroCenterYInCard =
    HEADER_HEIGHT + (heroRowFloat + 0.5) * ROW_HEIGHT;
  const cardCenterY = CARD_HEIGHT / 2;
  // Offset needed to bring hero row to card center
  const trackOffsetY = (cardCenterY - heroCenterYInCard) * 0.96;

  // Entrance starts with card off-top so frame 0 shows clean warm studio backdrop
  const entranceOffsetY = interpolate(enterT, [0, 1], [-1220, 0]);
  const panY =
    interpolate(pullbackT, [0, 1], [trackOffsetY, -55]) + entranceOffsetY;

  // =========================================================================
  // 4. OPTICAL DEPTH-OF-FIELD BLUR (Tilt-shift focused on Alibaba row)
  // =========================================================================
  // Strong blur during entrance & climb, smoothly fades to 0 on pull-back
  const entranceBlur = interpolate(enterT, [0, 0.7, 1], [14, 2.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dofStrength = interpolate(pullbackT, [0, 0.82], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const getRowBlur = (rowSlot: number) => {
    const dist = Math.abs(rowSlot - heroRowFloat);
    const dof = Math.max(0, dist - 1.15) * 1.45 * dofStrength;
    return dof + entranceBlur * 0.45 + lockFocusPulse * 2.6;
  };

  const navBlurPx = Math.max(0, (heroRowFloat + 3.5) * 1.15) * dofStrength + lockFocusPulse * 2.2;
  const heroHeaderBlurPx = Math.max(0, (heroRowFloat + 2.4) * 1.05) * dofStrength + lockFocusPulse * 2.2;
  const filterBlurPx = Math.max(0, (heroRowFloat + 1.4) * 0.9) * dofStrength + lockFocusPulse * 2.0;
  const tableHeaderBlurPx = Math.max(0, (heroRowFloat + 0.3) * 0.65) * dofStrength + lockFocusPulse * 1.6;

  // Displayed rank for Alibaba as it climbs (11 -> 2)
  const heroDisplayRank = Math.round(heroRowFloat) + 1;

  // Hero card elevation styling
  const heroScale = 1 + liftAmount * 0.032;
  const heroLiftY = -liftAmount * 6;
  const heroShadowOpacity = 0.09 + liftAmount * 0.14;
  const heroGreenGlowOpacity = 0.14 + liftAmount * 0.12;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 48%, #fafaf7 0%, #eae9e2 46%, #d0cfc6 82%, #bab8ae 100%)",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 3D Perspective Stage */}
      <div
        style={{
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          perspective: 1400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: CARD_WIDTH,
            height: CARD_HEIGHT,
            backgroundColor: "#fbfbfa",
            borderRadius: interpolate(pullbackT, [0, 1], [6, 4]),
            boxShadow:
              "0 36px 90px rgba(40, 38, 30, 0.16), 0 8px 24px rgba(40, 38, 30, 0.08)",
            transform: `translate3d(${panX.toFixed(2)}px, ${panY.toFixed(2)}px, 0px) scale(${scale.toFixed(4)}) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`,
            transformStyle: "preserve-3d",
            position: "relative",
            overflow: "visible",
          }}
        >
          {/* Header + Nav + Filter + Column Headers */}
          <LeaderboardHeader
            title={title}
            dateLabel={dateLabel}
            votesLabel={votesLabel}
            labsLabel={labsLabel}
            navBlurPx={navBlurPx}
            heroBlurPx={heroHeaderBlurPx}
            filterBlurPx={filterBlurPx}
            tableHeaderBlurPx={tableHeaderBlurPx}
          />

          {/* Table Rows Container */}
          <div
            style={{
              position: "relative",
              height: TOTAL_ROWS * ROW_HEIGHT,
              width: CARD_WIDTH,
            }}
          >
            {/* Competitor Rows (10 rows that smoothly slide down as Alibaba overtakes them) */}
            {COMPETITOR_ENTRIES.map((entry, idx) => {
              // Each competitor starts at slot idx (0..9).
              // When heroRowFloat passes above idx + 0.5, this competitor smoothly shifts down to idx + 1.
              const shiftProgress = smoothstep(idx + 0.65, idx - 0.15, heroRowFloat);
              const currentSlot = idx + shiftProgress;
              const yPos = currentSlot * ROW_HEIGHT;
              const displayRank = idx + (shiftProgress > 0.5 ? 2 : 1);
              const blurPx = getRowBlur(currentSlot);

              return (
                <div
                  key={entry.id}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: CARD_WIDTH,
                    height: ROW_HEIGHT,
                    transform: `translate3d(0, ${yPos.toFixed(2)}px, 0)`,
                    display: "flex",
                    alignItems: "center",
                    borderBottom: "1px solid #f0efe9",
                    backgroundColor: "#fbfbfa",
                    fontFamily: SANS,
                    filter:
                      blurPx > 0.08 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
                  }}
                >
                  {/* Lab Rank */}
                  <div
                    style={{
                      width: 152,
                      textAlign: "center",
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#222220",
                    }}
                  >
                    {displayRank}
                  </div>

                  {/* Lab Icon + Name + Model */}
                  <div
                    style={{
                      width: 372,
                      paddingLeft: 16,
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <LabLogo logo={entry.logo} size={22} />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: MONO,
                          fontSize: 18,
                          fontWeight: 500,
                          color: "#1e1e1c",
                          lineHeight: 1.2,
                        }}
                      >
                        {entry.lab}
                      </div>
                      <div
                        style={{
                          fontFamily: SANS,
                          fontSize: 13,
                          color: "#62615b",
                          lineHeight: 1.2,
                        }}
                      >
                        {entry.model}
                      </div>
                    </div>
                  </div>

                  {/* Model Score */}
                  <div
                    style={{
                      width: 240,
                      display: "flex",
                      alignItems: "baseline",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 17.5,
                        fontWeight: 500,
                        color: "#222220",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {entry.score}
                    </span>
                    <span
                      style={{
                        fontSize: 12.5,
                        color: "#7c7b75",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      ±{entry.ci}
                    </span>
                  </div>

                  {/* Model Rank */}
                  <div
                    style={{
                      width: 152,
                      textAlign: "center",
                      fontSize: 17,
                      fontWeight: 400,
                      color: "#282826",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {entry.modelRank}
                  </div>

                  {/* Rank Spread */}
                  <div
                    style={{
                      width: 164,
                      textAlign: "center",
                      fontSize: 15.5,
                      color: "#3d3d39",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {entry.rankSpread}
                  </div>
                </div>
              );
            })}

            {/* HERO FLOATING ROW: Alibaba (qwen3.8-max) */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 6,
                width: CARD_WIDTH - 12,
                height: ROW_HEIGHT + 2,
                transform: `translate3d(0, ${(heroRowFloat * ROW_HEIGHT + heroLiftY).toFixed(2)}px, 0) scale(${heroScale.toFixed(4)})`,
                transformOrigin: "center center",
                zIndex: 20,
                display: "flex",
                alignItems: "center",
                borderRadius: 10,
                background:
                  "linear-gradient(90deg, #effdf4 0%, #f5fef8 48%, #edfdf3 100%)",
                border: "1.5px solid rgba(110, 231, 155, 0.72)",
                boxShadow: `0 ${Math.round(10 + liftAmount * 14)}px ${Math.round(24 + liftAmount * 22)}px rgba(22, 163, 74, ${heroGreenGlowOpacity.toFixed(3)}), 0 ${Math.round(4 + liftAmount * 8)}px ${Math.round(10 + liftAmount * 12)}px rgba(0, 0, 0, ${heroShadowOpacity.toFixed(3)})`,
                fontFamily: SANS,
                filter:
                  entranceBlur + lockFocusPulse * 2.0 > 0.1
                    ? `blur(${(entranceBlur * 0.55 + lockFocusPulse * 2.0).toFixed(2)}px)`
                    : undefined,
              }}
            >
              {/* Lab Rank */}
              <div
                style={{
                  width: 146,
                  textAlign: "center",
                  fontSize: 19,
                  fontWeight: 800,
                  color: "#18181b",
                }}
              >
                {heroDisplayRank}
              </div>

              {/* Lab Icon + Name + Model */}
              <div
                style={{
                  width: 372,
                  paddingLeft: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <LabLogo logo={HERO_ENTRY.logo} size={24} />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <div
                    style={{
                      fontFamily: MONO,
                      fontSize: 19.5,
                      fontWeight: 600,
                      color: "#141413",
                      lineHeight: 1.2,
                    }}
                  >
                    {heroLab}
                  </div>
                  <div
                    style={{
                      fontFamily: SANS,
                      fontSize: 13.5,
                      color: "#4b5550",
                      lineHeight: 1.2,
                    }}
                  >
                    {heroModel}
                  </div>
                </div>
              </div>

              {/* Model Score + Animated Green Progress Bar */}
              <div
                style={{
                  width: 240,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 5,
                  paddingTop: 4,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                  }}
                >
                  <span
                    style={{
                      fontSize: 19,
                      fontWeight: 800,
                      color: "#141413",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {heroScore}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      color: "#6b726e",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    ±{heroCi}
                  </span>
                  <span
                    style={{
                      fontSize: 12.5,
                      color: "#8a918d",
                      lineHeight: 1,
                    }}
                  >
                    ⓘ
                  </span>
                </div>

                {/* Animated Green Bar */}
                <div
                  style={{
                    width: 204,
                    height: 5.5,
                    borderRadius: 999,
                    overflow: "visible",
                  }}
                >
                  <div
                    style={{
                      width: `${(greenBarProgress * 100).toFixed(2)}%`,
                      height: "100%",
                      borderRadius: 999,
                      background:
                        "linear-gradient(90deg, #16a34a 0%, #22c55e 55%, #6ee79b 100%)",
                      boxShadow: "0 0 12px rgba(34, 197, 94, 0.55)",
                    }}
                  />
                </div>
              </div>

              {/* Model Rank */}
              <div
                style={{
                  width: 152,
                  textAlign: "center",
                  fontSize: 17.5,
                  fontWeight: 500,
                  color: "#1e1e1c",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {HERO_ENTRY.modelRank}
              </div>

              {/* Rank Spread */}
              <div
                style={{
                  width: 158,
                  textAlign: "center",
                  fontSize: 15.5,
                  color: "#363632",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {HERO_ENTRY.rankSpread}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Warm Studio Vignette Overlay */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(255,255,255,0) 52%, rgba(90, 86, 74, 0.14) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
