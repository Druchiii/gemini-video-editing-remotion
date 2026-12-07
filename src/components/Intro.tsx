import React from 'react';
import {AbsoluteFill, Video, staticFile} from 'remotion';
import {ArtDefs} from './Artwork';
import {
  Box,
  DustPuff,
  GEM_BLUE,
  GEM_PINK,
  GEM_PURPLE,
  GOLD,
  GeminiSprite,
  Heart,
  INK,
  Label,
  Mood,
  PAPER,
  SparkBurst,
  Star,
} from './Drawing';
import {Sticker} from './Editor';
import {
  beatPulse,
  clamp,
  easeIn,
  impact,
  lerp,
  progress,
  progressOut,
  seed,
  springPop,
} from '../timeline';

/** Animated pure-vector mini Claude ending preview shown inside the tablet when no external claudeSrc MP4 is supplied. */
const VectorClaudePreview = ({t}: {t: number}) => {
  const ct = Math.min(t, 3.0);
  const hop = -Math.abs(Math.sin(ct * 10)) * 7;
  const sway = Math.sin(ct * 10) * 6;
  const noteChars = Math.floor(progress(ct, 0.2, 1.5) * 8);
  const opusChars = Math.floor(progress(ct, 1.1, 2.2) * 9);
  return (
    <svg x="308" y="138" width="820" height="461" viewBox="0 0 820 461">
      <defs>
        <clipPath id="mini-claude-screen">
          <rect x="336" y="64" width="152" height="260" rx="16" />
        </clipPath>
      </defs>
      <rect width="820" height="461" fill="#f6f3e9" />
      {/* Dimmed editor background hint */}
      <g opacity=".28">
        <Box x={14} y={10} w={792} h={30} fill="#fcfaf4" r={8} sw={1.6} />
        <Label x={78} y={30} size={14}>
          小克剪辑_最终版_打死不改(3).mp4
        </Label>
        <Box x={14} y={268} w={792} h={182} fill="#faf8f0" r={8} sw={1.6} />
        <rect x="46" y="318" width="520" height="42" rx="4" fill="#d8d2e8" />
        <rect x="46" y="372" width="680" height="28" rx="4" fill="#ebe7f5" />
      </g>

      {/* Left lined note card: 30 秒剪完，Opus 5.5 — 小克 收工 */}
      <g transform="rotate(-1.5 160 220)">
        <Box x={38} y={102} w={248} h={218} fill="#fffefa" r={8} sw={2} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M50 ${146 + i * 32} H272`} stroke="#e6e3db" strokeWidth="1" />
        ))}
        <path d="M128 96 H194 L193 112 H126 Z" fill={GOLD} opacity=".78" />
        <Label x={56} y={156} size={23} fill="#666760">
          {'30 秒剪完，'.slice(0, noteChars)}
        </Label>
        <Label x={58} y={226} size={42} fill="#282925" fontStyle="italic">
          {'Opus 5.5'.slice(0, opusChars)}
        </Label>
        <path
          d="M54 244 Q162 230 264 242"
          fill="none"
          stroke="#cd7864"
          strokeWidth="4.2"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - progress(ct, 1.7, 2.4)}
        />
        <Label x={118} y={292} size={20} fill="#78786e" opacity={progress(ct, 2.1, 2.6)}>
          — 小克 收工
        </Label>
      </g>

      {/* Center phone with dancing coral-red mini Claude */}
      <g>
        <Box x={326} y={54} w={172} h={280} r={22} fill="#2b2929" sw={2.6} />
        <g clipPath="url(#mini-claude-screen)">
          <rect x="336" y="64" width="152" height="260" fill="#7767ad" />
          <path d="M412 88 L336 226 L388 226 Z M412 88 L434 226 L488 226 Z" fill="#c7b8f5" opacity=".25" />
          <rect x="336" y="232" width="152" height="92" fill="#242e51" />
          <circle cx="412" cy="96" r="14" fill="#e2e8fa" stroke={INK} strokeWidth="1.8" />
          <g transform={`translate(378 ${196 + hop}) scale(.68) rotate(${sway} 50 35)`} stroke={INK} strokeWidth="2.4" strokeLinejoin="round">
            <path d="M12 57 L13 82 L22 83 L23 59 M27 59 L28 84 L38 83 L38 59 M68 59 L69 83 L78 83 L79 59 M82 58 L83 81 L91 81 L92 56" fill="#c96f58" />
            <path d="M0 24 L-16 -2 M100 24 L116 -4" stroke={INK} strokeWidth="10" strokeLinecap="round" />
            <path d="M0 24 L-16 -2 M100 24 L116 -4" stroke="#c96f58" strokeWidth="6" strokeLinecap="round" />
            <path d="M0 0 Q47 -3 100 0 L101 63 Q49 65 0 63Z" fill="#c96f58" />
            <path d="M29 29 Q34 17 40 29 M62 29 Q68 17 74 29" fill="none" strokeWidth="3.5" strokeLinecap="round" />
          </g>
          <Sticker x={412} y={156} text="拿捏了!" size={28} rotate={-5} />
          <Heart x={470} y={150} s={0.55} fill="#ff6c94" />
          <Label x={470} y={168} size={9} fill="white" anchor="middle" weight={700}>
            10.2w
          </Label>
          <Label x={346} y={300} size={11} fill="white" weight={700}>
            @小克 · Opus 5.5
          </Label>
        </g>
        <rect x="394" y="68" width="36" height="8" rx="4" fill="#242324" />
      </g>

      {/* Bottom-right mini Claude with cool shades waving */}
      <g transform={`translate(612 ${286 + Math.sin(ct * 8) * 3}) scale(.86)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <path d="M12 57 L13 82 L22 83 L23 59 M27 59 L28 84 L38 83 L38 59 M68 59 L69 83 L78 83 L79 59 M82 58 L83 81 L91 81 L92 56" fill="#c96f58" />
        <path d="M98 28 L120 -6" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <path d="M98 28 L120 -6" stroke="#c96f58" strokeWidth="6" strokeLinecap="round" />
        <path d="M0 0 Q47 -3 100 0 L101 63 Q49 65 0 63Z" fill="#c96f58" />
        <path d="M29 29 Q34 17 40 29 M62 29 Q68 17 74 29" fill="none" strokeWidth="3.5" strokeLinecap="round" />
        <g transform="translate(23 -7) rotate(-4)">
          <path d="M0 0 H63 L57 12 H42 L32 4 L25 12 H8Z" fill={INK} />
        </g>
      </g>

      {/* Mini confetti inside preview */}
      {Array.from({length: 16}, (_, i) => {
        const cx = 120 + seed(i + 300) * 640;
        const cy = ((ct * 48 + seed(i + 400) * 420) % 440);
        return (
          <rect
            key={i}
            x={cx}
            y={cy}
            width="5"
            height="4"
            transform={`rotate(${ct * 60 + i * 25} ${cx} ${cy})`}
            fill={['#e5c667', '#94b5ab', '#b4a7d0', '#df978b'][i % 4]}
            stroke={INK}
            strokeWidth=".6"
          />
        );
      })}
    </svg>
  );
};

/** Crisp hand-drawn flame icon (no OS emoji dependency). */
const FlameIcon = ({x, y, s = 1}: {x: number; y: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="2" strokeLinejoin="round">
    <path d="M0 10 C-10 10 -12 -2 -4 -8 C-5 -3 -2 -2 -1 -5 C1 -12 7 -14 5 -6 C11 -3 11 10 0 10 Z" fill="#ff7448" />
    <path d="M0 9 C-5 9 -6 2 -1 -1 C1 2 4 1 3 -3 C7 0 6 9 0 9 Z" fill={GOLD} stroke="none" />
  </g>
);

/** Animated hand-drawn Gemini aura flames behind 哈基米 when fired up! */
const AuraFlames = ({x, y, t, scale = 1}: {x: number; y: number; t: number; scale?: number}) => {
  if (scale <= 0.02) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity=".88">
      {[
        {dx: -84, dy: 28, r: -14, c: GEM_BLUE, ph: 0},
        {dx: -42, dy: -56, r: -6, c: GEM_PURPLE, ph: 1.4},
        {dx: 46, dy: -62, r: 8, c: GEM_PINK, ph: 2.6},
        {dx: 88, dy: 24, r: 15, c: GEM_BLUE, ph: 3.9},
        {dx: 0, dy: -84, r: 2, c: '#74a8ff', ph: 5.1},
      ].map((f, i) => {
        const w = 1 + Math.sin(t * 18 + f.ph) * 0.14;
        const h = 1 + Math.cos(t * 16 + f.ph) * 0.18;
        return (
          <path
            key={i}
            transform={`translate(${f.dx} ${f.dy}) rotate(${f.r}) scale(${w} ${h})`}
            d="M0 24 C-18 18 -20 -6 -6 -18 C-7 -8 -1 -6 1 -14 C4 -26 14 -28 10 -12 C20 -4 18 20 0 24 Z"
            fill={f.c}
            stroke={INK}
            strokeWidth="2.2"
            opacity=".72"
          />
        );
      })}
    </g>
  );
};

export const Intro = ({frame, claudeSrc}: {frame: number; claudeSrc?: string}) => {
  const t = frame / 30; // 0.0 -> 6.0s
  const beat = t >= 3.0 ? beatPulse(t - 3.0, 0.5, 0.02) : 0;

  // Screen shake on challenge pop (3.55s) and slam (5.02s)
  const shake1 = impact(t, 3.55, 0.25) * 9;
  const shake2 = impact(t, 5.02, 0.28) * 14;
  const sdx = Math.sin(t * 72) * (shake1 + shake2);
  const sdy = Math.cos(t * 88) * (shake1 + shake2) * 0.7;

  // Player card geometry in 1280x720 logical coordinates:
  // Outer card: (286, 84, 864, 548), inner 16:9 video: (308, 134, 820, 461)
  const playerPop = springPop(t, 0.0, 0.3, 1.45);
  const shrinkP = progressOut(t, 3.0, 3.52);
  const playerExit = progress(t, 4.78, 5.08);
  const playerScale = playerPop * lerp(1, 0.43, shrinkP);
  const playerTx = lerp(0, -346, shrinkP);
  const playerTy = lerp(0, -162, shrinkP) - easeIn(playerExit) * 160;
  const playerRot = lerp(0, -5.5, shrinkP);
  const playerOp = clamp(playerPop) * lerp(1, 0.46, shrinkP) * (1 - playerExit);

  // Player transform origin in logical coords: center of player card (718, 358)
  const pCx = 718;
  const pCy = 358;
  const cssPlayerTransform = `translate(${(playerTx / 1280) * 100}%, ${(playerTy / 720) * 100}%) scale(${playerScale}) rotate(${playerRot}deg)`;
  const svgPlayerTransform = `translate(${pCx + playerTx} ${pCy + playerTy}) scale(${playerScale}) rotate(${playerRot}) translate(${-pCx} ${-pCy})`;

  // 哈基米 acting choreography across 0..6s
  const hopToCenter = progressOut(t, 3.02, 3.45);
  const slamLeap = t >= 4.78 && t < 5.22 ? Math.sin(progress(t, 4.78, 5.02) * Math.PI) : 0;
  const slamImp = impact(t, 5.02, 0.28);
  const rushOut = progress(t, 5.52, 5.95);

  let hx = lerp(82, 208, hopToCenter);
  let hy = lerp(455, 368, hopToCenter) - Math.sin(hopToCenter * Math.PI) * 95 - slamLeap * 62;
  let hs = lerp(1.36, 1.88, hopToCenter);
  let hsx = 1;
  let hsy = 1;
  let hrot = lerp(6, -3, hopToCenter);

  if (t < 0.35) {
    const enter = springPop(t, 0.06, 0.28, 1.6);
    hy = lerp(740, 455, clamp(enter));
    hsx = 1 + (1 - clamp(enter)) * 0.15;
    hsy = 1 - (1 - clamp(enter)) * 0.12;
  } else if (t < 3.02) {
    // Watching Claude's video enthusiastically
    hy += Math.sin(t * 6.5) * 4;
    hrot = t < 2.15 ? 6 + Math.sin(t * 4) * 3 : lerp(6, -2, progress(t, 2.15, 2.7));
  } else if (t < 3.72) {
    const land = impact(t, 3.45, 0.24);
    hsx = 1 + land * 0.24;
    hsy = 1 - land * 0.2;
  } else if (t < 4.78) {
    // Fired up groove on beat!
    hy -= beat * 12;
    hsx = 1 + beat * 0.1;
    hsy = 1 - beat * 0.08;
    hrot = -3 + Math.sin(t * 8) * 3.5;
  } else {
    // Windup -> jump -> slam '看好了!'
    hsx = 1 + slamImp * 0.28 - slamLeap * 0.14;
    hsy = 1 - slamImp * 0.24 + slamLeap * 0.2;
    hrot = slamLeap * -10 + slamImp * 6;
  }

  let mood: Mood = 'excited';
  if (t >= 2.05 && t < 2.65) mood = 'confused';
  else if (t >= 2.65 && t < 3.35) mood = 'focus';
  else if (t >= 3.35 && t < 4.78) mood = 'smug';
  else if (t >= 4.78 && t < 5.02) mood = 'squint';
  else if (t >= 5.02) mood = 'excited';

  const glassesOn = t >= 3.25;
  const glassesDrop = progressOut(t, 3.25, 3.52);
  const handsUp = t >= 4.98 && t < 5.6;

  // Declaration typography timing
  const qBubblePop = springPop(t, 3.22, 0.22);
  const headlinePop1 = springPop(t, 3.55, 0.26, 2.0);
  const headlinePop2 = springPop(t, 3.76, 0.26, 2.0);
  const badgePop = springPop(t, 4.02, 0.25, 1.6);
  const watchThisPop = springPop(t, 5.02, 0.22, 2.1);

  // Clean fade-to-paper rush into main film frame 0 at t=5.55..5.98s
  const sceneZoom = 1 + easeIn(rushOut) * 0.42;
  const sceneOp = 1 - easeIn(rushOut);

  return (
    <AbsoluteFill style={{backgroundColor: PAPER, overflow: 'hidden'}}>
      {/* Master zoom + shake wrapper for smooth rush transition into main terminal */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: sceneOp,
          transform: `translate(${(sdx / 1280) * 100}%, ${(sdy / 720) * 100}%) scale(${sceneZoom})`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* LAYER 1: Background Paper + Player Chrome Shadow & Frame */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1280 720"
          xmlns="http://www.w3.org/2000/svg"
          style={{position: 'absolute', inset: 0, width: '100%', height: '100%', fontFamily: 'Wenkai, cursive'}}
        >
          <ArtDefs />
          <rect width="1280" height="720" fill={PAPER} />

          {/* Subtle warm radial glow behind stage */}
          <circle cx="640" cy="360" r="460" fill="#fffdf6" opacity=".6" />

          {/* Subtle decorative stars in paper corners */}
          {[
            [115, 118, 8, GOLD],
            [1188, 128, 9, '#a4c2ff'],
            [1160, 610, 7, GEM_PINK],
            [160, 645, 6, '#90d8d8'],
          ].map(([sx, sy, sr, col], i) => (
            <Star
              key={i}
              x={sx as number}
              y={sy as number}
              r={(sr as number) + Math.sin(t * 4 + i * 2) * 1.4}
              fill={col as string}
              opacity={0.72}
            />
          ))}

          {/* Hand-drawn Tablet / Player Frame backdrop */}
          {playerOp > 0.01 && (
            <g transform={svgPlayerTransform} opacity={playerOp}>
              <Box x={286} y={84} w={864} h={554} r={18} fill="#fffef9" sw={3} />
              <rect x="288" y="86" width="860" height="44" rx="16" fill="#f3efe3" />
              <path d="M288 130 H1148" stroke={INK} strokeWidth="1.6" opacity=".45" />
              {['#de8587', '#edcf77', '#94be99'].map((c, i) => (
                <circle key={c} cx={312 + i * 18} cy="108" r="5.5" fill={c} stroke={INK} strokeWidth="1.3" />
              ))}
              <FlameIcon x={392} y={108} s={0.92} />
              <Label x={410} y={115} size={20} fill={INK} weight={700}>
                刷到爆款：小克用代码 30 秒剪视频
              </Label>

              {/* Live pulsing like counter badge on top-right of player bar */}
              <g transform={`translate(1062 108) scale(${1 + Math.sin(t * 9) * 0.05})`}>
                <rect x="-66" y="-14" width="132" height="28" rx="14" fill="#ffeaf0" stroke={INK} strokeWidth="1.5" />
                <Heart x={-44} y={2} s={0.55} fill="#ff668e" />
                <Label x={10} y={6} size={15} fill="#d6426d" anchor="middle" weight={700}>
                  10.2w+
                </Label>
              </g>

              {/* Video screen backing — renders pure-vector Claude preview when no external claudeSrc video is supplied */}
              <rect x="308" y="138" width="820" height="461" rx="10" fill="#2b2929" />
              {!claudeSrc && (
                <g style={{filter: shrinkP > 0.05 ? `saturate(${lerp(1, 0.65, shrinkP)})` : undefined}}>
                  <VectorClaudePreview t={t} />
                </g>
              )}

              {/* Bottom playback progress scrubber */}
              <rect x="308" y="611" width="820" height="8" rx="4" fill="#e5e0d4" stroke={INK} strokeWidth="1.2" />
              <rect
                x="308"
                y="611"
                width={820 * clamp(lerp(0.86, 1.0, progress(t, 0, 3.0)))}
                height="8"
                rx="4"
                fill="#e27a64"
              />
            </g>
          )}
        </svg>

        {/* LAYER 2: Optional Real Picture-in-Picture Video (active only when user supplies claudeSrc prop) */}
        {claudeSrc && playerOp > 0.01 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transformOrigin: `${(pCx / 1280) * 100}% ${(pCy / 720) * 100}%`,
              transform: cssPlayerTransform,
              opacity: playerOp,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: `${(308 / 1280) * 100}%`,
                top: `${(138 / 720) * 100}%`,
                width: `${(820 / 1280) * 100}%`,
                height: `${(461 / 720) * 100}%`,
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: 'inset 0 0 0 2.5px #302d27',
              }}
            >
              <Video
                src={claudeSrc.startsWith('http') || claudeSrc.startsWith('./') || claudeSrc.startsWith('/') ? claudeSrc : staticFile(claudeSrc)}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: shrinkP > 0.05 ? `saturate(${lerp(1, 0.65, shrinkP)})` : undefined,
                }}
              />
            </div>
          </div>
        )}

        {/* LAYER 3: Foreground SVG — Pause Badge, Floating Hearts, 哈基米 Acting & Comic Typography */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1280 720"
          xmlns="http://www.w3.org/2000/svg"
          style={{position: 'absolute', inset: 0, width: '100%', height: '100%', fontFamily: 'Wenkai, cursive', pointerEvents: 'none'}}
        >
          <ArtDefs />

          {/* Crisp ink border + pause indicator over PiP video */}
          {playerOp > 0.01 && (
            <g transform={svgPlayerTransform} opacity={playerOp}>
              <rect x="308" y="138" width="820" height="461" rx="10" fill="none" stroke={INK} strokeWidth="2.8" />
              {t >= 3.0 && (
                <g opacity={progressOut(t, 3.0, 3.2)}>
                  <circle cx="718" cy="368" r="40" fill="#302d27cc" stroke="#fffef4" strokeWidth="3" />
                  <rect x="703" y="350" width="10" height="36" rx="3" fill="#fffef4" />
                  <rect x="723" y="350" width="10" height="36" rx="3" fill="#fffef4" />
                </g>
              )}
              {/* Floating hearts streaming up along right side while playing */}
              {t < 3.05 &&
                [0, 1, 2, 3].map((i) => {
                  const lp = ((t * 0.85 + i * 0.25) % 1);
                  const hx0 = 1138 + Math.sin(lp * 7 + i) * 14;
                  const hy0 = lerp(580, 320, lp);
                  return (
                    <g key={i} opacity={Math.sin(lp * Math.PI) * 0.9}>
                      <Heart x={hx0} y={hy0} s={0.55 + (i % 2) * 0.2} fill={i % 2 ? '#ff6c94' : '#ffa1bd'} />
                    </g>
                  );
                })}
            </g>
          )}

          {/* Fired-up Gemini blue-purple aura flames behind 哈基米 */}
          {t >= 3.35 && t < 5.55 && (
            <AuraFlames
              x={hx + 94}
              y={hy + 74}
              t={t}
              scale={springPop(t, 3.35, 0.28, 1.5) * (1 - progress(t, 5.2, 5.55))}
            />
          )}

          {/* Landing dust puffs */}
          {t >= 3.45 && t < 3.9 && <DustPuff x={hx + 95} y={hy + 152} p={(t - 3.45) / 0.45} scale={1.65} />}
          {t >= 5.02 && t < 5.45 && <DustPuff x={hx + 95} y={hy + 152} p={(t - 5.02) / 0.43} scale={2.0} />}

          {/* Star Mascot: 哈基米 */}
          <GeminiSprite
            x={hx}
            y={hy}
            s={hs}
            t={t}
            mood={mood}
            handsUp={handsUp}
            glasses={glassesOn}
            glassesPos="brow"
            glassesDrop={glassesDrop}
            rotate={hrot}
            sx={hsx}
            sy={hsy}
          />

          {/* Watching curiosity sparkle above 哈基米 at 2.1..2.9s */}
          {t >= 2.1 && t < 2.95 && (
            <g transform={`translate(152 ${418 + Math.sin(t * 14) * 5}) scale(${springPop(t, 2.1, 0.2)})`}>
              <Sticker x={0} y={0} text="?!" fill={GOLD} size={34} rotate={-8} />
            </g>
          )}

          {/* Speech bubble: '写代码剪视频？' pointing cleanly at 哈基米 without touching player */}
          {t >= 3.22 && t < 5.0 && (
            <g transform={`translate(625 256) scale(${qBubblePop})`}>
              <path
                d="M-112 -52 H112 Q126 -52 126 -38 V-12 Q126 2 112 2 H-66 L-124 30 L-88 2 H-112 Q-126 2 -126 -12 V-38 Q-126 -52 -112 -52 Z"
                fill="#fffdf5"
                stroke={INK}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <Label x={0} y={-16} size={27} anchor="middle" weight={700}>
                写代码剪视频？
              </Label>
            </g>
          )}

          {/* Giant Challenge Declaration: '哈基米也能做得到！' */}
          {t >= 3.55 && t < 5.3 && (
            <g opacity={1 - progress(t, 4.95, 5.25)}>
              <Sticker
                x={818}
                y={346}
                text="哈基米也能"
                size={76}
                fill="#689eff"
                rotate={-2.5}
                scale={headlinePop1}
              />
              <Sticker
                x={852}
                y={434}
                text="做得到！"
                size={84}
                fill={GOLD}
                rotate={-1.5}
                scale={headlinePop2}
              />
              {/* Hand-drawn Gemini gradient swoosh underline */}
              {t >= 3.85 && (
                <path
                  d="M590 468 Q830 444 1075 466"
                  fill="none"
                  stroke="url(#gemini-underline-wide)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - progressOut(t, 3.85, 4.25)}
                />
              )}
              {/* Subtitle badge: Gemini 4 · 请求出战 ✦ */}
              {badgePop > 0 && (
                <g transform={`translate(832 522) scale(${badgePop})`}>
                  <Box x={-196} y={-25} w={392} h={50} r={25} fill="#eef3ff" stroke={INK} sw={2.4} />
                  <Label x={0} y={9} size={26} fill={GEM_PURPLE} anchor="middle" weight={700}>
                    Gemini 4 · 请求出战 ✦
                  </Label>
                </g>
              )}
              {t >= 3.55 && t < 4.05 && <SparkBurst x={830} y={365} p={(t - 3.55) / 0.5} radius={110} />}
            </g>
          )}

          {/* Finale Intro Slam: '看好了!' + Radial Speed Lines */}
          {t >= 5.0 && (
            <g>
              {Array.from({length: 14}, (_, i) => {
                const ang = (i / 14) * Math.PI * 2 + 0.12;
                const r1 = lerp(310, 250, progressOut(t, 5.02, 5.55));
                const r2 = 720;
                return (
                  <line
                    key={i}
                    x1={640 + Math.cos(ang) * r1}
                    y1={360 + Math.sin(ang) * r1}
                    x2={640 + Math.cos(ang) * r2}
                    y2={360 + Math.sin(ang) * r2}
                    stroke={i % 3 === 0 ? GEM_BLUE : i % 3 === 1 ? GEM_PURPLE : INK}
                    strokeWidth={i % 2 === 0 ? 4.5 : 2.5}
                    strokeLinecap="round"
                    opacity={progressOut(t, 5.02, 5.2) * 0.45}
                  />
                );
              })}
              <Sticker
                x={770}
                y={375}
                text="看好了!"
                size={96}
                fill={GOLD}
                rotate={-6}
                scale={watchThisPop}
              />
              {t >= 5.02 && t < 5.5 && <SparkBurst x={770} y={365} p={(t - 5.02) / 0.48} radius={130} />}
            </g>
          )}
        </svg>
      </div>

      {/* Consistent hand-drawn paper grain over the whole 1080p frame */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1280 720"
        style={{position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none'}}
      >
        <ArtDefs />
        <rect width="1280" height="720" fill="url(#paper-grain)" opacity=".52" />
      </svg>
    </AbsoluteFill>
  );
};
