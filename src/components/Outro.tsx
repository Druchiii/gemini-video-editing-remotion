import React from 'react';
import {
  Arm,
  Box,
  DustPuff,
  GEM_BLUE,
  GEM_PINK,
  GEM_PURPLE,
  GOLD,
  GeminiSprite,
  INK,
  Label,
  SparkBurst,
  Star,
} from './Drawing';
import {Sticker} from './Editor';
import {
  beatPulse,
  impact,
  lerp,
  progress,
  progressOut,
  seed,
  springPop,
} from '../timeline';

/** Hand-drawn Thumbs-Up icon. */
const ThumbIcon = ({x, y, active}: {x: number; y: number; active: boolean}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
    <rect x="-15" y="-2" width="8" height="16" rx="2" fill={active ? '#fff3f7' : '#f1ede4'} />
    <path
      d="M-7 0 L-1 -12 Q3 -15 4 -9 L3 -3 H12 Q16 -3 15 2 L13 11 Q12 14 8 14 H-7 Z"
      fill={active ? '#ff6f96' : '#ffffff'}
    />
  </g>
);

/** Hand-drawn Bookmark Star icon. */
const StarBtnIcon = ({x, y, active}: {x: number; y: number; active: boolean}) => (
  <path
    transform={`translate(${x} ${y})`}
    d="M0 -14 L4.2 -4.6 L14.4 -3.4 L6.8 3.6 L8.8 13.8 L0 8.8 L-8.8 13.8 L-6.8 3.6 L-14.4 -3.4 L-4.2 -4.6 Z"
    fill={active ? GOLD : '#ffffff'}
    stroke={INK}
    strokeWidth="2.1"
    strokeLinejoin="round"
  />
);

/** Hand-drawn Plus Follow icon. */
const PlusIcon = ({x, y, active}: {x: number; y: number; active: boolean}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx="0" cy="0" r="13" fill={active ? GEM_BLUE : '#ffffff'} stroke={INK} strokeWidth="2.1" />
    <path d="M-6 0 H6 M0 -6 V6" stroke={active ? '#ffffff' : INK} strokeWidth="2.8" strokeLinecap="round" />
  </g>
);

export const OutroOverlay = ({outroFrame}: {outroFrame: number}) => {
  const ot = outroFrame / 30; // 0.0 -> 3.0s
  const beat = beatPulse(ot, 0.5, 0.04);

  // Smooth hop from main ending position (966, 478, s=1.2) -> hero left-center (198, 265, s=2.05)
  const hop = progressOut(ot, 0.12, 0.68);
  const hx = lerp(966, 198, hop);
  const hy = lerp(478, 268, hop) - Math.sin(hop * Math.PI) * 145 - (ot > 0.72 ? beat * 11 : 0);
  const hs = lerp(1.2, 2.08, hop);
  const landImp = impact(ot, 0.68, 0.28);
  const hsx = 1 + landImp * 0.24 + (ot > 0.72 ? beat * 0.06 : 0);
  const hsy = 1 - landImp * 0.2 - (ot > 0.72 ? beat * 0.05 : 0);
  const waving = ot >= 0.72;

  // Staggered CTA pops
  const titlePop = springPop(ot, 0.62, 0.28, 1.8);
  const btnPops = [
    springPop(ot, 0.92, 0.25, 1.9),
    springPop(ot, 1.12, 0.25, 1.9),
    springPop(ot, 1.32, 0.25, 1.9),
  ];
  const btnActiveAt = [1.18, 1.38, 1.58];
  const commentPop = springPop(ot, 1.62, 0.28, 1.5);

  return (
    <g>
      {/* Subtle aura ring behind hero 哈基米 */}
      {ot >= 0.55 && (
        <circle
          cx={302}
          cy={352}
          r={138 + beat * 10}
          fill="#eef3ff"
          stroke={GEM_BLUE}
          strokeWidth="2.5"
          strokeDasharray="8 8"
          opacity={progressOut(ot, 0.55, 0.9) * 0.75}
        />
      )}

      {/* Landing dust puff */}
      {ot >= 0.68 && ot < 1.12 && <DustPuff x={302} y={445} p={(ot - 0.68) / 0.44} scale={1.7} />}

      {/* Waving arm & sparkle scaled harmoniously with hero 2.08x 哈基米 */}
      {waving && (
        <>
          <g transform="translate(352 356) scale(1.42) translate(-352 -356)">
            <Arm x1={352} y1={356} x2={410 + Math.sin(ot * 14) * 8} y2={294} />
          </g>
          <Star x={462} y={258} r={11 + beat * 3.5} fill={GOLD} />
        </>
      )}

      {/* Hero winking 哈基米 with sunglasses */}
      <GeminiSprite
        x={hx}
        y={hy}
        s={hs}
        t={30 + ot}
        glasses
        glassesPos="brow"
        mood={ot >= 0.72 ? 'wink' : 'happy'}
        armActive={waving}
        sx={hsx}
        sy={hsy}
        rotate={ot >= 0.72 ? Math.sin(ot * 5) * 3 : -8 * Math.sin(hop * Math.PI)}
      />

      {/* Right-hand interactive social CTA layout */}
      {titlePop > 0 && (
        <g>
          <Sticker
            x={826}
            y={246}
            text="这波哈基米拿捏了吗？"
            size={54}
            fill={GOLD}
            rotate={-1.5}
            scale={titlePop}
          />
          <path
            d="M555 278 Q825 256 1098 276"
            fill="none"
            stroke="url(#gemini-underline-wide)"
            strokeWidth="7"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - progressOut(ot, 0.76, 1.15)}
          />
        </g>
      )}

      {/* 3 Staggered Hand-Drawn Social Action Buttons: 点赞 / 收藏 / 关注 */}
      {[
        {label: '点赞', cx: 640, activeFill: '#ffe5ee', activeStroke: '#e85b86'},
        {label: '收藏', cx: 826, activeFill: '#fff4cf', activeStroke: '#d6a42a'},
        {label: '关注', cx: 1012, activeFill: '#e3ecff', activeStroke: GEM_BLUE},
      ].map((btn, i) => {
        const pop = btnPops[i];
        if (pop <= 0) return null;
        const active = ot >= btnActiveAt[i];
        const clickBounce = 1 + impact(ot, btnActiveAt[i], 0.28) * 0.22;
        const burstP = active && ot < btnActiveAt[i] + 0.42 ? (ot - btnActiveAt[i]) / 0.42 : 0;
        return (
          <g key={btn.label}>
            <g transform={`translate(${btn.cx} 376) scale(${pop * clickBounce})`}>
              <Box
                x={-76}
                y={-36}
                w={152}
                h={72}
                r={18}
                fill={active ? btn.activeFill : '#fffef8'}
                stroke={active ? btn.activeStroke : INK}
                sw={active ? 3 : 2.4}
              />
              {i === 0 ? (
                <ThumbIcon x={-36} y={0} active={active} />
              ) : i === 1 ? (
                <StarBtnIcon x={-36} y={0} active={active} />
              ) : (
                <PlusIcon x={-36} y={0} active={active} />
              )}
              <Label
                x={20}
                y={10}
                size={28}
                fill={active ? INK : '#5e5b52'}
                anchor="middle"
                weight={700}
              >
                {btn.label}
              </Label>
            </g>
            {burstP > 0 && (
              <SparkBurst
                x={btn.cx}
                y={376}
                p={burstP}
                radius={64}
                colors={i === 0 ? ['#ff6f96', GOLD, '#ffffff'] : i === 1 ? [GOLD, '#ffbe55', '#ffffff'] : [GEM_BLUE, GEM_PURPLE, GOLD]}
              />
            )}
          </g>
        );
      })}

      {/* Comment Engagement Pill */}
      {commentPop > 0 && (
        <g transform={`translate(826 494) scale(${commentPop})`}>
          <Box x={-292} y={-28} w={584} h={56} r={28} fill="#fffef8" stroke={INK} sw={2.3} />
          <Star x={-258} y={0} r={8.5} fill="url(#gemini-body)" />
          <Label x={8} y={9} size={24} fill={INK} anchor="middle" weight={700}>
            评论区聊聊：小克 vs 哈基米，你打几分？
          </Label>
        </g>
      )}

      {/* Ongoing Festive Gemini Confetti */}
      <g opacity={progress(ot, 0.1, 0.45)}>
        {Array.from({length: 34}, (_, i) => {
          const x = 60 + seed(i + 920) * 1160;
          const y = (((ot + 4) * (32 + seed(i + 610) * 48) + seed(i + 920) * 600) % 740) - 25;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={4 + seed(i) * 5}
              height="5"
              transform={`rotate(${(ot + 4) * 65 + i * 25} ${x} ${y})`}
              fill={[GEM_BLUE, GEM_PURPLE, GOLD, GEM_PINK, '#7ebdb3'][i % 5]}
              stroke={INK}
              strokeWidth=".7"
            />
          );
        })}
      </g>
    </g>
  );
};
