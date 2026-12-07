export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;
export const INTRO_FRAMES = 180; // 6.0s Hook
export const FRAMES = 900; // 30.0s Main Film
export const OUTRO_FRAMES = 90; // 3.0s Social CTA Outro
export const FULL_FRAMES = INTRO_FRAMES + FRAMES + OUTRO_FRAMES; // 1170 frames = 39.0s
export const DURATION = FRAMES / FPS;
export const FULL_DURATION = FULL_FRAMES / FPS;

export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
export const ease = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const easeOut = (x: number) => { const t = clamp(x); return 1 - (1 - t) * (1 - t) * (1 - t); };
export const easeIn = (x: number) => { const t = clamp(x); return t * t * t; };
export const backOut = (x: number, s = 1.75) => {
  const t = clamp(x) - 1;
  return 1 + (s + 1) * t * t * t + s * t * t;
};
export const progress = (t: number, a: number, b: number) => ease((t - a) / (b - a));
export const progressOut = (t: number, a: number, b: number) => easeOut((t - a) / (b - a));
export const springPop = (t: number, start: number, dur = 0.28, overshoot = 1.9) => {
  if (t <= start) return 0;
  const u = clamp((t - start) / dur);
  return backOut(u, overshoot);
};
export const impact = (t: number, at: number, dur = 0.35) => {
  if (t < at || t > at + dur) return 0;
  const u = (t - at) / dur;
  return (1 - u) * (1 - u);
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const seed = (i: number) => { const n = Math.sin(i * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };

/** 120 BPM pulse locked to soundtrack.m4a (0.50s period, +0.04s phase). */
export const beatPulse = (t: number, period = 0.5, offset = 0.04) => {
  if (t < offset) return 0;
  const phase = ((t - offset) % period) / period;
  return Math.pow(1 - phase, 3.2);
};

export type ClipKind = 'night' | 'ramen' | 'dog' | 'disco';
export type PhoneScreen = ClipKind | 'black';

export const SECTIONS = [
  {start: 0, end: 2.2, label: '代码开场与画出界面'},
  {start: 2.2, end: 5.2, label: '抛入素材与卷轴音轨'},
  {start: 5.2, end: 8.2, label: '美工刀双斩与扔进垃圾桶'},
  {start: 8.2, end: 11.8, label: '转场投篮与全屏故障'},
  {start: 11.8, end: 15.6, label: '错字撤销与已修正印章'},
  {start: 15.6, end: 20.5, label: '滑条联动与饱和度爆表'},
  {start: 20.5, end: 23.6, label: '120BPM墨镜卡点蹦迪'},
  {start: 23.6, end: 26.2, label: '99.999%卡死与BONK完成'},
  {start: 26.2, end: 30, label: '成片展示与手写收工'},
] as const;

const SHAKE_EVENTS: Array<[number, number, number]> = [
  [1.84, 5, 0.22],
  [2.54, 4, 0.16],
  [3.04, 4, 0.16],
  [3.54, 4, 0.16],
  [4.04, 4.5, 0.18],
  [6.54, 7, 0.22],
  [7.05, 8, 0.24],
  [7.49, 10, 0.30],
  [9.19, 6, 0.22],
  [11.30, 13, 0.38],
  [13.84, 8, 0.22],
  [14.12, 8, 0.22],
  [15.05, 11, 0.28],
  [17.05, 10, 0.32],
  [20.54, 4, 0.16],
  [21.04, 4, 0.16],
  [21.54, 5, 0.18],
  [22.04, 5, 0.18],
  [22.54, 5, 0.18],
  [23.04, 5, 0.18],
  [24.04, 6, 0.18],
  [25.44, 18, 0.38],
  [25.84, 7, 0.24],
];

export const shakeAt = (t: number) => {
  let dx = 0, dy = 0, rot = 0;
  for (let i = 0; i < SHAKE_EVENTS.length; i++) {
    const [at, amp, dur] = SHAKE_EVENTS[i];
    const env = impact(t, at, dur);
    if (env > 0) {
      const freq = 58 + i * 7;
      dx += Math.sin((t - at) * freq) * amp * env;
      dy += Math.cos((t - at) * (freq * 1.31)) * amp * 0.72 * env;
      rot += Math.sin((t - at) * (freq * 0.9)) * amp * 0.08 * env;
    }
  }
  return {dx, dy, rot};
};

/** All visual state comes from the current frame, including reverse seeking. */
export const stateAt = (frame: number) => {
  const t = clamp(frame, 0, FRAMES - 1) / FPS;
  const beat = t >= 2.0 ? beatPulse(t, 0.5, 0.04) : 0;
  const ending = progress(t, 26.05, 26.65);

  let screen: PhoneScreen = 'night';
  if (t < 2.54) screen = 'black';
  else if (t < 5.25) screen = 'night';
  else if (t < 10.30) screen = 'ramen';
  else if (t < 11.30) screen = 'dog';
  else if (t < 12.15) screen = 'disco';
  else if (t < 15.55) screen = 'dog';
  else if (t < 20.54) screen = 'disco';
  else if (t < 21.54) screen = 'disco';
  else if (t < 22.04) screen = 'dog';
  else if (t < 22.54) screen = 'ramen';
  else if (t < 23.04) screen = 'night';
  else if (t < 26.20) screen = 'disco';
  else if (t < 27.05) screen = 'night';
  else if (t < 27.75) screen = 'ramen';
  else if (t < 28.50) screen = 'dog';
  else screen = 'disco';

  const kind: ClipKind = screen === 'black' ? 'night' : screen;

  // Boring clip cut & snappy 0.18s magnetic snap closure right as trash slam lands
  const cut = progressOut(t, 7.46, 7.66);

  // Caption typing with intentional typo ('前方高能预敬') -> Ctrl+Z kicks '敬' flying out -> '前方高能预警'
  let captionText = '';
  let captionTypo = false;
  let typoFly = 0; // 0..1 flying-off animation for rejected char '敬'
  if (t >= 12.15 && t < 13.86) {
    const n = clamp(Math.floor(((t - 12.15) / 1.05) * 6) + 1, 1, 6);
    captionText = '前方高能预敬'.slice(0, n);
    captionTypo = n === 6;
  } else if (t >= 13.86 && t < 14.34) {
    captionText = '前方高能预';
    typoFly = progressOut(t, 13.86, 14.28);
  } else if (t >= 14.34) {
    captionText = '前方高能预警';
  }
  const captionLength = captionText.length;

  // Playhead progression
  const editingPosition =
    t < 5.0 ? 0 :
    t < 8.2 ? lerp(2.4, 4.6, progress(t, 5.0, 8.2)) :
    t < 11.8 ? lerp(2.4, 6.2, progress(t, 8.2, 11.8)) :
    t < 15.6 ? lerp(5.6, 7.4, progress(t, 11.8, 15.6)) :
    t < 20.5 ? lerp(7.4, 9.6, progress(t, 15.6, 20.5)) :
    t < 23.6 ? lerp(2.0, 10.4, progress(t, 20.5, 23.6)) :
    10.4;

  // Live right-panel sliders driving phone + full-screen overload
  const flash =
    t < 15.70 ? 0 :
    t < 16.25 ? lerp(0, 0.78, progressOut(t, 15.70, 16.25)) :
    t < 16.50 ? lerp(0.78, 0.70, progress(t, 16.25, 16.50)) :
    0.70;

  const saturation =
    t < 16.82 ? 1.0 :
    t < 17.08 ? lerp(1.0, 3.0, progressOut(t, 16.82, 17.08)) :
    t < 18.08 ? 3.0 :
    t < 18.38 ? lerp(3.0, 1.10, progress(t, 18.08, 18.38)) :
    1.10;

  const overload =
    t < 16.95 ? 0 :
    t < 17.12 ? progressOut(t, 16.95, 17.12) :
    t < 18.08 ? 1 :
    t < 18.32 ? 1 - progress(t, 18.08, 18.32) :
    0;

  const punch =
    t < 18.55 ? 0 :
    t < 19.15 ? lerp(0, 0.60, progressOut(t, 18.55, 19.15)) :
    0.60;

  const glitch =
    t >= 11.24 && t <= 11.72
      ? Math.sin(clamp((t - 11.24) / 0.48) * Math.PI)
      : 0;

  // Export progress with comedic 99.9% -> 99.999% stall -> BONK! -> Done
  let exportProgress = 0;
  let exportText = '↥ 导出';
  let exportPhase: 'idle' | 'rendering' | 'stuck' | 'done' = 'idle';
  if (t >= 23.95 && t < 24.85) {
    exportPhase = 'rendering';
    exportProgress = lerp(0, 0.98, progressOut(t, 23.95, 24.85));
    exportText = `渲染中 ${Math.round(exportProgress * 100)}%`;
  } else if (t >= 24.85 && t < 25.32) {
    exportPhase = 'stuck';
    exportProgress = 0.999;
    exportText = '渲染中 99.9%';
  } else if (t >= 25.32 && t < 25.82) {
    exportPhase = 'stuck';
    exportProgress = 0.99999;
    exportText = '渲染中 99.999%';
  } else if (t >= 25.82) {
    exportPhase = 'done';
    exportProgress = 1;
    exportText = '完成 ✓';
  }

  // Dynamic camera choreography (matches original push-ins and pans)
  const shots: Array<[number, number, number, number]> = [
    [0.0, 1.0, 0, 0],
    [2.1, 1.0, 0, 0],
    [2.45, 1.12, -8, -72],
    [5.10, 1.12, -8, -72],
    [5.45, 1.28, -22, -155],
    [7.95, 1.28, -22, -155],
    [8.30, 1.24, 2, -84],
    [11.65, 1.24, 2, -84],
    [12.00, 1.28, -135, -86],
    [15.40, 1.28, -135, -86],
    [15.75, 1.32, -452, -14],
    [20.00, 1.32, -452, -14],
    [20.45, 1.05, -36, -54],
    [23.35, 1.05, -36, -54],
    [23.70, 1.24, -415, -6],
    [25.95, 1.24, -415, -6],
    [26.25, 1.0, 0, 0],
    [30.0, 1.0, 0, 0],
  ];
  const next = shots.findIndex((k) => k[0] > t);
  const a = shots[Math.max(0, next - 1)];
  const b = shots[next < 0 ? shots.length - 1 : next];
  const mix = progress(t, a[0], b[0]);
  const zoom = lerp(a[1], b[1], mix);
  const focusX = lerp(a[2], b[2], mix);
  const focusY = lerp(a[3], b[3], mix);

  return {
    t,
    beat,
    screen,
    kind,
    cut,
    ending,
    captionText,
    captionLength,
    captionTypo,
    typoFly,
    editingPosition,
    tab: t < 8.2 ? 0 : t < 11.75 ? 1 : 2,
    zoom,
    focusX,
    focusY,
    flash,
    saturation,
    overload,
    punch,
    glitch,
    exportProgress,
    exportText,
    exportPhase,
  };
};

export const cameraAt = (frame: number) => {
  // Shorter 7-frame smoothing keeps camera punchy while staying silky smooth
  const from = Math.max(0, frame - 7);
  let z = 0, x = 0, y = 0, sum = 0;
  for (let f = from; f <= frame; f++) {
    const w = f - from + 1;
    const s = stateAt(f);
    z += s.zoom * w;
    x += s.focusX * w;
    y += s.focusY * w;
    sum += w;
  }
  return {zoom: z / sum, x: x / sum, y: y / sum};
};
