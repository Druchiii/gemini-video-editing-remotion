import React from 'react';
import {clamp, lerp, seed} from '../timeline';

export const INK = '#302d27';
export const PAPER = '#f6f3e9';
export const TEAL = '#6bc7cf';
export const GOLD = '#f2cf65';
export const RED = '#e25454';
export const GEM_BLUE = '#5b8def';
export const GEM_PURPLE = '#8f72e8';
export const GEM_PINK = '#d784c9';

export type Mood =
  | 'happy'
  | 'wink'
  | 'focus'
  | 'sleep'
  | 'confused'
  | 'shock'
  | 'squint'
  | 'sweat'
  | 'excited'
  | 'smug';

export const Label = ({
  x,
  y,
  children,
  size = 17,
  fill = INK,
  anchor = 'start',
  weight = 400,
  ...rest
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
} & React.SVGProps<SVGTextElement>) => (
  <text
    x={x}
    y={y}
    fill={fill}
    fontFamily="Wenkai, cursive"
    fontSize={size}
    fontWeight={weight}
    textAnchor={anchor}
    {...rest}
  >
    {children}
  </text>
);

export const Box = ({
  x,
  y,
  w,
  h,
  r = 8,
  fill = PAPER,
  stroke = INK,
  sw = 2.3,
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  stroke?: string;
  sw?: number;
  opacity?: number;
}) => (
  <g opacity={opacity}>
    <rect x={x + 1.8} y={y + 1.6} width={w} height={h} rx={r} fill={stroke} opacity=".09" />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={sw} />
    <path
      d={`M ${x + r + 3} ${y + 1.4} Q ${x + w * 0.52} ${y - 1} ${x + w - r} ${y + 1} M ${x + 1} ${y + r} Q ${x - 1} ${y + h * 0.6} ${x + 1.8} ${y + h - r}`}
      fill="none"
      stroke={stroke}
      strokeWidth=".55"
      opacity=".38"
    />
  </g>
);

export const Star = ({
  x,
  y,
  r = 7,
  fill = '#fff9d8',
  opacity = 1,
}: {
  x: number;
  y: number;
  r?: number;
  fill?: string;
  opacity?: number;
}) => (
  <path
    d={`M${x} ${y - r} Q${x + 1} ${y - 1} ${x + r} ${y} Q${x + 1} ${y + 1} ${x} ${y + r} Q${x - 1} ${y + 1} ${x - r} ${y} Q${x - 1} ${y - 1} ${x} ${y - r}Z`}
    fill={fill}
    stroke={INK}
    strokeWidth="1"
    opacity={opacity}
  />
);

export const Heart = ({
  x,
  y,
  s = 1,
  fill = '#e795ae',
}: {
  x: number;
  y: number;
  s?: number;
  fill?: string;
}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 5 C-17 -7 -13 -20 -5 -19 C-1 -19 0 -13 0 -13 C1 -22 16 -23 13 -9 C11 -2 5 3 0 8Z"
    fill={fill}
    stroke={INK}
    strokeWidth="2.2"
  />
);

export const DustPuff = ({
  x,
  y,
  p,
  scale = 1,
}: {
  x: number;
  y: number;
  p: number;
  scale?: number;
}) => {
  if (p <= 0 || p >= 1) return null;
  const op = (1 - p) * 0.88;
  const spread = p * 26 * scale;
  const r = (5 + p * 7) * scale;
  return (
    <g opacity={op} fill="#fffef8" stroke={INK} strokeWidth="1.4">
      <circle cx={x - spread} cy={y - p * 8 * scale} r={r} />
      <circle cx={x - spread * 0.45} cy={y - p * 14 * scale} r={r * 0.72} />
      <circle cx={x + spread} cy={y - p * 7 * scale} r={r * 0.92} />
      <circle cx={x + spread * 0.5} cy={y - p * 13 * scale} r={r * 0.65} />
    </g>
  );
};

export const SparkBurst = ({
  x,
  y,
  p,
  radius = 34,
  colors = [GOLD, GEM_BLUE, GEM_PINK, '#ffffff'],
}: {
  x: number;
  y: number;
  p: number;
  radius?: number;
  colors?: string[];
}) => {
  if (p <= 0 || p >= 1) return null;
  const op = 1 - p * p;
  return (
    <g opacity={op}>
      {Array.from({length: 8}, (_, i) => {
        const ang = (i / 8) * Math.PI * 2 + 0.25;
        const d = (0.3 + p * 0.9) * radius * (0.75 + seed(i + 17) * 0.45);
        const sx = x + Math.cos(ang) * d;
        const sy = y + Math.sin(ang) * d;
        const sr = (1 - p) * (4.5 + (i % 3) * 1.8);
        return i % 2 === 0 ? (
          <Star key={i} x={sx} y={sy} r={sr} fill={colors[i % colors.length]} />
        ) : (
          <line
            key={i}
            x1={x + Math.cos(ang) * (d * 0.55)}
            y1={y + Math.sin(ang) * (d * 0.55)}
            x2={sx}
            y2={sy}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

/** Gemini Sparkle Telekinesis beam — replaces awkward long rubber arms for distant UI control! */
export const TelekinesisBeam = ({
  x1,
  y1,
  x2,
  y2,
  t,
  overload = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  overload?: boolean;
}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const arch = Math.min(58, dist * 0.14) * (dy < 0 ? 1 : -1) + Math.sin(t * 14) * 7;
  const cx = (x1 + x2) / 2 + nx * arch;
  const cy = (y1 + y2) / 2 + ny * arch;

  // Build jagged lightning path when saturated overload hits!
  let beamPath = `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
  if (overload) {
    const segs = 10;
    const pts: string[] = [`M${x1} ${y1}`];
    for (let i = 1; i < segs; i++) {
      const u = i / segs;
      const bx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x2;
      const by = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * cy + u * u * y2;
      const zig = (i % 2 ? 1 : -1) * (10 + Math.sin(t * 45 + i * 2) * 5);
      pts.push(`L${(bx + nx * zig).toFixed(1)} ${(by + ny * zig).toFixed(1)}`);
    }
    pts.push(`L${x2} ${y2}`);
    beamPath = pts.join(' ');
  }

  // Animated particles flowing smoothly from fingertip to target
  const particleCount = Math.max(4, Math.min(8, Math.floor(dist / 75)));
  return (
    <g>
      {/* Soft luminous outer glow ribbon */}
      <path
        d={beamPath}
        fill="none"
        stroke={overload ? '#ff5577' : '#85a6ff'}
        strokeWidth={overload ? 11 : 9}
        strokeLinecap="round"
        opacity={overload ? 0.35 : 0.24}
      />
      {/* Crisp animated dashed magic thread */}
      <path
        d={beamPath}
        fill="none"
        stroke={overload ? RED : GEM_PURPLE}
        strokeWidth={overload ? 4.2 : 3.2}
        strokeLinecap="round"
        strokeDasharray={overload ? undefined : '10 9'}
        strokeDashoffset={-t * 110}
      />
      {/* Inner white-gold core shimmer */}
      <path
        d={beamPath}
        fill="none"
        stroke={overload ? '#fff0a0' : '#eef5ff'}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeDasharray={overload ? undefined : '6 13'}
        strokeDashoffset={-t * 110}
        opacity=".85"
      />
      {/* Flowing mini Gemini sparkles along the curve */}
      {Array.from({length: particleCount}, (_, i) => {
        const u = ((t * 1.45 + i / particleCount) % 0.88) + 0.06;
        const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x2;
        const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * cy + u * u * y2;
        const offset = Math.sin(u * 12 + t * 10 + i) * 7;
        return (
          <Star
            key={i}
            x={px + nx * offset}
            y={py + ny * offset}
            r={3.5 + Math.sin(u * Math.PI) * 3.5}
            fill={overload ? GOLD : i % 2 ? '#fff4b8' : '#b7d4ff'}
            opacity={0.9}
          />
        );
      })}
      {/* Origin fingertip magic sparkle */}
      <Star x={x1} y={y1} r={8 + Math.sin(t * 20) * 1.8} fill={overload ? GOLD : '#dceaff'} />
      {/* Target magic sparkle grabber cursor */}
      <g transform={`translate(${x2} ${y2}) rotate(${t * (overload ? 220 : 90)})`}>
        <circle
          cx={0}
          cy={0}
          r={13 + Math.sin(t * 16) * 2}
          fill="none"
          stroke={overload ? RED : GEM_BLUE}
          strokeWidth="2.4"
          strokeDasharray="6 5"
          opacity=".9"
        />
        <Star x={0} y={0} r={9.5} fill={overload ? GOLD : 'url(#gemini-body)'} />
      </g>
    </g>
  );
};

/** Cute short stardust trail behind 哈基米 when zipping/flying between spots! */
export const StardustTrail = ({x, y, dx, dy, t}: {x: number; y: number; dx: number; dy: number; t: number}) => (
  <g>
    {[1, 2, 3, 4].map((i) => {
      const k = i * 0.25;
      return (
        <Star
          key={i}
          x={x - dx * k + Math.sin(t * 24 + i * 2) * 5}
          y={y - dy * k + Math.cos(t * 20 + i) * 5}
          r={6.5 - i * 1.1}
          fill={i % 2 ? GOLD : '#b8d5ff'}
          opacity={0.85 - i * 0.16}
        />
      );
    })}
  </g>
);

export const Bubble = ({
  x,
  y,
  w,
  h = 36,
  text,
  scale = 1,
  tailX = 0.5,
  fontSize = 18,
  fill = '#fffdf5',
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  text: string;
  scale?: number;
  tailX?: number;
  fontSize?: number;
  fill?: string;
}) => {
  if (scale <= 0.01) return null;
  const tx = w * tailX;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d={`M${-w / 2 + 10} ${-h} H${w / 2 - 10} Q${w / 2} ${-h} ${w / 2} ${-h + 10} V-10 Q${w / 2} 0 ${w / 2 - 10} 0 H${tx - w / 2 + 8} L${tx - w / 2} 11 L${tx - w / 2 - 8} 0 H${-w / 2 + 10} Q${-w / 2} 0 ${-w / 2} -10 V${-h + 10} Q${-w / 2} ${-h} ${-w / 2 + 10} ${-h} Z`}
        fill={fill}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <Label x={0} y={-h / 2 + fontSize * 0.36} size={fontSize} anchor="middle" weight={700}>
        {text}
      </Label>
    </g>
  );
};

export const CraftKnife = ({x, y, angle = 0}: {x: number; y: number; angle?: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
    <path d="M18 -5 L38 -5 L44 3 L18 3 Z" fill="#eef2f8" />
    <path d="M26 -5 L29 3 M32 -5 L35 3" stroke="#9aa3b2" strokeWidth="1" />
    <rect x="-14" y="-7" width="34" height="12" rx="4" fill={GOLD} />
    <rect x="-4" y="-4" width="12" height="6" rx="2" fill="#44423b" />
    <circle cx="-9" cy="-1" r="1.5" fill={INK} />
  </g>
);

export const TrashCan = ({
  x,
  y,
  lidAngle = 0,
  squash = 1,
}: {
  x: number;
  y: number;
  lidAngle?: number;
  squash?: number;
}) => (
  <g transform={`translate(${x} ${y}) scale(${2 - squash} ${squash})`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
    <path d="M-24 0 L-19 56 Q0 61 19 56 L24 0 Z" fill="#cfd3db" />
    <path d="M-22 0 L-17 56 Q-10 58 -8 57 L-11 0 Z" fill="#e6eaf2" stroke="none" opacity=".7" />
    <path d="M-12 10 L-10 49 M0 10 V50 M12 10 L10 49" stroke="#7d838f" strokeWidth="2" strokeLinecap="round" />
    <rect x="-27" y="-5" width="54" height="8" rx="3" fill="#b7bcc6" />
    <g transform={`translate(26 -5) rotate(${lidAngle}) translate(-26 5)`}>
      <path d="M-28 -5 Q0 -15 28 -5 Z" fill="#d8dce4" />
      <path d="M-8 -11 Q0 -19 8 -11" fill="none" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </g>
);

export const Arm = ({
  x1,
  y1,
  x2,
  y2,
  bend = 0,
  color = '#6887f2',
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  bend?: number;
  color?: string;
}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={`M${x1} ${y1} Q${(x1 + x2) / 2 + bend} ${(y1 + y2) / 2} ${x2} ${y2}`} stroke={INK} strokeWidth="12" />
    <path d={`M${x1} ${y1} Q${(x1 + x2) / 2 + bend} ${(y1 + y2) / 2} ${x2} ${y2}`} stroke={color} strokeWidth="7.5" />
    <circle cx={x2} cy={y2} r="7" fill={color === RED ? RED : '#8274ee'} stroke={INK} strokeWidth="2" />
    <circle cx={x2 - 2} cy={y2 - 2} r="2" fill="#d8e8ff" stroke="none" opacity=".8" />
  </g>
);

export const GeminiSprite = ({
  x = 0,
  y = 0,
  s = 1,
  t = 0,
  mood = 'happy',
  dance = false,
  handsUp = false,
  pointDir,
  holdKnife,
  glasses = false,
  glassesPos = 'brow',
  glassesDrop = 1,
  rotate = 0,
  armActive = false,
  sx = 1,
  sy = 1,
  overload = 0,
}: {
  x?: number;
  y?: number;
  s?: number;
  t?: number;
  mood?: Mood;
  dance?: boolean;
  handsUp?: boolean;
  pointDir?: 'up-right' | 'right' | 'up-left' | 'windup' | 'follow';
  holdKnife?: number;
  glasses?: boolean;
  glassesPos?: 'brow' | 'eyes';
  glassesDrop?: number;
  rotate?: number;
  armActive?: boolean;
  sx?: number;
  sy?: number;
  overload?: number;
}) => {
  // Expressive groovy dance kinematics (synced to 120 BPM = 2Hz -> 12.566 rad/s, groove sway 1Hz -> 6.283 rad/s)
  const grooveSide = dance ? Math.sin(t * 6.283) : 0;
  const sway = dance ? grooveSide * 13 : 0;
  const hop = dance ? -Math.abs(Math.sin(t * 12.566)) * 10 : 0;
  const legSwingL = dance ? Math.sin(t * 12.566) * 16 : 0;
  const legSwingR = dance ? -Math.sin(t * 12.566) * 16 : 0;
  const detail = s >= 0.35;
  const tremble = mood === 'shock' ? Math.sin(t * 90) * 2.5 : 0;
  const shadeTargetY = glassesPos === 'eyes' ? 27 : 13;
  const shadeY = lerp(-28, shadeTargetY, clamp(glassesDrop));

  return (
    <g
      transform={`translate(${x + tremble} ${y + hop}) scale(${s}) translate(50 82) scale(${sx} ${sy}) translate(-50 -82) rotate(${rotate + sway} 50 36)`}
      stroke={INK}
      strokeWidth={detail ? '2.2' : '4'}
      strokeLinejoin="round"
    >
      {/* Lively groovy dance arms (alternating pump + disco wave!) */}
      {dance && (
        <>
          <Arm
            x1={18}
            y1={42}
            x2={-12 + grooveSide * 8}
            y2={4 + Math.sin(t * 12.566) * 18}
            bend={-14}
          />
          <Arm
            x1={82}
            y1={42}
            x2={112 + grooveSide * 8}
            y2={4 - Math.sin(t * 12.566) * 18}
            bend={14}
          />
        </>
      )}

      {/* Celebratory / Shock hands-up */}
      {!dance && handsUp && (
        <>
          <Arm x1={18} y1={42} x2={-12} y2={-8 + Math.sin(t * 14) * 6} bend={-12} />
          <Arm x1={82} y1={42} x2={112} y2={-10 - Math.sin(t * 14) * 6} bend={14} />
        </>
      )}

      {/* Cute short hand poses: telekinesis point, wind-up cock-back, and basketball jump-shot follow-through! */}
      {!dance && !handsUp && pointDir && detail && (
        <>
          {pointDir === 'up-left' ? (
            <>
              <Arm x1={20} y1={44} x2={-8} y2={18 + Math.sin(t * 12) * 3} bend={-8} />
              <ellipse cx="86" cy="48" rx="6" ry="5" fill="#8e73eb" />
            </>
          ) : pointDir === 'windup' ? (
            <>
              {/* Both hands cocked back / cradling the transition ball before jump-shot! */}
              <Arm x1={20} y1={44} x2={-6} y2={22} bend={-10} />
              <Arm x1={80} y1={44} x2={64} y2={6} bend={14} />
            </>
          ) : pointDir === 'follow' ? (
            <>
              {/* Dynamic basketball follow-through: left hand balancing out, right hand whipped high-right! */}
              <Arm x1={20} y1={44} x2={-12} y2={56} bend={-6} />
              <Arm x1={80} y1={44} x2={118} y2={-6} bend={12} />
            </>
          ) : (
            <>
              <ellipse cx="14" cy="48" rx="6" ry="5" fill="#6d89f2" />
              <Arm
                x1={80}
                y1={44}
                x2={pointDir === 'up-right' ? 112 : 114}
                y2={(pointDir === 'up-right' ? 14 : 34) + (holdKnife !== undefined ? 0 : Math.sin(t * 12) * 3)}
                bend={8}
              />
              {holdKnife !== undefined && <CraftKnife x={118} y={35} angle={holdKnife} />}
            </>
          )}
        </>
      )}

      {/* Expressive kicking feet (pivoted at hips for genuine step/kick dance!) */}
      <g fill={overload > 0.3 ? '#4c5cff' : '#6d7ef0'}>
        <g transform={`translate(38 58) rotate(${legSwingL}) translate(-38 -58)`}>
          <path d="M33 56 L31 83 Q37 87 42 83 L43 58 Z" />
        </g>
        <g transform={`translate(62 58) rotate(${legSwingR}) translate(-62 -58)`}>
          <path d="M57 58 L58 83 Q63 87 69 83 L67 56 Z" />
        </g>
      </g>

      {/* Cute idle hands */}
      {!dance && !handsUp && !pointDir && detail && (
        <>
          <ellipse cx="14" cy="48" rx="6" ry="5" fill="#6d89f2" />
          {!armActive && <ellipse cx="86" cy="48" rx="6" ry="5" fill="#8e73eb" />}
        </>
      )}

      {/* Plump Gemini four-pointed sparkle body */}
      <path
        d="M47 -3 Q50 -8 53 -3 C60 17 70 26 98 33 Q104 36 98 39 C70 46 60 55 53 71 Q50 76 47 71 C40 55 30 46 2 39 Q-4 36 2 33 C30 26 40 17 47 -3 Z"
        fill={overload > 0.4 ? 'url(#gemini-overload)' : 'url(#gemini-body)'}
      />

      {detail && (
        <>
          <path
            d="M47 5 C41 21 31 29 12 34"
            fill="none"
            stroke="#d0e5ff"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity=".75"
          />
          <circle cx="43" cy="18" r="2.1" fill="#ffffff" stroke="none" opacity=".82" />
          {Array.from({length: 7}, (_, i) => (
            <path
              key={i}
              d={`M${54 + i * 5.2} ${45 + i * 2.1} l-4 9`}
              opacity=".18"
              stroke="#f5dcff"
              strokeWidth="1.2"
            />
          ))}
        </>
      )}

      {/* Expressive eyes & mouth for 10 moods */}
      {mood === 'focus' && (
        <>
          <path d="M32 31 l10 4 M68 31 l-10 4" strokeWidth={detail ? '3.6' : '5'} strokeLinecap="round" />
          {detail && <path d="M47 43 h6" fill="none" strokeWidth="2.1" strokeLinecap="round" />}
        </>
      )}
      {mood === 'sleep' && (
        <>
          <path d="M33 36 h9 M58 36 h9" strokeWidth="3.3" strokeLinecap="round" />
          {detail && <circle cx="50" cy="44" r="2.4" fill="#f398c8" stroke={INK} strokeWidth="1.5" />}
        </>
      )}
      {mood === 'happy' && (
        <>
          <path d="M33 38 Q38 26 43 38 M57 38 Q62 26 67 38" fill="none" strokeWidth="3.2" strokeLinecap="round" />
          {detail && (
            <>
              <ellipse cx="29" cy="43" rx="6.5" ry="3.4" fill="#f398c8" stroke="none" opacity=".72" />
              <ellipse cx="71" cy="43" rx="6.5" ry="3.4" fill="#f398c8" stroke="none" opacity=".72" />
              <path d="M46 42 Q50 47 54 42" fill="none" strokeWidth="2.2" strokeLinecap="round" />
            </>
          )}
        </>
      )}
      {mood === 'wink' && (
        <>
          <ellipse cx="38" cy="34" rx="3.2" ry="6.6" fill={INK} />
          <circle cx="37.2" cy="31.5" r="1.4" fill="white" stroke="none" />
          <path d="M57 37 Q62 26 67 37" fill="none" strokeWidth="3.1" strokeLinecap="round" />
          {detail && (
            <>
              <ellipse cx="29" cy="43" rx="6.5" ry="3.4" fill="#f398c8" stroke="none" opacity=".72" />
              <ellipse cx="71" cy="43" rx="6.5" ry="3.4" fill="#f398c8" stroke="none" opacity=".72" />
              <path d="M46 42 Q50 46.5 54 42" fill="none" strokeWidth="2.1" strokeLinecap="round" />
            </>
          )}
        </>
      )}
      {mood === 'confused' && (
        <>
          <circle cx="39" cy="35" r="6.2" fill="#ffffff" strokeWidth="2" />
          <circle cx="41" cy="32.5" r="2.5" fill={INK} stroke="none" />
          <circle cx="61" cy="35" r="6.2" fill="#ffffff" strokeWidth="2" />
          <circle cx="63" cy="32.5" r="2.5" fill={INK} stroke="none" />
          <path d="M46 45 q2 -2 4 0 t4 0" fill="none" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {mood === 'shock' && (
        <>
          <circle cx="38" cy="34" r="6.8" fill="#ffffff" strokeWidth="2.2" />
          <circle cx="38" cy="34" r="1.9" fill={INK} stroke="none" />
          <circle cx="62" cy="34" r="6.8" fill="#ffffff" strokeWidth="2.2" />
          <circle cx="62" cy="34" r="1.9" fill={INK} stroke="none" />
          <ellipse cx="50" cy="46" rx="4" ry="5" fill="#e97795" strokeWidth="2" />
        </>
      )}
      {mood === 'squint' && (
        <>
          <path d="M33 30 l8 4.5 -8 4.5 M67 30 l-8 4.5 8 4.5" fill="none" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M45 45 Q50 41 55 45" fill="none" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {mood === 'sweat' && (
        <>
          <path d="M33 36 h9 M58 36 h9" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M46 44 h8" fill="none" strokeWidth="2" strokeLinecap="round" />
          <path
            d={`M25 ${22 + Math.sin(t * 7) * 2} Q20 31 25 34 Q30 31 25 ${22 + Math.sin(t * 7) * 2} Z`}
            fill="#8dd4ff"
            stroke={INK}
            strokeWidth="1.6"
          />
        </>
      )}
      {mood === 'excited' && (
        <>
          <Star x={38} y={34} r={6.5} fill={GOLD} />
          <Star x={62} y={34} r={6.5} fill={GOLD} />
          <ellipse cx="28" cy="43" rx="6.5" ry="3.4" fill="#f398c8" stroke="none" opacity=".78" />
          <ellipse cx="72" cy="43" rx="6.5" ry="3.4" fill="#f398c8" stroke="none" opacity=".78" />
          <path d="M44 42 Q50 51 56 42 Z" fill="#f27d9b" strokeWidth="2" />
        </>
      )}
      {mood === 'smug' && (
        <>
          <path d="M33 35 h9 M58 35 h9" strokeWidth="3" strokeLinecap="round" />
          <path d="M45 43 Q51 47 56 41" fill="none" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {/* Cool sunglasses */}
      {glasses && (
        <g transform={`translate(22 ${shadeY}) rotate(${glassesPos === 'eyes' ? -2 : -5})`}>
          <path d="M0 0 H56 L51 13 H37 L28 5 L21 13 H7 Z" fill={INK} />
          <path d="M10 3 l-4.5 6 m9 -6 l-4.5 6 m29 -6 l-4.5 6 m9 -6 l-4.5 6" stroke="#eef4ff" strokeWidth="1.5" />
        </g>
      )}

      {/* Companion mini Gemini sparkle */}
      {detail && <Star x={18} y={10 + Math.sin(t * 4) * 2} r={5.5 + Math.sin(t * 4) * 0.8} fill="#fff7d1" opacity={0.92} />}
    </g>
  );
};

export const Robot = GeminiSprite;
