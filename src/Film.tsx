import React, {useEffect, useId, useState} from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {Art, ArtDefs} from './components/Artwork';
import {
  Arm,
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
  PAPER,
  RED,
  Star,
} from './components/Drawing';
import {EditorRobot, Settings, Sidebar, State, Sticker, Timeline, Toolbar} from './components/Editor';
import {Intro} from './components/Intro';
import {OutroOverlay} from './components/Outro';
import {
  FRAMES,
  INTRO_FRAMES,
  cameraAt,
  clamp,
  easeIn,
  impact,
  lerp,
  progress,
  progressOut,
  seed,
  shakeAt,
  springPop,
  stateAt,
} from './timeline';

const IntroCodeWindow = ({t}: {t: number}) => {
  if (t >= 1.12) return null;
  const pop = springPop(t, 0.0, 0.22, 1.4);
  const fly = progress(t, 0.68, 1.08);
  const flyEase = easeIn(fly);
  const x = lerp(640, 620, flyEase);
  const y = lerp(355, -140, flyEase);
  const rot = lerp(0, -11, flyEase);
  const sc = pop * lerp(1, 0.46, flyEase);

  const l1 = 'const 剪辑软件 = 哈基米.写代码()';
  const l2 = '剪辑软件.画出(时间轴, 轨道, 手机)';
  const l3 = '剪辑软件.运行()';
  const totalChars = Math.floor(clamp((t - 0.04) / 0.62) * (l1.length + l2.length + l3.length));
  const c1 = l1.slice(0, Math.min(l1.length, totalChars));
  const c2 = totalChars > l1.length ? l2.slice(0, Math.min(l2.length, totalChars - l1.length)) : '';
  const c3 = totalChars > l1.length + l2.length ? l3.slice(0, totalChars - l1.length - l2.length) : '';
  const lineWidth = (str: string) =>
    Array.from(str).reduce((acc, ch) => acc + (ch.charCodeAt(0) > 127 ? 23 : 12.2), 0);
  const cursorLine = totalChars <= l1.length ? 0 : totalChars <= l1.length + l2.length ? 1 : 2;
  const cursorX = 66 + lineWidth([c1, c2, c3][cursorLine]);

  return (
    <g transform={`translate(${x} ${y}) scale(${sc}) rotate(${rot}) translate(-325 -105)`} opacity={1 - flyEase * 0.9}>
      <Box x={0} y={0} w={650} h={210} r={12} fill="#fffef9" sw={2.6} />
      <path d="M2 34 H648" stroke={INK} strokeWidth="1.4" opacity=".4" />
      <rect x="2" y="2" width="646" height="32" rx="10" fill="#f2efe5" />
      {['#de8587', '#edcf77', '#94be99'].map((c, i) => (
        <circle key={c} cx={22 + i * 16} cy="18" r="5" fill={c} stroke={INK} strokeWidth="1.2" />
      ))}
      <Label x={325} y={23} size={15} fill="#88857a" anchor="middle">
        哈基米.js — 终端
      </Label>
      {[1, 2, 3].map((n, i) => (
        <Label key={n} x={24} y={84 + i * 44} size={17} fill="#b5b0a3">
          {n}
        </Label>
      ))}
      <Label x={64} y={84} size={23} fill={GEM_PURPLE} weight={700}>
        {c1.slice(0, 5)}
        <tspan fill={GEM_BLUE}>{c1.slice(5, 10)}</tspan>
        <tspan fill={INK}>{c1.slice(10, 13)}</tspan>
        <tspan fill={GEM_PINK}>{c1.slice(13, 16)}</tspan>
        <tspan fill={INK}>{c1.slice(16)}</tspan>
      </Label>
      {c2 && (
        <Label x={64} y={128} size={23} fill={GEM_BLUE} weight={700}>
          {c2.slice(0, 4)}
          <tspan fill={INK}>{c2.slice(4, 8)}</tspan>
          <tspan fill="#d49635">{c2.slice(8)}</tspan>
        </Label>
      )}
      {c3 && (
        <Label x={64} y={172} size={23} fill={GEM_BLUE} weight={700}>
          {c3.slice(0, 4)}
          <tspan fill={GEM_PURPLE}>{c3.slice(4)}</tspan>
        </Label>
      )}
      <rect
        x={Math.min(600, cursorX)}
        y={62 + cursorLine * 44}
        width="10"
        height="26"
        rx="2"
        fill={GEM_BLUE}
        opacity={Math.sin(t * 28) > -0.3 ? 0.88 : 0.25}
      />
      {/* Speed lines trailing underneath as it flies away */}
      {fly > 0.05 && (
        <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" opacity={fly * 0.7}>
          <line x1="230" y1="224" x2="275" y2="274" />
          <line x1="278" y1="222" x2="328" y2="278" />
          <line x1="336" y1="224" x2="378" y2="270" />
        </g>
      )}
    </g>
  );
};

const Phone = ({
  s,
  x = 535,
  y = 68,
  w = 200,
  h = 300,
  final = false,
}: {
  s: State;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  final?: boolean;
}) => {
  const id = useId().replace(/:/g, '');
  const focus = s.t > 5.3 && s.t < 7.15 && !final;
  const turn = progress(s.t, 10.22, 10.75);
  const spinning = s.t > 9.15 && s.t < 9.6 ? progressOut(s.t, 9.15, 9.6) * 360 : 0;
  const spinBlur = s.t > 9.15 && s.t < 9.56 ? Math.sin(((s.t - 9.15) / 0.41) * Math.PI) * 3 : 0;
  const cutPop =
    s.t >= 20.5 && s.t < 23.6
      ? 1 +
        Math.max(
          impact(s.t, 21.54, 0.22),
          impact(s.t, 22.04, 0.22),
          impact(s.t, 22.54, 0.22),
          impact(s.t, 23.04, 0.22),
        ) *
          0.16
      : 1;
  const likePop = 1 + impact(s.t, 28.55, 0.3) * 0.35;

  const filterStr = focus
    ? 'grayscale(1) blur(3.5px)'
    : s.screen === 'disco'
      ? `saturate(${s.saturation}) contrast(${1 + s.overload * 0.2}) brightness(${1 + s.overload * 0.1})`
      : spinBlur > 0.2
        ? `blur(${spinBlur.toFixed(1)}px)`
        : undefined;

  return (
    <g transform={`translate(${x} ${y}) scale(${w / 210} ${h / 314})`}>
      <Box x={0} y={0} w={210} h={314} r={26} fill="#2b2929" sw={2.8} />
      <rect x="5" y="4" width="200" height="305" rx="24" fill="#373437" stroke="#6a6155" strokeWidth="1.1" />
      <path d="M-2 59 v18 M-2 94 v23 M211 77 v36" stroke={INK} strokeWidth="2.7" strokeLinecap="round" />
      <defs>
        <clipPath id={id}>
          <rect x="11" y="11" width="188" height="292" rx="19" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <svg x="11" y="11" width="188" height="292" viewBox="0 0 200 300" preserveAspectRatio="none">
          {s.screen === 'black' ? (
            <g>
              <rect width="200" height="300" fill="#1e1e22" />
              <path d="M22 25 L178 25 L140 275 L15 275 Z" fill="#ffffff" opacity=".035" />
            </g>
          ) : (
            <g
              style={{filter: filterStr}}
              transform={`translate(100 150) scale(${cutPop}) rotate(${spinning}) translate(-100 -150)`}
            >
              <Art
                kind={s.kind}
                t={s.t}
                punch={s.punch}
                flash={s.flash}
                beat={s.beat}
                overload={s.overload}
              />
            </g>
          )}

          {/* Page-turn transition curl */}
          {s.t > 10.22 && s.t < 10.75 && (
            <g>
              <path d={`M200 ${300 * (1 - turn)} L${200 * (1 - turn)} 300 H200Z`} fill="#d2dfc8" stroke={INK} strokeWidth="1.3" />
              <path
                d={`M200 ${300 * (1 - turn)} Q${125 - 70 * turn} ${260 - 140 * turn} ${200 * (1 - turn)} 300Z`}
                fill="#fffceb"
                stroke="#787166"
                strokeWidth="1.2"
              />
            </g>
          )}

          {/* Phone-internal glitch bands */}
          {s.glitch > 0.05 &&
            Array.from({length: 9}, (_, i) => (
              <rect
                key={i}
                x={Math.sin(s.t * 80 + i * 3) * 16}
                y={i * 34}
                width="200"
                height={10 + (i % 3) * 6}
                fill={i % 2 ? '#ff6ad5' : '#5de6ff'}
                opacity={s.glitch * 0.55}
              />
            ))}

          {/* Camera autofocus loading overlay */}
          {focus && (
            <g>
              <path
                d="M31 63 v-15 h20 M170 63 v-15 h-20 M31 165 v15 h20 M170 165 v15 h-20"
                fill="none"
                stroke={INK}
                strokeWidth="5"
              />
              <path
                d="M31 63 v-15 h20 M170 63 v-15 h-20 M31 165 v15 h20 M170 165 v15 h-20"
                fill="none"
                stroke="#fffef4"
                strokeWidth="3"
              />
              <circle cx="100" cy="105" r="16" fill="none" stroke="#e2dfd1" strokeWidth="4" opacity=".6" />
              <path
                d="M100 89 a16 16 0 0 0 -13 25"
                fill="none"
                stroke="white"
                strokeWidth="4"
                transform={`rotate(${s.t * 240} 100 105)`}
              />
              <Sticker x={100} y={149} text="对焦中.." size={21} fill="#fffdf4" />
            </g>
          )}

          {/* Shiba Inu caption + red squiggly spellcheck + flying rejected typo '敬' on Ctrl+Z stomp! */}
          {s.kind === 'dog' && s.t >= 12.15 && (
            <g>
              <Sticker x={99} y={final ? 223 : 221} text={final ? '前方高能预警' : s.captionText} size={final ? 23 : 21} />
              {!final && s.captionTypo && (
                <path
                  d="M144 230 q4 -4 8 0 t8 0 t8 0"
                  fill="none"
                  stroke={RED}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}
              {!final && s.typoFly > 0 && s.typoFly < 0.99 && (
                <g
                  opacity={1 - s.typoFly * 0.85}
                  transform={`translate(${156 + s.typoFly * 82} ${221 - Math.sin(s.typoFly * Math.PI) * 74 + s.typoFly * 36}) rotate(${s.typoFly * 290}) scale(${1 + Math.sin(s.typoFly * Math.PI) * 0.35})`}
                >
                  <Sticker x={0} y={0} text="敬" size={23} fill="#ff7676" />
                </g>
              )}
            </g>
          )}

          {/* Ending short-video UI chrome */}
          {final && (
            <>
              <g fill="#fffcec" stroke={INK} strokeWidth="1.2">
                <circle cx="174" cy="49" r="14" fill="#eef3ff" stroke="#fff8ea" strokeWidth="2" />
                <path
                  d="M174 37 Q176 47 186 49 Q176 51 174 61 Q172 51 162 49 Q172 47 174 37 Z"
                  fill="url(#gemini-body)"
                  stroke={INK}
                  strokeWidth="1.2"
                />
                <ellipse cx="171.5" cy="48.5" rx="1.2" ry="2.4" fill={INK} stroke="none" />
                <ellipse cx="176.5" cy="48.5" rx="1.2" ry="2.4" fill={INK} stroke="none" />
                <circle cx="174" cy="64" r="5" fill="#ec747b" stroke="none" />
                <g transform={`translate(174 98) scale(${likePop}) translate(-174 -98)`}>
                  <Heart x={174} y={98} s={0.72} fill={s.t >= 28.55 ? '#ff6495' : '#e795ae'} />
                </g>
                <rect x="164" y="133" width="21" height="14" rx="5" fill="#fffdf3" />
                <path d="M168 146 v5 l6 -5" fill="#fffdf3" />
                <path d="M169 139 h1 m4 0 h1 m4 0 h1" strokeWidth="2" />
                <path d="M164 188 q3 -13 15 -15 v-5 l11 9 -11 9 v-5 q-9 -1 -15 7Z" />
              </g>
              <Label x={175} y={119} size={10} fill="white" stroke={INK} strokeWidth={2} paintOrder="stroke" anchor="middle">
                {s.t < 28.55 ? '9.7w' : '10.2w'}
              </Label>
              <Label x={175} y={163} size={10} fill="white" stroke={INK} strokeWidth={2} paintOrder="stroke" anchor="middle">
                2333
              </Label>
              <Label x={175} y={201} size={10} fill="white" stroke={INK} strokeWidth={2} paintOrder="stroke" anchor="middle">
                分享
              </Label>
              {s.kind === 'disco' && (
                <Sticker
                  x={99}
                  y={125}
                  text="拿捏了!"
                  size={35}
                  rotate={-5}
                  scale={springPop(s.t, 28.5, 0.25) * (1 + s.beat * 0.08)}
                />
              )}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  x={12 + seed(i + 860) * 145}
                  y={18 + seed(i + 670) * 238}
                  r={3 + seed(i + 860) * 6}
                  fill={i % 2 ? GOLD : '#dceaff'}
                  opacity={0.65 + 0.35 * Math.sin(s.t * 5 + i)}
                />
              ))}
              <Label x={11} y={269} size={12} fill="white" stroke={INK} strokeWidth={2} paintOrder="stroke" weight={700}>
                @哈基米 · Gemini 4
              </Label>
              <Label x={11} y={287} size={10} fill="white" stroke={INK} strokeWidth={1.5} paintOrder="stroke">
                #AI剪辑 #卡点 #code2video
              </Label>
            </>
          )}
        </svg>
      </g>
      <rect x="85" y="17" width="39" height="11" rx="5.5" fill="#242324" />
      {!final && (
        <g>
          <Label x={75} y={336} size={14} fill="#7c7e72" anchor="middle">
            Ⅰ◀
          </Label>
          <circle cx="106" cy="331" r="10" fill="none" stroke="#7c7e72" strokeWidth="1.5" />
          <Label x={106} y={336} size={14} fill="#7c7e72" anchor="middle">
            {s.t > 5 ? 'Ⅱ' : '▶'}
          </Label>
          <Label x={137} y={336} size={14} fill="#7c7e72" anchor="middle">
            ▶Ⅰ
          </Label>
        </g>
      )}
    </g>
  );
};

const Ending = ({s, outroFade = 1, hideMascot = false}: {s: State; outroFade?: number; hideMascot?: boolean}) => {
  const p = s.ending;
  const notePop = springPop(s.t, 26.35, 0.34, 1.5);
  const titleChars = Math.floor(progress(s.t, 27.95, 28.65) * 9);
  const hopIn = progressOut(s.t, 26.25, 26.95);
  const botX = lerp(918, 966, hopIn);
  const botY = 478 - Math.abs(Math.sin(hopIn * Math.PI * 2)) * 28 * (1 - hopIn) - (s.t > 27 ? s.beat * 8 : 0);
  const waving = s.t > 28.55;

  return (
    <g>
      <g opacity={outroFade}>
        <Phone
          s={s}
          x={lerp(535, 450, p)}
          y={lerp(68, 130, p)}
          w={lerp(200, 300, p)}
          h={lerp(300, 464, p)}
          final={p > 0.5}
        />
        <g
          opacity={clamp(notePop)}
          transform={`translate(${lerp(-60, 0, clamp(notePop))} 0) translate(228 327) scale(${notePop}) rotate(-1.4) translate(-228 -327)`}
        >
          <Box x={47} y={166} w={362} h={322} fill="#fffefa" r={9} sw={2.1} />
          {Array.from({length: 7}, (_, i) => (
            <path key={i} d={`M61 ${227 + i * 42} H390`} stroke="#e6e3db" strokeWidth="1" />
          ))}
          <path d="M181 159 H274 L273 181 H179Z" fill="#9fbdf8" opacity=".76" />
          <path d="M186 162 H269" stroke="#7b9de8" opacity=".55" strokeWidth="2" />
          <Label x={73} y={248} size={34} fill="#666760">
            {'30 秒剪完，'.slice(0, Math.floor(progress(s.t, 26.7, 27.65) * 8))}
          </Label>
          <g opacity={s.t >= 27.95 ? 1 : 0}>
            <Label x={75} y={359} size={63} fill="#282925" fontStyle="italic">
              {'Gemini 4'.slice(0, titleChars)}
            </Label>
            <path
              d="M72 387 Q229 365 380 382"
              fill="none"
              stroke="url(#gemini-underline)"
              strokeWidth="5.5"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - progress(s.t, 28.45, 28.95)}
            />
          </g>
          <g opacity={progress(s.t, 28.95, 29.32)}>
            <Label x={144} y={452} size={30} fill="#78786e">
              — 哈基米 收工
            </Label>
            <Star x={374} y={438} r={12.5 + s.beat * 2} fill="url(#gemini-body)" />
          </g>
        </g>
      </g>

      {/* Bouncing & waving Gemini mascot at bottom-right (handed off seamlessly to OutroOverlay) */}
      {!hideMascot && (
        <g opacity={p}>
          {s.t >= 26.85 && s.t < 27.3 && <DustPuff x={1020} y={576} p={(s.t - 26.85) / 0.45} scale={1.15} />}
          {waving && <Arm x1={1054} y1={530} x2={1104 + Math.sin(s.t * 15) * 7} y2={478} />}
          <GeminiSprite
            x={botX}
            y={botY}
            s={1.2}
            t={s.t}
            glasses
            glassesPos="brow"
            mood={s.t > 28.6 ? 'wink' : 'happy'}
            armActive={waving}
            sx={1 + s.beat * 0.06}
            sy={1 - s.beat * 0.05}
          />
          {waving && <Star x={1126} y={472} r={7.5 + s.beat * 2.5} fill={GOLD} />}
        </g>
      )}

      {/* Festive confetti */}
      {!hideMascot && (
        <g opacity={progress(s.t, 26.25, 26.65)}>
          {Array.from({length: 38}, (_, i) => {
            const x = 310 + seed(i + 800) * 940,
              y = (((s.t - 26) * (28 + seed(i + 500) * 52) + seed(i + 800) * 560) % 740) - 25;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={3 + seed(i) * 5}
                height="4.5"
                transform={`rotate(${s.t * 60 + i * 21} ${x} ${y})`}
                fill={[GEM_BLUE, GEM_PURPLE, GOLD, GEM_PINK, '#7ebdb3'][i % 5]}
                stroke={INK}
                strokeWidth=".65"
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

export type FilmProps = {audioSrc?: string; claudeSrc?: string};

export const Film = ({audioSrc, claudeSrc}: FilmProps) => {
  const frame = useCurrentFrame();
  const [fontHandle] = useState(() => delayRender('等待本地手写字体'));
  useEffect(() => {
    document.fonts.load('20px Wenkai').then(() => continueRender(fontHandle)).catch(cancelRender);
  }, [fontHandle]);

  const inIntro = frame < INTRO_FRAMES;
  const mainFrame = clamp(frame - INTRO_FRAMES, 0, FRAMES - 1);
  const inOutro = frame >= INTRO_FRAMES + FRAMES;
  const outroFrame = Math.max(0, frame - INTRO_FRAMES - FRAMES);
  const outroFade = inOutro ? 1 - progress(outroFrame / 30, 0.06, 0.58) : 1;

  const s = stateAt(mainFrame),
    camera = cameraAt(mainFrame),
    shake = shakeAt(s.t);

  const draw = progressOut(s.t, 0.88, 1.48);
  const toolbarPop = springPop(s.t, 0.85, 0.25, 1.3);
  const sidebarPop = springPop(s.t, 1.18, 0.28, 1.5);
  const phonePop = springPop(s.t, 1.24, 0.3, 1.6);
  const settingsPop = springPop(s.t, 1.32, 0.28, 1.5);
  const timelinePop = springPop(s.t, 1.4, 0.3, 1.4);

  const editorScene = (
    <g
      transform={`translate(${camera.x + shake.dx} ${camera.y + shake.dy}) rotate(${shake.rot} 640 360) scale(${camera.zoom})`}
      style={
        s.overload > 0.02
          ? {filter: `saturate(${(1 + s.overload * 1.45).toFixed(2)}) contrast(${(1 + s.overload * 0.16).toFixed(2)})`}
          : undefined
      }
    >
      <g opacity={1 - s.ending * 0.73}>
        {s.t >= 0.82 && <Box x={1} y={1} w={1278} h={718} fill={PAPER} r={16} sw={2.3} opacity={progressOut(s.t, 0.82, 1.08)} />}

        {/* Staggered spring-popping editor panels */}
        {toolbarPop > 0 && (
          <g transform={`translate(640 35) scale(${toolbarPop}) translate(-640 -35)`}>
            <Toolbar s={s} />
          </g>
        )}

        {/* Pencil sketching left sidebar before panels finish popping */}
        {s.t >= 0.86 && s.t < 1.55 && (
          <g>
            <rect x="26" y="66" width="254" height="314" rx="12" fill="#eee9df" opacity={draw * 0.65} />
            <rect
              x="26"
              y="66"
              width="254"
              height="314"
              rx="12"
              fill="none"
              stroke={INK}
              strokeWidth="2.5"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - draw}
            />
            <g
              transform={`translate(${s.t < 1.18 ? lerp(45, 280, progress(s.t, 0.88, 1.18)) : 280} ${s.t < 1.18 ? 66 : lerp(66, 375, progress(s.t, 1.18, 1.48))}) rotate(-28)`}
            >
              <path d="M0 0 h22 v7 H0 l-7 -3.5Z" fill={GOLD} stroke={INK} strokeWidth="1.4" />
              <path d="M18 0 h5 v7 h-5" fill="#b49cf2" stroke={INK} />
            </g>
          </g>
        )}

        {sidebarPop > 0 && (
          <g transform={`translate(153 223) scale(${sidebarPop}) translate(-153 -223)`}>
            <Sidebar s={s} />
          </g>
        )}
        {settingsPop > 0 && (
          <g transform={`translate(1127 223) scale(${settingsPop}) translate(-1127 -223)`}>
            <Settings s={s} />
          </g>
        )}
        {timelinePop > 0 && (
          <g transform={`translate(640 547) scale(${timelinePop}) translate(-640 -547)`}>
            <Timeline s={s} />
          </g>
        )}
        {s.ending === 0 && phonePop > 0 && (
          <g transform={`translate(635 218) scale(${phonePop}) translate(-635 -218)`}>
            <Phone s={s} />
          </g>
        )}
        <EditorRobot s={s} />
      </g>
    </g>
  );

  const resolvedAudio = audioSrc
    ? audioSrc.startsWith('http') || audioSrc.startsWith('./') || audioSrc.startsWith('/')
      ? audioSrc
      : staticFile(audioSrc)
    : undefined;

  return (
    <AbsoluteFill style={{backgroundColor: PAPER}}>
      {resolvedAudio && <Audio src={resolvedAudio} />}
      {inIntro ? (
        <Intro frame={frame} claudeSrc={claudeSrc} />
      ) : (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1280 720"
          xmlns="http://www.w3.org/2000/svg"
          style={{width: '100%', height: '100%', fontFamily: 'Wenkai, cursive'}}
        >
          <ArtDefs />
          <rect width="1280" height="720" fill={PAPER} />

          {/* Main editor scene (with authentic full-screen RGB chromatic split during glitch!) */}
          <g opacity={inOutro ? 0.55 + outroFade * 0.45 : 1}>
            {s.glitch > 0.08 ? (
              <g>
                {editorScene}
                <g
                  transform={`translate(${-s.glitch * 12} ${Math.sin(s.t * 95) * 3})`}
                  opacity={s.glitch * 0.36}
                  style={{mixBlendMode: 'multiply', filter: 'hue-rotate(155deg) saturate(3)'}}
                >
                  {editorScene}
                </g>
                <g
                  transform={`translate(${s.glitch * 12} ${-Math.sin(s.t * 85) * 3})`}
                  opacity={s.glitch * 0.36}
                  style={{mixBlendMode: 'multiply', filter: 'hue-rotate(-55deg) saturate(3)'}}
                >
                  {editorScene}
                </g>
                {/* Full-screen horizontal scanline glitch slices */}
                {Array.from({length: 12}, (_, i) => {
                  const sy = (seed(i + Math.floor(s.t * 30) * 13) * 700) | 0;
                  const sh = 6 + (i % 4) * 7;
                  return (
                    <rect
                      key={i}
                      x={0}
                      y={sy}
                      width="1280"
                      height={sh}
                      fill={i % 3 === 0 ? '#5ce1ff' : i % 3 === 1 ? '#ff6ad5' : '#fff78c'}
                      opacity={s.glitch * 0.24}
                    />
                  );
                })}
              </g>
            ) : (
              editorScene
            )}
          </g>

          {/* Opening terminal code editor */}
          <IntroCodeWindow t={s.t} />

          {/* Ending foreground showcase */}
          {s.ending > 0 && <Ending s={s} outroFade={outroFade} hideMascot={inOutro} />}

          {/* 3-second Social CTA Outro Overlay */}
          {inOutro && <OutroOverlay outroFrame={outroFrame} />}

          {/* Subtle hand-drawn paper grain */}
          <rect width="1280" height="720" fill="url(#paper-grain)" pointerEvents="none" opacity=".52" />
        </svg>
      )}
    </AbsoluteFill>
  );
};
