import React, {useEffect, useState} from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender} from 'remotion';
import {Art, ArtDefs} from './Artwork';
import {
  Box,
  GEM_BLUE,
  GEM_PINK,
  GEM_PURPLE,
  GOLD,
  GeminiSprite,
  INK,
  Label,
  PAPER,
  Star,
  TEAL,
  TelekinesisBeam,
} from './Drawing';
import {seed} from '../timeline';

/** Compact hand-drawn Claude mascot silhouette for the "小克" contrast badge on the cover. */
const MiniClaude = ({x, y, s = 1}: {x: number; y: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="2.4" strokeLinejoin="round">
    <path d="M12 57 L13 82 L22 83 L23 59 M27 59 L28 84 L38 83 L38 59 M68 59 L69 83 L78 83 L79 59 M82 58 L83 81 L91 81 L92 56" fill="#c96f58" />
    <path d="M0 26 H-10 V38 H0 M100 26 H110 V38 H100" fill="#c96f58" />
    <path d="M0 0 Q47 -3 100 0 L101 63 Q49 65 0 63Z" fill="#c96f58" />
    <path d="M29 29 Q34 17 40 29 M62 29 Q68 17 74 29" fill="none" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="25" cy="38" rx="7" ry="3.5" fill="#e88792" stroke="none" opacity=".7" />
    <ellipse cx="78" cy="38" rx="7" ry="3.5" fill="#e88792" stroke="none" opacity=".7" />
    <g transform="translate(23 -7) rotate(-4)">
      <path d="M0 0 H63 L57 12 H42 L32 4 L25 12 H8Z" fill={INK} />
      <path d="M11 3 l-5 5 m10 -5 l-5 5 m33 -5 l-5 5 m10 -5 l-5 5" stroke="#faf6e9" strokeWidth="1.5" />
    </g>
  </g>
);

const CoverSticker = ({
  x,
  y,
  text,
  size,
  fill,
  rotate = 0,
  shadow = INK,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  fill: string;
  rotate?: number;
  shadow?: string;
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <Label
      x={6}
      y={9}
      size={size}
      anchor="start"
      fill={shadow}
      stroke={shadow}
      strokeWidth={18}
      strokeLinejoin="round"
      weight={700}
    >
      {text}
    </Label>
    <Label
      x={0}
      y={0}
      size={size}
      anchor="start"
      fill={fill}
      stroke={INK}
      strokeWidth={12}
      paintOrder="stroke"
      strokeLinejoin="round"
      weight={700}
    >
      {text}
    </Label>
  </g>
);

export const Cover = () => {
  const [fontHandle] = useState(() => delayRender('等待手写字体'));
  useEffect(() => {
    document.fonts.load('20px Wenkai').then(() => continueRender(fontHandle)).catch(cancelRender);
  }, [fontHandle]);

  return (
    <AbsoluteFill style={{backgroundColor: PAPER}}>
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1280 720"
        xmlns="http://www.w3.org/2000/svg"
        style={{width: '100%', height: '100%', fontFamily: 'Wenkai, cursive'}}
      >
        <ArtDefs />
        <defs>
          <radialGradient id="cover-hero-glow" cx="76%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#8baeff" stopOpacity=".42" />
            <stop offset="52%" stopColor="#b992f5" stopOpacity=".22" />
            <stop offset="100%" stopColor={PAPER} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cover-warm-glow" cx="24%" cy="78%" r="40%">
            <stop offset="0%" stopColor="#f5c96e" stopOpacity=".28" />
            <stop offset="100%" stopColor={PAPER} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cover-pill-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4f8bf4" />
            <stop offset="55%" stopColor="#866ce8" />
            <stop offset="100%" stopColor="#cf78c8" />
          </linearGradient>
          <clipPath id="cover-phone-clip">
            <rect x="11" y="11" width="188" height="292" rx="19" />
          </clipPath>
        </defs>

        {/* 1. Tactile Paper Backdrop + High-Contrast Dual Lighting Glow */}
        <rect width="1280" height="720" fill={PAPER} />
        <rect width="1280" height="720" fill="url(#cover-hero-glow)" />
        <rect width="1280" height="720" fill="url(#cover-warm-glow)" />

        {/* Subtle hand-drawn timeline ruler & waveform watermark at bottom for instant video-editing context */}
        <g opacity=".17">
          <path d="M0 578 H1280" stroke={INK} strokeWidth="2.5" />
          {Array.from({length: 52}, (_, i) => (
            <path key={i} d={`M${i * 25} 578 v${i % 4 === 0 ? -24 : -10}`} stroke={INK} strokeWidth="1.8" />
          ))}
          <rect x="0" y="616" width="1280" height="58" fill="#dfd9f2" />
          {Array.from({length: 140}, (_, i) => {
            const h = 10 + seed(i + 44) * 34;
            return <path key={i} d={`M${8 + i * 9.2} ${645 - h / 2} v${h}`} stroke={GEM_PURPLE} strokeWidth="3" />;
          })}
        </g>

        {/* Dynamic comic speed rays radiating behind Hero 哈基米 (right focal point 955, 385) */}
        <g opacity=".28">
          {Array.from({length: 18}, (_, i) => {
            const ang = (i / 18) * Math.PI * 2 + 0.08;
            const r1 = 175 + (i % 2) * 30;
            const r2 = 620;
            return (
              <line
                key={i}
                x1={955 + Math.cos(ang) * r1}
                y1={385 + Math.sin(ang) * r1}
                x2={955 + Math.cos(ang) * r2}
                y2={385 + Math.sin(ang) * r2}
                stroke={i % 3 === 0 ? GEM_BLUE : i % 3 === 1 ? GEM_PURPLE : GOLD}
                strokeWidth={i % 2 === 0 ? 5.5 : 3}
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* 2. Contrast Rival Mini-Card (Top-Center-Right: 小克 Opus, zero overlap with VS!) */}
        <g transform="translate(672 52) rotate(-7)">
          <Box x={-10} y={-8} w={204} h={164} r={14} fill="#fffdf6" sw={3} />
          <path d="M58 -18 H126 L124 4 H56 Z" fill={GOLD} opacity=".82" />
          <MiniClaude x={42} y={24} s={1.02} />
          <rect x="20" y="114" width="144" height="30" rx="15" fill="#fdebe6" stroke={INK} strokeWidth="2" />
          <Label x={92} y={136} size={20} fill="#b54d38" anchor="middle" weight={700}>
            小克 · Opus
          </Label>
        </g>

        {/* Bold VS Badge cleanly positioned in the open gap between 小克 & 哈基米 */}
        <g transform="translate(886 210) rotate(8)">
          <circle cx="0" cy="0" r="32" fill={GOLD} stroke={INK} strokeWidth="3.5" />
          <Label x={0} y={10} size={28} fill={INK} anchor="middle" weight={700}>
            VS
          </Label>
        </g>

        {/* 3. Mini Live Phone Showcase (Far-Right, completely unobstructed '拿捏了!'!) */}
        <g transform="translate(1134 398) rotate(7) scale(0.84) translate(-105 -157)">
          <Box x={0} y={0} w={210} h={314} r={26} fill="#2b2929" sw={3.4} />
          <rect x="5" y="4" width="200" height="305" rx="24" fill="#373437" stroke="#6a6155" strokeWidth="1.2" />
          <g clipPath="url(#cover-phone-clip)">
            <svg x="11" y="11" width="188" height="292" viewBox="0 0 200 300" preserveAspectRatio="none">
              <Art kind="disco" t={28.8} punch={0.55} flash={0.75} beat={0.8} />
              <g transform="translate(99 112) rotate(-6)">
                <Label x={2} y={4} size={36} anchor="middle" fill={INK} stroke={INK} strokeWidth={8} strokeLinejoin="round" weight={700}>
                  拿捏了!
                </Label>
                <Label x={0} y={0} size={36} anchor="middle" fill={GOLD} stroke={INK} strokeWidth={4.5} paintOrder="stroke" strokeLinejoin="round" weight={700}>
                  拿捏了!
                </Label>
              </g>
            </svg>
          </g>
          <rect x="85" y="17" width="39" height="11" rx="5.5" fill="#242324" />
        </g>

        {/* Gemini Sparkle Telekinesis visibly arching in open air from Hero 哈基米 to the Phone! */}
        <TelekinesisBeam x1={962} y1={352} x2={1062} y2={266} t={2.4} />

        {/* 4. HERO SUBJECT: Giant High-Impact 哈基米 (clear breathing room on both sides!) */}
        <g transform="translate(866 436) scale(1.52)" opacity=".88">
          {[
            {dx: -84, dy: 28, r: -14, c: GEM_BLUE},
            {dx: -42, dy: -62, r: -6, c: GEM_PURPLE},
            {dx: 48, dy: -66, r: 8, c: GEM_PINK},
            {dx: 88, dy: 24, r: 15, c: GEM_BLUE},
            {dx: 0, dy: -88, r: 2, c: '#74a8ff'},
          ].map((f, i) => (
            <path
              key={i}
              transform={`translate(${f.dx} ${f.dy}) rotate(${f.r})`}
              d="M0 24 C-18 18 -20 -6 -6 -18 C-7 -8 -1 -6 1 -14 C4 -26 14 -28 10 -12 C20 -4 18 20 0 24 Z"
              fill={f.c}
              stroke={INK}
              strokeWidth="2.1"
              opacity=".75"
            />
          ))}
        </g>

        <GeminiSprite
          x={708}
          y={316}
          s={2.88}
          t={2.4}
          mood="wink"
          glasses
          glassesPos="brow"
          pointDir="up-right"
          rotate={-6}
        />

        {/* 5. ULTRA-READABLE BIG TYPOGRAPHY BLOCK (Left 52%, generous margin before 哈基米!) */}
        <g transform="translate(56 78)">
          <Box x={0} y={0} w={332} h={58} r={29} fill="#2d2e3d" stroke={INK} sw={3} />
          <Star x={36} y={29} r={12} fill={GOLD} />
          <Label x={182} y={39} size={30} fill="#ffffff" anchor="middle" weight={700}>
            AI 写代码剪视频
          </Label>
        </g>

        <CoverSticker x={52} y={272} text="小克能做？" size={108} fill="#ffffff" rotate={-2} shadow="#3b3d52" />
        <CoverSticker x={48} y={416} text="哈基米也行!" size={114} fill="#ffd24c" rotate={-1.5} shadow={INK} />

        <path
          d="M56 464 Q332 436 628 458"
          fill="none"
          stroke="url(#cover-pill-grad)"
          strokeWidth="12"
          strokeLinecap="round"
        />

        <g transform="translate(56 516)">
          <Box x={0} y={0} w={482} h={74} r={37} fill="url(#cover-pill-grad)" stroke={INK} sw={3.2} />
          <Label x={241} y={49} size={36} fill="#ffffff" anchor="middle" weight={700}>
            Gemini 4 · 30秒出片 ✦
          </Label>
        </g>

        {/* 6. Festive Confetti & High-Contrast Sparkles (Framing edges, never covering face or text!) */}
        {[
          [540, 92, 14, GOLD],
          [1198, 96, 15, GOLD],
          [1192, 622, 13, '#9dc2ff'],
          [682, 578, 12, GEM_PINK],
          [60, 646, 11, TEAL],
        ].map(([sx, sy, sr, col], i) => (
          <Star key={i} x={sx as number} y={sy as number} r={sr as number} fill={col as string} />
        ))}
        {Array.from({length: 20}, (_, i) => {
          const x = 40 + seed(i + 510) * 1200;
          const y = i < 10 ? 18 + seed(i + 620) * 65 : 620 + seed(i + 730) * 80;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={7 + seed(i) * 7}
              height="7"
              transform={`rotate(${i * 37} ${x} ${y})`}
              fill={[GEM_BLUE, GEM_PURPLE, GOLD, GEM_PINK, TEAL][i % 5]}
              stroke={INK}
              strokeWidth="1.2"
            />
          );
        })}

        {/* Signature tactile paper grain */}
        <rect width="1280" height="720" fill="url(#paper-grain)" pointerEvents="none" opacity=".52" />
      </svg>
    </AbsoluteFill>
  );
};
