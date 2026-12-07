import React from 'react';
import {ArtTile} from './Artwork';
import {
  Box,
  Bubble,
  DustPuff,
  GEM_BLUE,
  GEM_PINK,
  GEM_PURPLE,
  GOLD,
  GeminiSprite,
  INK,
  Label,
  Mood,
  RED,
  SparkBurst,
  Star,
  StardustTrail,
  TEAL,
  TelekinesisBeam,
  TrashCan,
} from './Drawing';
import {
  ClipKind,
  clamp,
  easeOut,
  impact,
  lerp,
  progress,
  progressOut,
  seed,
  springPop,
  stateAt,
} from '../timeline';

export type State = ReturnType<typeof stateAt>;

/** Exact pre-cut timeline slots so flying clips target real empty positions with zero overlap! */
const INITIAL_SLOTS: Array<{kind: ClipKind; x: number; w: number}> = [
  {kind: 'night', x: 96, w: 163},
  {kind: 'ramen', x: 262, w: 313},
  {kind: 'dog', x: 578, w: 163},
  {kind: 'disco', x: 744, w: 191},
];

export const Sticker = ({
  x,
  y,
  text,
  size = 30,
  fill = GOLD,
  rotate = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  text: string;
  size?: number;
  fill?: string;
  rotate?: number;
  scale?: number;
}) => {
  if (scale <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}>
      <Label x={1.5} y={3.5} size={size} anchor="middle" fill={INK} stroke={INK} strokeWidth={7.5} strokeLinejoin="round" weight={700}>
        {text}
      </Label>
      <Label x={0} y={0} size={size} anchor="middle" fill={fill} stroke={INK} strokeWidth={4.2} paintOrder="stroke" strokeLinejoin="round" weight={700}>
        {text}
      </Label>
    </g>
  );
};

export const Toolbar = ({s}: {s: State}) => {
  const sec = Math.floor(s.t),
    frames = Math.floor((s.t - sec) * 30);
  const btnPop = 1 + impact(s.t, 24.04, 0.25) * 0.1 + impact(s.t, 25.82, 0.3) * 0.14;
  const stuckShake = s.exportPhase === 'stuck' ? Math.sin(s.t * 55) * 1.4 : 0;
  const btnFill = s.exportPhase === 'idle' ? GEM_BLUE : s.exportPhase === 'done' ? '#86c6b8' : GOLD;

  return (
    <g>
      <Box x={26} y={14} w={1228} h={42} fill="#fcfaf4" r={10} />
      {['#de8587', '#edcf77', '#94be99'].map((c, i) => (
        <circle key={c} cx={44 + i * 16} cy="34" r="4.6" fill={c} stroke={INK} strokeWidth="1" />
      ))}
      <GeminiSprite x={94} y={26} s={0.22} mood="focus" />
      <path d="M96 24 l17 -4 m-15 -1 v-4 m6 3 v-5 m6 4 v-5" stroke={INK} strokeWidth="2" />
      <Label x={127} y={40} size={21}>
        哈基米剪辑_最终版_打死不改(3).mp4
      </Label>
      <Box x={566} y={18} w={148} h={33} fill="#343542" r={7} />
      <Label x={640} y={40} anchor="middle" size={20} fill="#f2f4ff">
        00:00:{String(sec).padStart(2, '0')}:{String(frames).padStart(2, '0')}
      </Label>
      <Label x={737} y={39} size={13} fill="#8b8e99">
        · 已自动保存
      </Label>
      <Box x={990} y={21} w={61} h={27} fill="#eceef7" r={7} sw={1.6} />
      <Label x={1020} y={39} anchor="middle" size={15}>
        1080p
      </Label>

      <g transform={`translate(${1152 + stuckShake} 34) scale(${btnPop}) translate(-1152 -34)`}>
        <Box x={1064} y={18} w={176} h={33} fill={btnFill} r={8} />
        {(s.exportPhase === 'rendering' || s.exportPhase === 'stuck') && (
          <rect x="1066" y="20" width={172 * clamp(s.exportProgress)} height="29" rx="6" fill="#f7be42" opacity=".6" />
        )}
        <Label
          x={1152}
          y={41}
          anchor="middle"
          size={s.exportText.length > 9 ? 15.5 : 18}
          fill={s.exportPhase === 'idle' ? 'white' : INK}
          weight={700}
        >
          {s.exportText}
        </Label>
      </g>
    </g>
  );
};

export const TransitionIcon = ({index, x, y, s = 1}: {index: number; x: number; y: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {index === 0 ? (
      <>
        <path
          d="M9 -16 C-10 -24 -24 1 -10 14 C5 29 26 7 14 -6 C3 -19 -11 -3 -1 6 C8 15 14 0 6 -3 C0 -6 -3 2 2 3"
          fill="none"
          stroke={TEAL}
          strokeWidth="8"
        />
        <path d="M9 -16 C-10 -24 -24 1 -10 14 C5 29 26 7 14 -6 C3 -19 -11 -3 -1 6 C8 15 14 0 6 -3 C0 -6 -3 2 2 3" fill="none" />
        <path d="M3 -20 l10 -1 -2 11" fill={TEAL} />
      </>
    ) : index === 1 ? (
      <>
        <path d="M-13 -17 L15 -18 L14 17 L-13 16Z" fill="#fffef5" />
        <path d="M-7 -11 H9 M-7 -4 H9 M-7 3 H6 M-7 10 H1" />
        <path d="M14 4 L3 16 L4 5Z" fill="#e4decc" />
      </>
    ) : index === 2 ? (
      <>
        <rect x="-16" y="-12" width="32" height="25" rx="5" fill="#a9a3d1" />
        <path d="M-20 -6 v10 m40 -11 v7 M-8 -12 h8 m-3 25 h9" stroke="#9dc7d2" strokeWidth="4" />
        <path d="M-8 -3 v3 m13 -3 v3 m-10 6 h7" />
      </>
    ) : index === 3 ? (
      <>
        <circle cx="-3" cy="-4" r="13" fill="#e8f3f4" />
        <path d="M6 7 l16 16" stroke={GEM_PURPLE} strokeWidth="9" />
        <path d="M-3 -10 v12 m-6 -6 h12" />
      </>
    ) : index === 4 ? (
      <>
        <rect x="-12" y="-14" width="27" height="29" rx="3" fill={GEM_BLUE} />
        <path d="M-1 -7 l8 8 -8 7" fill="none" stroke="white" strokeWidth="4" />
        <path d="M-25 -9 h8 m-10 8 h10 m-8 8 h7" />
      </>
    ) : (
      <>
        <rect x="-13" y="-14" width="26" height="27" fill="#a99acd" />
        {Array.from({length: 9}, (_, i) => (
          <rect
            key={i}
            x={10 + (i % 3) * 5}
            y={8 + Math.floor(i / 3) * 5}
            width="3"
            height="3"
            fill={i % 2 ? '#aca1cc' : '#d6d1e1'}
            stroke="none"
          />
        ))}
      </>
    )}
  </g>
);

export const Sidebar = ({s}: {s: State}) => {
  const usedTrans = [s.t >= 8.75 && s.t <= 9.3, s.t >= 9.8 && s.t <= 10.4, s.t >= 10.85 && s.t <= 11.45];
  return (
    <g>
      <Box x={26} y={66} w={254} h={314} fill="#faf7ef" />
      {['素材', '转场', '文字'].map((word, i) => (
        <g key={word}>
          <Box x={38 + i * 80} y={76} w={73} h={25} r={5} fill={s.tab === i ? '#dce7ff' : '#f0ece2'} sw={1.5} />
          <Label x={74 + i * 80} y={94} anchor="middle" size={16} fill={s.tab === i ? INK : '#989285'}>
            {word}
          </Label>
        </g>
      ))}
      {s.tab === 0 ? (
        <>
          {(['night', 'ramen', 'dog', 'disco'] as ClipKind[]).map((kind, i) => {
            const x = 39 + (i % 2) * 123,
              y = 112 + Math.floor(i / 2) * 99;
            const grabAt = 2.15 + i * 0.5;
            const grabbing = s.t >= grabAt && s.t < grabAt + 0.39;
            return (
              <g key={kind} opacity={grabbing ? 0.42 : 1}>
                <Box x={x} y={y} w={109} h={67} fill="white" r={6} />
                <ArtTile x={x + 2} y={y + 2} w={105} h={63} kind={kind} />
                <rect x={x + 78} y={y + 49} width="28" height="16" rx="4" fill="#302d2788" />
                <Label x={x + 92} y={y + 61} size={11} fill="white" anchor="middle">
                  {[2.4, 4.6, 2.4, 2.8][i]}s
                </Label>
                <Label x={x + 54} y={y + 84} size={14} anchor="middle">
                  {['夜景.mp4', '拉面.mp4', '柴犬.mov', '哈基米蹦迪.mp4'][i]}
                </Label>
                {grabbing && (
                  <rect x={x - 4} y={y - 4} width="117" height="75" rx="8" fill="none" stroke={GEM_BLUE} strokeWidth="3.2" />
                )}
              </g>
            );
          })}
          {[0, 1].map((i) => (
            <g key={i}>
              <rect
                x={39 + i * 123}
                y="309"
                width="109"
                height="48"
                rx="6"
                fill="none"
                stroke="#c3bcaf"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <Label x={93 + i * 123} y={341} anchor="middle" size={30} fill="#a9a596">
                ＋
              </Label>
              <Label x={93 + i * 123} y={373} anchor="middle" size={13} fill="#aaa596">
                导入素材
              </Label>
            </g>
          ))}
        </>
      ) : s.tab === 1 ? (
        <>
          {['旋转', '翻页', '故障', '缩放', '滑动', '溶解'].map((name, i) => {
            const x = 40 + (i % 2) * 122,
              y = 113 + Math.floor(i / 2) * 85;
            const dimmed = i < 3 && usedTrans[i];
            return (
              <g key={name} opacity={dimmed ? 0.38 : 1}>
                <Box
                  x={x}
                  y={y}
                  w={108}
                  h={62}
                  r={5}
                  fill={['#c9d4f0', '#d6eee8', '#ebd8f5', '#d6eaf3', '#f7e8bc', '#eee8db'][i]}
                  sw={1.7}
                />
                <TransitionIcon index={i} x={x + 54} y={y + 31} s={0.72} />
                <Label x={x + 54} y={y + 77} anchor="middle" size={14}>
                  {name}
                </Label>
              </g>
            );
          })}
        </>
      ) : (
        <>
          {['#fff3d2', '#f0e5fb', '#2a2844'].map((color, i) => (
            <g key={color} opacity={i === 0 && s.t >= 11.88 && s.t < 12.22 ? 0.45 : 1}>
              <Box x={40} y={112 + i * 85} w={226} h={76} fill={color} sw={1.7} />
              <Label x={49} y={128 + i * 85} size={10} fill={i === 2 ? '#b9c7f2' : '#9e98a8'}>
                {['爆款', '气泡', '霓虹'][i]}
              </Label>
              {i === 0 ? (
                <Sticker x={153} y={161} text="前方高能" size={26} />
              ) : i === 1 ? (
                <>
                  <Box x={91} y={220} w={122} h={34} r={16} fill="#fbfaff" stroke="#9982e0" sw={1.8} />
                  <Label x={152} y={245} size={25} anchor="middle" fill="#7c6be0" weight={700}>
                    好耶～
                  </Label>
                </>
              ) : (
                <>
                  <Label x={153} y={330} size={24} anchor="middle" fill="#8cb4ff" stroke="#9d82f0" strokeWidth="7" opacity=".32">
                    霓虹 NEON
                  </Label>
                  <Label x={153} y={330} size={24} anchor="middle" fill="#f5f8ff" weight={700}>
                    霓虹 NEON
                  </Label>
                </>
              )}
            </g>
          ))}
        </>
      )}
    </g>
  );
};

export const Settings = ({s}: {s: State}) => {
  const isOver = s.overload > 0.35;
  const flashSpark = s.t >= 16.18 && s.t < 16.58 ? (s.t - 16.18) / 0.4 : 0;
  return (
    <g>
      <Box x={1000} y={66} w={254} h={314} fill="#faf7ef" />
      <Label x={1015} y={94} size={21}>
        调整
      </Label>
      <Star x={1075} y={87} r={8.5 + s.flash * s.beat * 3} fill="url(#gemini-body)" />
      <path d="M1016 111 H1240" stroke="#aaa79c" strokeWidth="1" />
      {['闪光', '饱和度', '缩放冲击', '速度'].map((name, i) => {
        const v = [s.flash, clamp(s.saturation / 3), s.punch, 0.5][i];
        const y = 155 + i * 60;
        const satHot = i === 1 && isOver;
        const knobX = 1018 + 215 * v;
        const valText = [
          `${Math.round(s.flash * 100)}%`,
          satHot ? '爆表!!' : `${Math.round(s.saturation * 100)}%`,
          `${Math.round(s.punch * 100)}%`,
          '1.0x',
        ][i];
        const knobPulse = i === 2 && s.punch > 0.2 ? 1 + s.beat * 0.2 : 1;
        return (
          <g key={name}>
            <Label x={1016} y={y - 21} size={17}>
              {name}
            </Label>
            <Label
              x={1238}
              y={y - 21}
              size={satHot ? 17 : 14}
              anchor="end"
              fill={satHot ? RED : '#77786e'}
              weight={satHot ? 700 : 400}
            >
              {valText}
            </Label>
            <rect x="1018" y={y - 3} width="215" height="7" rx="3.5" fill="#e2e0d6" stroke={INK} strokeWidth="1.3" />
            <rect x="1018" y={y - 2} width={215 * v} height="5" rx="2.5" fill={satHot ? RED : 'url(#gemini-slider)'} />
            <g transform={`translate(${knobX} ${y}) scale(${knobPulse})`}>
              <circle cx={0} cy={0} r={satHot ? 11 : 9} fill={satHot ? GOLD : '#fffdf6'} stroke={INK} strokeWidth="1.9" />
              <circle cx={0} cy={0} r="2.2" fill={satHot ? RED : GEM_PURPLE} />
            </g>
            {i === 0 && flashSpark > 0 && <SparkBurst x={knobX} y={y} p={flashSpark} radius={26} />}
          </g>
        );
      })}
    </g>
  );
};

const clipLabel = (kind: ClipKind) =>
  ({night: '夜景.mp4', ramen: '拉面.mp4', dog: '柴犬.mov', disco: '哈基米蹦迪.mp4'}[kind]);

/** Renders a single clean rounded video clip block on the timeline. */
const ClipBlock = ({
  x,
  w,
  kind,
  fill,
  tiles,
  label,
  sx = 1,
  sy = 1,
  glow = 0,
}: {
  x: number;
  w: number;
  kind: ClipKind;
  fill: string;
  tiles: number;
  label?: string;
  sx?: number;
  sy?: number;
  glow?: number;
}) => {
  const cxMid = x + w / 2;
  return (
    <g transform={`translate(${cxMid} 549) scale(${sx} ${sy}) translate(${-cxMid} -549)`}>
      <Box x={x} y={482} w={w} h={67} fill={fill} r={5} sw={2} />
      {Array.from({length: tiles}, (_, k) => (
        <ArtTile key={k} x={x + 2 + (k * (w - 4)) / tiles} y={484} w={(w - 4) / tiles} h={63} kind={kind} />
      ))}
      {glow > 0 && (
        <rect
          x={x}
          y={482}
          width={w}
          height={67}
          rx="5"
          fill={GOLD}
          opacity={0.18 + glow * 0.32}
          stroke={GOLD}
          strokeWidth={2 + glow * 2.5}
        />
      )}
      {label && (
        <>
          <rect
            x={x + 5}
            y="486"
            width={kind === 'disco' ? 96 : 60}
            height="16"
            rx="7"
            fill="#fffdf5"
            stroke="#999182"
            strokeWidth=".7"
          />
          <Label x={x + 11} y={498} size={11}>
            {label}
          </Label>
        </>
      )}
    </g>
  );
};

export const Timeline = ({s}: {s: State}) => {
  // Real two-piece split geometry for Ramen once knife cuts at t >= 6.54s!
  // Pre-cut: night [96..259], ramen [262..575] (w=313), dog [578..741], disco [744..935]
  // Cut splits ramen into:
  //   ramenA [262..378] (w=116) | boring zzz [381..504] (w=123) | ramenB [507..578] (w=71)
  // After trash throw, ramenB + dog + disco magnetically snap left by 126px (381 = 262 + 116 + 3!)
  // leaving a standard 3px rounded seam identical to every other clip seam — ZERO raw black line!
  const snapShift = s.cut * 126;
  const isSplit = s.t >= 6.54;
  const nightX = 96;
  const ramenAX = 262;
  const ramenBX = 507 - snapShift; // 507 -> 381
  const dogX = (isSplit ? 581 : 578) - snapShift; // snaps cleanly to 455
  const discoX = (isSplit ? 747 : 744) - snapShift; // snaps cleanly to 621

  const landTimes = [2.54, 3.04, 3.54, 4.04];

  // Unrolling BGM waveform (4.45 -> 5.15s)
  const bgmP = progressOut(s.t, 4.45, 5.15);
  const bgmW = 1136 * bgmP;

  // Trash can gag timing (7.10 -> 8.15s)
  const trashShow = s.t >= 7.1 && s.t < 8.16;
  const trashEnter = progressOut(s.t, 7.1, 7.26);
  const trashExit = progress(s.t, 7.88, 8.14);
  const trashY = lerp(740, 628, trashEnter) + trashExit * 130;
  const trashX = 482;
  const throwP = progress(s.t, 7.16, 7.49);
  const lidOpen =
    s.t < 7.49 ? -112 * progressOut(s.t, 7.14, 7.32) : -112 * (1 - progressOut(s.t, 7.49, 7.58));
  const trashSquash = 1 - impact(s.t, 7.49, 0.24) * 0.24;

  // Beat-sync highlight
  const beatSyncOn = s.t >= 20.5 && s.t < 24.0;

  // Highlight active empty drop-zone while clip is in flight!
  const flyingIdx = [0, 1, 2, 3].find((i) => s.t >= 2.15 + i * 0.5 && s.t < landTimes[i]);

  return (
    <g>
      <Box x={26} y={392} w={1228} h={310} fill="#faf8f0" />
      <path d="M96 433 H1238" stroke="#55564c" strokeWidth="1.3" />
      {Array.from({length: 65}, (_, i) => (
        <g key={i}>
          <path d={`M${96 + i * 17} 433 v${i % 4 === 0 ? -17 : -7}`} stroke="#a7a496" strokeWidth="1" />
          {i % 8 === 0 && (
            <Label x={96 + i * 17} y={413} size={13} fill="#77796e" anchor="middle">
              0:{String(i / 4).padStart(2, '0')}
            </Label>
          )}
        </g>
      ))}
      <rect x="95" y="441" width="1144" height="29" rx="4" fill="#eeece4" />
      <rect x="95" y="481" width="1144" height="70" rx="4" fill="#edeae3" />
      <rect x="95" y="563" width="1144" height="45" rx="4" fill="#efede7" />
      {[
        {y: 442, h: 28, c: '#faf0ce', v: 'T'},
        {y: 481, h: 68, c: '#dce8fc', v: '▶'},
        {y: 563, h: 41, c: '#e7dff7', v: '♪'},
      ].map((row) => (
        <g key={row.y}>
          <Box x={38} y={row.y} w={39} h={row.h} fill={row.c} r={5} sw={1.8} />
          <Label x={57} y={row.y + row.h / 2 + 8} size={row.v === '♪' ? 28 : 21} anchor="middle">
            {row.v}
          </Label>
        </g>
      ))}

      {/* Magnetic drop-zone dashed outline showing exact empty slot while clip flies in */}
      {flyingIdx !== undefined && (
        <rect
          x={INITIAL_SLOTS[flyingIdx].x}
          y={482}
          width={INITIAL_SLOTS[flyingIdx].w}
          height={67}
          rx="6"
          fill="#dce8ff"
          fillOpacity=".45"
          stroke={GEM_BLUE}
          strokeWidth="2.4"
          strokeDasharray="8 6"
        />
      )}

      {/* Clip 1: 夜景.mp4 */}
      {s.t >= landTimes[0] && (
        <g>
          <ClipBlock
            x={nightX}
            w={163}
            kind="night"
            fill="#7c88c4"
            tiles={3}
            label={clipLabel('night')}
            sx={1 + impact(s.t, landTimes[0], 0.24) * 0.08}
            sy={1 - impact(s.t, landTimes[0], 0.24) * 0.14}
            glow={beatSyncOn && s.kind === 'night' ? s.beat : 0}
          />
          {s.t < landTimes[0] + 0.32 && <DustPuff x={nightX + 81} y={548} p={(s.t - landTimes[0]) / 0.32} scale={0.9} />}
        </g>
      )}

      {/* Clip 2: 拉面.mp4 (whole before 6.54s, cleanly split into 2 rounded blocks after 6.54s!) */}
      {s.t >= landTimes[1] && !isSplit && (
        <g>
          <ClipBlock
            x={ramenAX}
            w={313}
            kind="ramen"
            fill={GOLD}
            tiles={4}
            label={clipLabel('ramen')}
            sx={1 + impact(s.t, landTimes[1], 0.24) * 0.07}
            sy={1 - impact(s.t, landTimes[1], 0.24) * 0.14}
          />
          {s.t < landTimes[1] + 0.32 && <DustPuff x={ramenAX + 156} y={548} p={(s.t - landTimes[1]) / 0.32} scale={0.95} />}
        </g>
      )}
      {isSplit && (
        <g>
          {/* Left Ramen block (clean rounded corners!) */}
          <ClipBlock
            x={ramenAX}
            w={116}
            kind="ramen"
            fill={GOLD}
            tiles={2}
            label={clipLabel('ramen')}
            glow={beatSyncOn && s.kind === 'ramen' ? s.beat : 0}
          />
          {/* Right Ramen block (clean rounded corners! Snaps left to 381 leaving exact 3px seam) */}
          <ClipBlock
            x={ramenBX}
            w={71}
            kind="ramen"
            fill={GOLD}
            tiles={1}
            sx={1 + impact(s.t, 7.66, 0.2) * 0.09}
            sy={1 - impact(s.t, 7.66, 0.2) * 0.1}
            glow={beatSyncOn && s.kind === 'ramen' ? s.beat : 0}
          />
          {s.t >= 7.64 && s.t < 7.98 && <SparkBurst x={379.5} y={515} p={(s.t - 7.64) / 0.34} radius={26} />}
        </g>
      )}

      {/* Boring hatched segment inside Ramen (before 6.54s overlay, 6.54..7.16s isolated cut block!) */}
      {s.t > 5.2 && s.t < 7.16 && (
        <g>
          <rect
            x={381}
            y={isSplit ? 482 : 484}
            width={123}
            height={isSplit ? 67 : 63}
            rx={isSplit ? 5 : 0}
            fill="#8f8b80"
            opacity=".84"
            stroke={isSplit ? INK : 'none'}
            strokeWidth={isSplit ? 2 : 0}
          />
          <rect x={381} y={484} width={123} height={63} rx={isSplit ? 4 : 0} fill="url(#hatch)" />
          <Label x={426} y={522} size={29} fill="#ded9cb">
            z z
          </Label>
        </g>
      )}

      {/* Clip 3: 柴犬.mov */}
      {s.t >= landTimes[2] && (
        <g>
          <ClipBlock
            x={dogX}
            w={163}
            kind="dog"
            fill="#88d2c6"
            tiles={3}
            label={clipLabel('dog')}
            sx={1 + impact(s.t, landTimes[2], 0.24) * 0.08}
            sy={1 - impact(s.t, landTimes[2], 0.24) * 0.14}
            glow={beatSyncOn && s.kind === 'dog' ? s.beat : 0}
          />
          {s.t < landTimes[2] + 0.32 && <DustPuff x={dogX + 81} y={548} p={(s.t - landTimes[2]) / 0.32} scale={0.9} />}
        </g>
      )}

      {/* Clip 4: 哈基米蹦迪.mp4 */}
      {s.t >= landTimes[3] && (
        <g>
          <ClipBlock
            x={discoX}
            w={191}
            kind="disco"
            fill="#a988db"
            tiles={3}
            label={clipLabel('disco')}
            sx={1 + impact(s.t, landTimes[3], 0.24) * 0.08}
            sy={1 - impact(s.t, landTimes[3], 0.24) * 0.14}
            glow={beatSyncOn && s.kind === 'disco' ? s.beat : 0}
          />
          {s.t < landTimes[3] + 0.32 && <DustPuff x={discoX + 95} y={548} p={(s.t - landTimes[3]) / 0.32} scale={0.9} />}
        </g>
      )}

      {/* Unrolling BGM tape track */}
      {bgmP > 0 && (
        <g>
          <Box x={96} y={565} w={Math.max(24, bgmW)} h={38} fill="#e8e5f8" r={5} sw={1.6} />
          {bgmW > 110 && (
            <Label x={104} y={578} size={11}>
              ♪ bgm_哈基米.wav
            </Label>
          )}
          {Array.from({length: Math.floor(345 * bgmP)}, (_, i) => {
            const beatBoost = beatSyncOn ? 1 + s.beat * 0.35 : 1;
            const a = (4 + seed(i + 90) * 18) * (i < 40 ? 0.3 : 1) * beatBoost;
            return (
              <path
                key={i}
                d={`M${100 + i * 3.27} ${586 - a / 2} v${a}`}
                stroke={i % 3 === 0 ? '#7c98e8' : '#9c8ad4'}
                strokeWidth="1.4"
              />
            );
          })}
          {bgmP < 0.99 && (
            <g transform={`translate(${96 + bgmW} 584) rotate(${bgmP * 720})`}>
              <circle cx="0" cy="0" r="14" fill="#d8d2f6" stroke={INK} strokeWidth="1.8" />
              <path d="M-8 0 A8 8 0 1 1 8 0 A4 4 0 1 1 -4 0" fill="none" stroke={INK} strokeWidth="1.5" />
            </g>
          )}
        </g>
      )}

      {/* Flying boring clip arcing cleanly into TrashCan with '拜拜~' */}
      {s.t >= 7.16 && s.t < 7.5 && (
        <g
          transform={`translate(${lerp(442, trashX, throwP)} ${lerp(515, trashY + 12, throwP) - Math.sin(throwP * Math.PI) * 95}) rotate(${throwP * 34}) scale(${1 - throwP * 0.45})`}
        >
          <rect x="-61" y="-31" width="123" height="63" rx="5" fill="#8f8b80" stroke={INK} strokeWidth="2" />
          <rect x="-61" y="-31" width="123" height="63" rx="4" fill="url(#hatch)" />
          <Label x={-16} y={8} size={27} fill="#e6e1d3">
            z z
          </Label>
          <Bubble x={0} y={-40} w={74} h={28} text="拜拜~" fontSize={14} />
        </g>
      )}

      {/* Trash can popping up from bottom + '哐当!' slam */}
      {trashShow && (
        <g>
          <TrashCan x={trashX} y={trashY} lidAngle={lidOpen} squash={trashSquash} />
          {s.t >= 7.49 && s.t < 7.88 && (
            <DustPuff x={trashX} y={trashY + 46} p={(s.t - 7.49) / 0.39} scale={1.2} />
          )}
          {s.t >= 7.49 && s.t < 8.05 && (
            <Sticker
              x={trashX + 68}
              y={trashY + 34}
              text="哐当!"
              fill={GOLD}
              size={30}
              rotate={-8}
              scale={springPop(s.t, 7.49, 0.22)}
            />
          )}
        </g>
      )}

      {/* Transition badges on clip seams + impact SparkBursts */}
      {[
        {at: 9.19, idx: 0, sx: ramenAX - 1.5},
        {at: 10.29, idx: 1, sx: dogX - 1.5},
        {at: 11.3, idx: 2, sx: discoX - 1.5},
      ].map(({at, idx, sx}) =>
        s.t < at ? null : (
          <g key={idx}>
            <g transform={`translate(${sx} 519) scale(${springPop(s.t, at, 0.22)})`}>
              <circle cx={0} cy={0} r="14.5" fill="#fffdf4" stroke={INK} strokeWidth="1.9" />
              <TransitionIcon index={idx} x={0} y={0} s={0.48} />
            </g>
            {s.t < at + 0.42 && <SparkBurst x={sx} y={519} p={(s.t - at) / 0.42} radius={38} />}
          </g>
        ),
      )}

      {/* Caption track T block */}
      {s.t >= 12.15 && (
        <g transform={`translate(${dogX + 84} 456) scale(${springPop(s.t, 12.15, 0.22)}) translate(${-(dogX + 84)} -456)`}>
          <Box x={dogX + 3} y={443} w={163} h={26} fill={GOLD} r={5} sw={1.5} />
          <Label x={dogX + 10} y={461} size={13}>
            T {s.captionText}
          </Label>
          {s.captionTypo && (
            <path d={`M${dogX + 88} 465 q3 -3 6 0 t6 0`} fill="none" stroke={RED} strokeWidth="2" />
          )}
        </g>
      )}

      {/* Playhead */}
      <path d={`M${96 + s.editingPosition * 68} 405 V624`} stroke="#e4637c" strokeWidth="2.4" />
      <path
        d={`M${89 + s.editingPosition * 68} 402 h14 v11 l-7 7 -7 -7Z`}
        fill="#e5687c"
        stroke={INK}
        strokeWidth="1.5"
      />

      {/* Beat markers popping in like a wave & bouncing to 120 BPM */}
      {s.t > 20.5 && (
        <g>
          {Array.from({length: 33}, (_, i) => {
            const showAt = 20.55 + i * 0.032;
            const pop = springPop(s.t, showAt, 0.2);
            if (pop <= 0) return null;
            const bounceY = beatSyncOn ? -s.beat * (i % 2 === 0 ? 7 : 4) : 0;
            return (
              <g
                key={i}
                transform={`translate(${103 + i * 34} ${621 + bounceY}) scale(${pop}) translate(${-(103 + i * 34)} -621)`}
              >
                <path
                  d={`M${97 + i * 34} 615 l6 12 6 -12Z`}
                  fill={i % 2 ? GOLD : '#8bb2f9'}
                  stroke={INK}
                  strokeWidth="1.1"
                />
              </g>
            );
          })}
          <g
            transform={`translate(1189 584) scale(${springPop(s.t, 20.7, 0.25) * (1 + (beatSyncOn ? s.beat * 0.12 : 0))}) translate(-1189 -584)`}
          >
            <Box x={1140} y={566} w={98} h={36} fill={GOLD} r={6} />
            <Label x={1187} y={591} anchor="middle" size={18} weight={700}>
              ▽ 卡点
            </Label>
          </g>
        </g>
      )}

      <path d="M50 676 h7 m10 0 h86 m14 -4 v8 m-4 -4 h8" stroke="#b6b3a8" strokeWidth="1.2" />
      <circle cx="107" cy="676" r="4" fill="#fffdf9" stroke="#b6b3a8" />
      <Label x={1230} y={678} size={11} fill="#c5c0b4" anchor="end">
        片段 4 · 总时长 0:{(12.2 - s.cut * 1.8).toFixed(1)}
      </Label>
    </g>
  );
};

export const EditorRobot = ({s}: {s: State}) => {
  const t = s.t;
  if (t < 1.55 || s.ending >= 0.99) return null;

  // 1. Dynamic position + sprite flight (Mode C) + center-axis backflip stomp + stepped 120BPM dance!
  let x = 146,
    y = 420;
  let sx = 1,
    sy = 1;
  let rotate = 0;
  let trail: {dx: number; dy: number} | null = null;
  let timelineDance = false;

  if (t < 1.84) {
    // Leap down from sidebar onto timeline
    const p = progress(t, 1.55, 1.84);
    x = lerp(110, 146, p);
    y = lerp(285, 420, p) - Math.sin(p * Math.PI) * 65;
    sx = 0.86;
    sy = 1.18;
    rotate = lerp(-12, 6, p);
    trail = {dx: 12, dy: 28};
  } else if (t < 2.15) {
    const imp = impact(t, 1.84, 0.28);
    sx = 1 + imp * 0.25;
    sy = 1 - imp * 0.22;
  } else if (t >= 6.18 && t < 7.45) {
    // 哈基米 zips right beside each cut seam and slices with the knife gripped directly in its short hand!
    if (t < 6.44) {
      const p = progressOut(t, 6.18, 6.44);
      x = lerp(146, 268, p);
      y = lerp(420, 444, p) - Math.sin(p * Math.PI) * 42;
      rotate = 8 * Math.sin(p * Math.PI);
      trail = {dx: 34, dy: 4};
    } else if (t < 6.78) {
      // Slice 1: short-hand knife blade tracks straight down x=381 (y: 478 -> 546)!
      const sp = progressOut(t, 6.46, 6.64);
      x = 268;
      y = lerp(444, 502, sp);
      rotate = lerp(-8, 12, sp);
    } else if (t < 6.96) {
      // Zip across zzz block to Cut 2 at x=504!
      const p = progressOut(t, 6.78, 6.96);
      x = lerp(268, 391, p);
      y = lerp(502, 444, p) - Math.sin(p * Math.PI) * 36;
      rotate = 10;
      trail = {dx: 34, dy: -8};
    } else if (t < 7.22) {
      // Slice 2: short-hand knife blade tracks straight down x=504 (y: 478 -> 546)!
      const sp = progressOut(t, 6.98, 7.14);
      x = 391;
      y = lerp(444, 502, sp);
      rotate = lerp(-8, 12, sp);
    } else {
      // Zip neatly back to x=156 to watch trash slam!
      const p = progressOut(t, 7.22, 7.45);
      x = lerp(391, 156, p);
      y = lerp(502, 420, p) - Math.sin(p * Math.PI) * 52;
      rotate = -12 * Math.sin(p * Math.PI);
      trail = {dx: -42, dy: -12};
    }
  } else if (t >= 7.95 && t < 8.4) {
    const imp = impact(t, 8.0, 0.3);
    y = 420 - Math.sin(imp * Math.PI) * 18;
  } else if (t >= 8.4 && t < 11.88) {
    // Expressive 3-shot transition basketball choreography: wind-up -> jump-shot -> celebrate / wink / shocked!
    if (t < 8.65) {
      // Shot 1 wind-up (crouch & lean back)
      const p = progressOut(t, 8.4, 8.65);
      x = lerp(146, 132, p);
      y = 420 + p * 8;
      sx = 1 + p * 0.18;
      sy = 1 - p * 0.16;
      rotate = -14 * p;
    } else if (t < 9.02) {
      // Shot 1 jump-shot release!
      const jp = progress(t, 8.65, 9.02);
      x = lerp(132, 152, jp);
      y = 420 - Math.sin(jp * Math.PI) * 56;
      sx = 0.86 + Math.abs(jp - 0.5) * 0.28;
      sy = 1.18 - Math.abs(jp - 0.5) * 0.32;
      rotate = lerp(-14, 18, easeOut(clamp(jp * 1.4)));
    } else if (t < 9.62) {
      // Land -> '空心入网!' celebration hop!
      x = 152;
      const land = impact(t, 9.02, 0.16);
      const cel = t >= 9.19 ? Math.sin(progress(t, 9.19, 9.56) * Math.PI) : 0;
      y = 420 - cel * 32;
      sx = 1 + land * 0.18 - cel * 0.08;
      sy = 1 - land * 0.15 + cel * 0.12;
      rotate = cel * -8;
    } else if (t < 9.78) {
      // Shot 2 quick side-hop & wind-up
      const p = progressOut(t, 9.62, 9.78);
      x = lerp(152, 188, p);
      y = 420 - Math.sin(p * Math.PI) * 24 + p * 6;
      sx = 1 + p * 0.16;
      sy = 1 - p * 0.14;
      rotate = -14 * p;
    } else if (t < 10.12) {
      // Shot 2 jump-shot flick!
      const jp = progress(t, 9.78, 10.12);
      x = lerp(188, 202, jp);
      y = 420 - Math.sin(jp * Math.PI) * 48;
      sx = 0.88 + Math.abs(jp - 0.5) * 0.24;
      sy = 1.15 - Math.abs(jp - 0.5) * 0.26;
      rotate = lerp(-14, 16, easeOut(clamp(jp * 1.4)));
    } else if (t < 10.65) {
      // Shot 2 lands -> confident wink bounce!
      x = 202;
      const bounce = t >= 10.29 ? Math.sin(progress(t, 10.29, 10.6) * Math.PI) : 0;
      y = 420 - bounce * 16;
      rotate = bounce * 9;
    } else if (t < 10.82) {
      // Shot 3 deep power wind-up!
      const p = progressOut(t, 10.65, 10.82);
      x = lerp(202, 224, p);
      y = 420 + p * 10;
      sx = 1 + p * 0.22;
      sy = 1 - p * 0.2;
      rotate = -18 * p;
    } else if (t < 11.18) {
      // Shot 3 high power-throw!
      const jp = progress(t, 10.82, 11.18);
      x = lerp(224, 240, jp);
      y = 420 - Math.sin(jp * Math.PI) * 62;
      sx = 0.84 + Math.abs(jp - 0.5) * 0.3;
      sy = 1.2 - Math.abs(jp - 0.5) * 0.34;
      rotate = lerp(-18, 22, easeOut(clamp(jp * 1.4)));
    } else if (t < 11.75) {
      // Full-screen RGB glitch recoil & startled tremble!
      const recoil = progressOut(t, 11.24, 11.45);
      x = lerp(240, 212, recoil);
      y = 420 - Math.sin(recoil * Math.PI) * 20;
      rotate = -10 * recoil;
    } else {
      x = lerp(212, 165, progress(t, 11.75, 11.88));
      y = 420;
    }
  } else if (t >= 11.88 && t < 12.35) {
    x = 165;
    y = 420;
  } else if (t >= 12.35 && t < 15.5) {
    // ISSUE #3 FIX: Hop right to CENTER AXIS (x=592, directly under phone & beside T track!)
    if (t < 12.78) {
      const p = progressOut(t, 12.35, 12.78);
      x = lerp(165, 592, p);
      y = lerp(420, 462, p) - Math.sin(p * Math.PI) * 85;
      rotate = 12 * Math.sin(p * Math.PI);
      trail = {dx: 45, dy: 5};
    } else if (t < 13.52) {
      x = 592;
      y = 462;
      const land = impact(t, 12.78, 0.24);
      sx = 1 + land * 0.2;
      sy = 1 - land * 0.18;
    } else if (t < 14.42) {
      // AERIAL 360° BACKFLIP STOMP onto giant Ctrl+Z keycap!
      x = 592;
      if (t < 13.86) {
        // Jump & 360° flip!
        const fp = progress(t, 13.52, 13.86);
        y = 462 - Math.sin(fp * Math.PI) * 95;
        rotate = -fp * 360;
        sx = 0.88;
        sy = 1.15;
      } else if (t < 14.02) {
        // Stomp #1 impact!
        const imp = impact(t, 13.86, 0.16);
        y = 472 + imp * 10;
        sx = 1 + imp * 0.34;
        sy = 1 - imp * 0.28;
      } else if (t < 14.16) {
        // Quick second mini-hop!
        const hp = progress(t, 14.02, 14.16);
        y = 468 - Math.sin(hp * Math.PI) * 44;
        rotate = Math.sin(hp * Math.PI) * 18;
      } else {
        // Stomp #2 settle!
        const imp = impact(t, 14.16, 0.22);
        y = 472 + imp * 8;
        sx = 1 + imp * 0.28;
        sy = 1 - imp * 0.24;
      }
    } else {
      x = 592;
      y = 462 - Math.sin(impact(t, 15.05, 0.28) * Math.PI) * 18;
    }
  } else if (t >= 15.5 && t < 20.45) {
    // Hop smoothly from center (592) to slider-casting perch (462)
    const p = progressOut(t, 15.5, 15.82);
    x = lerp(592, 462, p);
    y = lerp(462, 438, p) - Math.sin(p * Math.PI) * 44;
    if (p < 0.95) trail = {dx: -24, dy: -4};
    const land = impact(t, 15.82, 0.22);
    sx = 1 + land * 0.18;
    sy = 1 - land * 0.16;
  } else if (t >= 20.45 && t < 23.55) {
    // ISSUE #5 FIX: Genuine rhythmic 120 BPM stepped dance choreography!
    timelineDance = true;
    const totalSteps = 6;
    const rawP = clamp((t - 20.45) / 3.1);
    const stepPos = rawP * totalSteps;
    const stepIdx = Math.floor(stepPos);
    const frac = stepPos - stepIdx;
    // Planted anticipation 0..0.22, snappy arc hop 0.22..0.82, bounce settle 0.82..1.0
    const moveEased = frac < 0.22 ? 0 : frac > 0.82 ? 1 : easeOut((frac - 0.22) / 0.6);
    const steppedP = (stepIdx + moveEased) / totalSteps;
    const arcHop = frac > 0.22 && frac < 0.82 ? Math.sin(((frac - 0.22) / 0.6) * Math.PI) * 32 : 0;
    const anticSquash = frac < 0.22 ? Math.sin((frac / 0.22) * Math.PI) * 0.16 : 0;
    const landSquash = frac > 0.82 ? Math.sin(((frac - 0.82) / 0.18) * Math.PI) * 0.2 : 0;
    x = lerp(448, 706, steppedP);
    y = 492 - arcHop;
    sx = 1 + anticSquash + landSquash - (arcHop / 32) * 0.12;
    sy = 1 - anticSquash * 0.9 - landSquash * 0.9 + (arcHop / 32) * 0.16;
    // Alternate left/right groovy lean on odd vs even beats!
    rotate = (stepIdx % 2 === 0 ? -1 : 1) * (frac > 0.22 && frac < 0.82 ? 14 : 6);
  } else if (t >= 23.55) {
    const p = progressOut(t, 23.55, 23.92);
    x = lerp(706, 918, p);
    y = 486 - Math.sin(p * Math.PI) * 48;
    if (p < 0.95) trail = {dx: 32, dy: 0};
    if (t >= 25.35 && t < 25.78) {
      const bp = progress(t, 25.35, 25.44);
      const back = progress(t, 25.44, 25.76);
      const jump = t < 25.44 ? bp : 1 - back;
      y = 486 - jump * 42;
      x = 918 + jump * 22;
      rotate = jump * 18;
      const bImp = impact(t, 25.44, 0.24);
      sx = 1 + bImp * 0.26;
      sy = 1 - bImp * 0.22;
    } else if (t >= 25.82) {
      const cel = impact(t, 25.82, 0.35);
      y = 486 - Math.sin(cel * Math.PI) * 24;
      sx = 0.92 + cel * 0.16;
      sy = 1.08 - cel * 0.12;
    }
  }

  // 2. Telekinesis Beam targets (Mode C: magical Gemini beam for distant operations, ZERO long rubber arms!)
  let beamTarget: [number, number] | null = null;
  let pointDir: 'up-right' | 'right' | 'up-left' | 'windup' | 'follow' | undefined = undefined;

  // ISSUE #1 FIX: Exact real empty slot centers + smooth width/height morphing during flight!
  const landTimes = [2.54, 3.04, 3.54, 4.04];
  const clipGrabIdx = [0, 1, 2, 3].find((i) => t >= 2.15 + i * 0.5 && t < landTimes[i]);
  let flyingClip: {kind: ClipKind; x: number; y: number; w: number; h: number; rot: number} | null = null;
  if (clipGrabIdx !== undefined) {
    const startT = 2.15 + clipGrabIdx * 0.5;
    const p = progressOut(t, startT, landTimes[clipGrabIdx]);
    const sx0 = 93 + (clipGrabIdx % 2) * 123;
    const sy0 = 145 + Math.floor(clipGrabIdx / 2) * 99;
    const slot = INITIAL_SLOTS[clipGrabIdx];
    const ex = slot.x + slot.w / 2;
    const ey = 515.5;
    const fx = lerp(sx0, ex, p);
    const fy = lerp(sy0, ey, p) - Math.sin(p * Math.PI) * 68;
    const morphW = lerp(105, slot.w, p * p);
    const morphH = lerp(63, 67, p);
    flyingClip = {
      kind: slot.kind,
      x: fx,
      y: fy,
      w: morphW,
      h: morphH,
      rot: (1 - p) * -10 * Math.sin(p * Math.PI),
    };
    beamTarget = [fx, fy];
    pointDir = fx < x + 40 ? 'up-left' : 'up-right';
  }

  // Close-range CraftKnife welded directly inside 哈基米's short right hand (ZERO gap!)
  let holdKnife: number | undefined = undefined;
  if (t >= 6.4 && t < 7.22) {
    pointDir = 'right';
    if (t < 6.78) {
      const sp = progressOut(t, 6.46, 6.64);
      holdKnife = lerp(-18, 28, sp);
    } else if (t >= 6.96) {
      const sp = progressOut(t, 6.98, 7.14);
      holdKnife = lerp(-18, 28, sp);
    } else {
      holdKnife = -12;
    }
  }

  // Transition basketball throws — ball is cradled in 哈基米's hands during wind-up, then whipped in a clean arc!
  const transThrows = [
    {idx: 0, windup: 8.44, start: 8.65, land: 9.19, sx0: 185, sy0: 416, ex: 260.5, ey: 519},
    {idx: 1, windup: 9.64, start: 9.78, land: 10.29, sx0: 235, sy0: 416, ex: 453.5, ey: 519},
    {idx: 2, windup: 10.67, start: 10.82, land: 11.3, sx0: 274, sy0: 416, ex: 619.5, ey: 519},
  ];
  let flyingTrans: {idx: number; x: number; y: number; sx0: number; sy0: number; ex: number; ey: number; inHand?: boolean} | null = null;
  for (const tr of transThrows) {
    if (t >= tr.windup && t < tr.start) {
      // Cradling the transition orb right in 哈基米's cocked-back hand!
      pointDir = 'windup';
      flyingTrans = {idx: tr.idx, x: x + 52, y: y + 6, sx0: tr.sx0, sy0: tr.sy0, ex: tr.ex, ey: tr.ey, inHand: true};
    } else if (t >= tr.start && t < tr.land) {
      const p = progressOut(t, tr.start, tr.land);
      const fx = lerp(tr.sx0, tr.ex, p);
      const fy = lerp(tr.sy0, tr.ey, p) - Math.sin(p * Math.PI) * 145;
      flyingTrans = {idx: tr.idx, x: fx, y: fy, sx0: tr.sx0, sy0: tr.sy0, ex: tr.ex, ey: tr.ey};
      if (t < tr.start + 0.36) {
        pointDir = 'follow';
      }
    }
  }

  // Casting caption preset card onto T track via Telekinesis
  let flyingCaption: [number, number] | null = null;
  if (t >= 11.88 && t < 12.18) {
    const p = progressOut(t, 11.88, 12.18);
    flyingCaption = [lerp(153, 538, p), lerp(161, 456, p) - Math.sin(p * Math.PI) * 42];
    beamTarget = flyingCaption;
    pointDir = 'up-right';
  }

  // Distant Settings sliders & Export button -> Gemini Sparkle Telekinesis!
  if (t >= 15.68 && t < 16.55) {
    beamTarget = [1018 + 215 * s.flash, 155];
    pointDir = 'up-right';
  }
  if (t >= 16.75 && t < 18.42) {
    beamTarget = [1018 + 215 * clamp(s.saturation / 3), 215];
    pointDir = 'up-right';
  }
  if (t >= 18.5 && t < 19.35) {
    beamTarget = [1018 + 215 * s.punch, 275];
    pointDir = 'right';
  }
  if (t >= 23.88 && t < 24.72) {
    beamTarget = [1152, 34];
    pointDir = 'up-right';
  }

  // Origin fingertip coordinates when casting Telekinesis
  const castOriginX = pointDir === 'up-left' ? x - 6 : x + 88;
  const castOriginY = pointDir === 'right' ? y + 28 : y + 12;

  // 3. Expressive Mood state machine
  let mood: Mood = 'happy';
  let handsUp = false;
  let glasses = false;
  let glassesPos: 'brow' | 'eyes' = 'brow';
  let glassesDrop = 1;

  if (t < 2.2) mood = 'excited';
  else if (t < 4.4) mood = 'wink';
  else if (t < 5.25) mood = 'happy';
  else if (t < 6.2) mood = 'sleep';
  else if (t < 7.25) mood = 'focus';
  else if (t < 7.9) mood = 'wink';
  else if (t < 8.4) mood = 'excited';
  else if (t < 9.19) mood = 'focus';
  else if (t < 9.62) {
    mood = 'excited';
    handsUp = true;
  } else if (t < 10.29) mood = 'focus';
  else if (t < 10.65) mood = 'wink';
  else if (t < 11.24) mood = 'squint';
  else if (t < 11.75) {
    mood = 'shock';
    handsUp = true;
  } else if (t < 12.95) mood = 'focus';
  else if (t < 13.52) mood = 'confused';
  else if (t < 14.35) mood = 'squint';
  else if (t < 15.6) mood = 'happy';
  else if (t < 16.6) mood = 'excited';
  else if (t < 17.55) {
    mood = 'squint';
    if (t >= 17.2) {
      glasses = true;
      glassesPos = 'eyes';
      glassesDrop = progressOut(t, 17.2, 17.5);
    }
  } else if (t < 18.25) {
    mood = 'smug';
    glasses = true;
    glassesPos = 'eyes';
  } else if (t < 18.52) mood = 'happy';
  else if (t < 19.25) mood = 'focus';
  else if (t < 20.4) mood = 'happy';
  else if (t < 23.95) {
    mood = 'excited';
    glasses = true;
    glassesPos = 'brow';
  } else if (t < 24.85) {
    mood = 'focus';
    glasses = true;
    glassesPos = 'brow';
  } else if (t < 25.35) {
    mood = 'sweat';
    glasses = true;
    glassesPos = 'brow';
  } else if (t < 25.82) {
    mood = 'squint';
    glasses = true;
    glassesPos = 'brow';
  } else {
    mood = 'excited';
    handsUp = true;
    glasses = true;
    glassesPos = 'brow';
  }

  // Ctrl+Z keycap squash when 哈基米 stomps it!
  const ctrlZStomp = Math.max(impact(t, 13.86, 0.2), impact(t, 14.16, 0.2));

  return (
    <g opacity={1 - s.ending}>
      {/* Gemini Sparkle Telekinesis beam (ZERO long rubber arms!) */}
      {beamTarget && (
        <TelekinesisBeam
          x1={castOriginX}
          y1={castOriginY}
          x2={beamTarget[0]}
          y2={beamTarget[1]}
          t={t}
          overload={s.overload > 0.35}
        />
      )}

      {/* Stardust flight trail whenever 哈基米 zips across the editor */}
      {trail && <StardustTrail x={x + 40} y={y + 34} dx={trail.dx} dy={trail.dy} t={t} />}

      {/* Crisp white slash crescents right at the blade cuts */}
      {t >= 6.5 && t < 6.82 && (
        <path
          d="M380 474 Q404 514 380 562 Q390 518 380 474 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1.8"
          opacity={1 - progress(t, 6.55, 6.82)}
        />
      )}
      {t >= 7.02 && t < 7.34 && (
        <path
          d="M503 474 Q527 514 503 562 Q513 518 503 474 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1.8"
          opacity={1 - progress(t, 7.06, 7.34)}
        />
      )}

      {/* Smoothly morphing flying clip landing seamlessly in exact empty slot */}
      {flyingClip && (
        <g transform={`translate(${flyingClip.x} ${flyingClip.y}) rotate(${flyingClip.rot})`}>
          <Box x={-flyingClip.w / 2} y={-flyingClip.h / 2} w={flyingClip.w} h={flyingClip.h} r={5} fill={GOLD} sw={1.8} />
          <ArtTile
            x={-flyingClip.w / 2 + 2}
            y={-flyingClip.h / 2 + 2}
            w={flyingClip.w - 4}
            h={flyingClip.h - 4}
            kind={flyingClip.kind}
          />
        </g>
      )}

      {/* Dotted basketball arc & flying transition icon */}
      {flyingTrans && (
        <g>
          {!flyingTrans.inHand && (
            <path
              d={`M${flyingTrans.sx0} ${flyingTrans.sy0} Q${(flyingTrans.sx0 + flyingTrans.ex) / 2} ${Math.min(flyingTrans.sy0, flyingTrans.ey) - 135} ${flyingTrans.ex} ${flyingTrans.ey}`}
              fill="none"
              stroke={GEM_BLUE}
              strokeWidth="2.2"
              strokeDasharray="5 6"
              opacity=".65"
            />
          )}
          <g transform={`translate(${flyingTrans.x} ${flyingTrans.y}) rotate(${flyingTrans.inHand ? 0 : t * 420})`}>
            <circle cx={0} cy={0} r="19" fill="#fffdf2" stroke={INK} strokeWidth="1.9" />
            <TransitionIcon index={flyingTrans.idx} x={0} y={0} s={0.65} />
          </g>
        </g>
      )}

      {/* Flying caption style card */}
      {flyingCaption && (
        <g transform={`translate(${flyingCaption[0]} ${flyingCaption[1]}) rotate(-5)`}>
          <Box x={-48} y={-18} w={96} h={36} r={6} fill="#fff3d2" sw={1.6} />
          <Sticker x={0} y={8} text="前方高能" size={18} />
        </g>
      )}

      {/* Giant tactile Ctrl+Z keycap centered right under 哈基米's feet (squashes flat on stomp!) */}
      {t >= 13.48 && t < 14.55 && (
        <g
          transform={`translate(632 592) scale(${springPop(t, 13.48, 0.16) * (1 + ctrlZStomp * 0.14)} ${springPop(t, 13.48, 0.16) * (1 - ctrlZStomp * 0.34)}) translate(-66 -68)`}
        >
          <Box x={0} y={0} w={132} h={68} r={10} fill="#d4d0c1" />
          <Box x={7} y={5 + ctrlZStomp * 5} w={118} h={52} r={8} fill={ctrlZStomp > 0.2 ? '#fff4cf' : '#fffdf2'} />
          <Label x={66} y={40 + ctrlZStomp * 5} size={27} anchor="middle" weight={700}>
            Ctrl+Z
          </Label>
        </g>
      )}

      {/* Dust puffs & musical beat notes */}
      {t >= 1.84 && t < 2.22 && <DustPuff x={186} y={488} p={(t - 1.84) / 0.38} scale={1.15} />}
      {t >= 9.02 && t < 9.34 && <DustPuff x={192} y={488} p={(t - 9.02) / 0.32} scale={0.95} />}
      {t >= 10.12 && t < 10.42 && <DustPuff x={242} y={488} p={(t - 10.12) / 0.3} scale={0.9} />}
      {t >= 11.18 && t < 11.5 && <DustPuff x={280} y={488} p={(t - 11.18) / 0.32} scale={1.05} />}
      {t >= 12.78 && t < 13.12 && <DustPuff x={632} y={528} p={(t - 12.78) / 0.34} scale={1.0} />}
      {t >= 13.86 && t < 14.18 && <DustPuff x={632} y={540} p={(t - 13.86) / 0.32} scale={1.25} />}
      {t >= 14.16 && t < 14.48 && <DustPuff x={632} y={540} p={(t - 14.16) / 0.32} scale={1.15} />}
      {t >= 15.82 && t < 16.14 && <DustPuff x={502} y={502} p={(t - 15.82) / 0.32} scale={1} />}
      {timelineDance && s.beat > 0.35 && (
        <g>
          <DustPuff x={x + 40} y={560} p={1 - s.beat} scale={0.9} />
          <Label
            x={x - 12 + Math.sin(t * 9) * 10}
            y={y + 8 - (1 - s.beat) * 28}
            size={22}
            fill={GEM_PURPLE}
            opacity={s.beat}
            weight={700}
          >
            ♪
          </Label>
          <Star x={x + 92} y={y + 4 - (1 - s.beat) * 24} r={5 * s.beat + 2} fill={GOLD} opacity={s.beat} />
        </g>
      )}
      {t >= 25.44 && t < 25.82 && <DustPuff x={958} y={548} p={(t - 25.44) / 0.38} scale={1.35} />}

      {/* Star Mascot: 哈基米 */}
      <GeminiSprite
        x={x}
        y={y}
        s={0.79}
        t={t}
        mood={mood}
        dance={timelineDance}
        handsUp={handsUp}
        pointDir={pointDir}
        holdKnife={holdKnife}
        glasses={glasses}
        glassesPos={glassesPos}
        glassesDrop={glassesDrop}
        rotate={rotate}
        sx={sx}
        sy={sy}
        overload={s.overload}
      />

      {/* Comic bubbles, stickers & gags */}
      {t >= 1.86 && t < 2.52 && (
        <Bubble x={x + 42} y={y - 12} w={86} h={34} text="开工!" scale={springPop(t, 1.86, 0.2)} />
      )}
      {t >= 5.38 && t < 6.22 && (
        <Bubble x={456} y={442} w={174} h={38} text="这段在发呆 zzz" scale={springPop(t, 5.38, 0.22)} />
      )}
      {t >= 6.52 && t < 7.22 && (
        <Sticker x={388} y={392} text="唰!" fill="#c89cf2" size={38} rotate={-11} scale={springPop(t, 6.52, 0.16)} />
      )}
      {t >= 7.03 && t < 7.55 && (
        <Sticker x={508} y={396} text="唰!" fill={GEM_PINK} size={36} rotate={9} scale={springPop(t, 7.03, 0.16)} />
      )}
      {t >= 7.95 && t < 8.48 && (
        <Bubble x={x + 42} y={y - 12} w={88} h={34} text="清爽!" scale={springPop(t, 7.95, 0.2)} />
      )}
      {t >= 9.19 && t < 9.95 && (
        <Sticker
          x={430}
          y={338}
          text="空心入网!"
          fill={TEAL}
          size={34}
          rotate={-6}
          scale={springPop(t, 9.19, 0.22)}
        />
      )}
      {/* Center-stage '?' & '撤销!' right beside phone & T-track! */}
      {t >= 12.95 && t < 13.52 && (
        <g transform={`translate(692 ${486 + Math.sin(t * 14) * 4}) scale(${springPop(t, 12.95, 0.2)})`}>
          <Sticker x={0} y={0} text="?" fill={GOLD} size={36} />
        </g>
      )}
      {t >= 13.86 && t < 14.55 && (
        <Sticker
          x={746}
          y={516}
          text="撤销!"
          fill={TEAL}
          size={36}
          rotate={7}
          scale={springPop(t, 13.86, 0.18)}
        />
      )}
      {t >= 15.0 && t < 15.62 && (
        <g transform={`translate(832 212) scale(${springPop(t, 15.0, 0.22)}) rotate(-12)`}>
          <rect x="-58" y="-26" width="126" height="45" rx="5" fill="#f2f7ff" fillOpacity=".88" stroke="#5b8def" strokeWidth="3.4" />
          <rect x="-52" y="-20" width="114" height="33" rx="3" fill="none" stroke="#5b8def" strokeWidth="1.3" />
          <Label x={5} y={6} anchor="middle" size={26} fill="#4b7be5" weight={700}>
            已修正
          </Label>
        </g>
      )}

      {/* Saturation OVERLOAD banner & '……太亮了' */}
      {t >= 17.02 && t < 18.18 && (
        <Sticker
          x={822}
          y={114}
          text="饱和度:拉满"
          fill="#ff68b4"
          size={44}
          rotate={-3}
          scale={springPop(t, 17.02, 0.2)}
        />
      )}
      {t >= 17.52 && t < 18.22 && (
        <Bubble x={x + 40} y={y - 10} w={118} h={34} text="……太亮了" scale={springPop(t, 17.52, 0.2)} />
      )}
      {t >= 19.22 && t < 20.12 && (
        <Bubble x={x + 42} y={y - 12} w={74} h={34} text="稳!" scale={springPop(t, 19.22, 0.2)} />
      )}

      {t >= 20.9 && t < 23.0 && (
        <Sticker
          x={252}
          y={442}
          text="卡点!"
          fill={TEAL}
          size={38}
          rotate={-7}
          scale={springPop(t, 20.9, 0.22) * (1 + s.beat * 0.14)}
        />
      )}

      {/* Export 99.9% stall -> BONK! -> 叮! */}
      {t >= 24.88 && t < 25.36 && (
        <Bubble x={x + 42} y={y - 10} w={68} h={34} text="..." scale={springPop(t, 24.88, 0.18)} />
      )}
      {t >= 25.44 && t < 26.02 && (
        <g transform={`translate(886 438) scale(${springPop(t, 25.44, 0.16)})`}>
          {Array.from({length: 8}, (_, i) => {
            const ang = (i / 8) * Math.PI * 2 + 0.18;
            return (
              <line
                key={i}
                x1={Math.cos(ang) * 74}
                y1={Math.sin(ang) * 42}
                x2={Math.cos(ang) * 102}
                y2={Math.sin(ang) * 58}
                stroke={INK}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            );
          })}
          <Sticker x={0} y={14} text="BONK!" fill={GOLD} size={52} rotate={-9} />
        </g>
      )}
      {t >= 25.82 && t < 26.35 && (
        <g>
          <Sticker
            x={950}
            y={128}
            text="叮!"
            fill="#8fe0b5"
            size={42}
            rotate={8}
            scale={springPop(t, 25.82, 0.18)}
          />
          {t < 26.25 && <SparkBurst x={1152} y={36} p={(t - 25.82) / 0.43} radius={58} />}
        </g>
      )}
    </g>
  );
};
