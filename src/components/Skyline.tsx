import { useEffect, useMemo, useRef, useState } from "react";
import type { Phase } from "../types";

type Bld = {
  x: number;
  w: number;
  h: number;
  cols: number;
  accent?: boolean;
  antenna?: boolean;
  setback?: boolean;
};

const PATTERN: Array<Omit<Bld, "x">> = [
  { w: 28, h: 62, cols: 2 },
  { w: 40, h: 98, cols: 2, antenna: true, setback: true },
  { w: 54, h: 74, cols: 3 },
  { w: 20, h: 46, cols: 1 },
  { w: 46, h: 112, cols: 2, setback: true },
  { w: 32, h: 68, cols: 2 },
  { w: 60, h: 84, cols: 3, antenna: true },
  { w: 22, h: 50, cols: 1 },
  { w: 38, h: 104, cols: 2, setback: true },
  { w: 50, h: 66, cols: 3 },
];

function buildCity(width: number): Bld[] {
  const list: Bld[] = [];
  const clusterW = 26 + 8 + 42 + 8 + 30;
  const clusterX = Math.max(10, Math.round(width / 2 - clusterW / 2));
  let x = 10;
  let i = 0;

  const pushCluster = () => {
    list.push(
      { x: clusterX, w: 26, h: 86, cols: 1, accent: true },
      { x: clusterX + 34, w: 42, h: 122, cols: 2, accent: true, antenna: true, setback: true },
      { x: clusterX + 84, w: 30, h: 102, cols: 2, accent: true },
    );
  };

  while (x < width - 12 && i < 80) {
    if (x >= clusterX - 2 && x <= clusterX + clusterW) {
      pushCluster();
      x = clusterX + clusterW + 14;
      i += 1;
      continue;
    }

    const spec = PATTERN[i % PATTERN.length];
    const narrow = width < 680;
    const w = Math.max(16, Math.round(spec.w * (narrow ? 0.82 : 1)));
    const h = Math.round(spec.h * (narrow ? 0.78 : 1));

    if (x < clusterX && x + w + 8 > clusterX) {
      const gap = clusterX - x - 8;
      if (gap >= 16) {
        list.push({ x, w: gap, h: Math.min(h, 54), cols: gap > 28 ? 2 : 1 });
      }
      x = clusterX;
      continue;
    }

    if (x + w > width - 8) break;
    list.push({
      x,
      w,
      h,
      cols: w < 24 ? 1 : spec.cols,
      antenna: spec.antenna,
      setback: spec.setback,
    });
    x += w + (i % 3 === 0 ? 8 : 12);
    i += 1;
  }

  if (!list.some((b) => b.accent)) pushCluster();
  return list;
}

function Windows({
  b,
  ground,
  id,
  center,
}: {
  b: Bld;
  ground: number;
  id: number;
  center: number;
}) {
  const top = ground - b.h + (b.setback ? 14 : 7);
  const innerH = b.h - (b.setback ? 20 : 12);
  const cols = Math.max(1, b.cols);
  const gap = 2;
  const pad = 3.2;
  const ww = Math.max(1.5, (b.w - pad * 2 - gap * (cols - 1)) / cols);
  const rows = Math.max(2, Math.floor(innerH / 8.5));
  const wh = Math.min(5.2, (innerH - (rows - 1) * 2.1) / rows);
  const delay = `${(Math.abs(b.x - center) / Math.max(center, 1)) * 0.65}s`;
  const nodes = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const n = (id * 13 + r * 5 + c * 7) % 11;
      const lit = b.accent ? n % 3 !== 1 : n === 0 || n === 4;
      const tw = !lit && (n === 2 || n === 7);
      const cls = lit ? "win on" : tw ? "win tw" : "win";
      nodes.push(
        <rect
          key={`${id}-${r}-${c}`}
          className={cls}
          x={b.x + pad + c * (ww + gap)}
          y={top + r * (wh + 2.1)}
          width={ww}
          height={Math.max(1.6, wh)}
          rx="0.4"
          style={{ animationDelay: `${((r + c + id) % 9) * 0.32}s`, transitionDelay: delay }}
        />,
      );
    }
  }
  return nodes;
}

function Tower({ b, ground }: { b: Bld; ground: number }) {
  const y = ground - b.h;
  const fill = b.accent ? "#14262c" : "#10181f";
  const stroke = b.accent ? "rgba(26,212,200,0.55)" : "rgba(120,150,160,0.18)";
  return (
    <g>
      {b.setback ? (
        <>
          <rect x={b.x + 3} y={y} width={b.w - 6} height={10} fill={fill} stroke={stroke} strokeWidth="0.6" />
          <rect x={b.x} y={y + 10} width={b.w} height={b.h - 10} fill={fill} stroke={stroke} strokeWidth="0.6" />
        </>
      ) : (
        <rect x={b.x} y={y} width={b.w} height={b.h} fill={fill} stroke={stroke} strokeWidth="0.6" />
      )}
      {b.antenna && (
        <g>
          <line
            x1={b.x + b.w / 2}
            y1={y}
            x2={b.x + b.w / 2}
            y2={y - 14}
            stroke="#7ef6ee"
            strokeWidth="1"
            opacity="0.75"
          />
          <circle className="blink" cx={b.x + b.w / 2} cy={y - 14} r="1.5" fill="#e8fffd" />
        </g>
      )}
    </g>
  );
}

function Crane({ x, ground }: { x: number; ground: number }) {
  const top = ground - 128;
  return (
    <g className="crane" fill="none" stroke="#8fb4b0" strokeWidth="1.15" strokeLinecap="round">
      <line x1={x} y1={ground} x2={x} y2={top} />
      <line x1={x - 20} y1={top + 12} x2={x + 54} y2={top} />
      <line x1={x} y1={top} x2={x + 54} y2={top + 16} />
      <line x1={x} y1={top + 8} x2={x - 24} y2={top + 20} />
      <line x1={x + 38} y1={top + 7} x2={x + 38} y2={top + 30} />
      <path d={`M${x + 35.5} ${top + 30} h5 v3.2 h-5 z`} fill="#8fb4b0" stroke="none" />
      <circle cx={x} cy={top} r="1.7" fill="#1ad4c8" stroke="none" className="blink" />
    </g>
  );
}

export function Skyline({ phase }: { phase: Phase }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1280);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => setWidth(Math.max(320, Math.round(el.clientWidth)));
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const buildings = useMemo(() => buildCity(width), [width]);
  const ground = 158;
  const center = width / 2;
  const craneX = Math.min(width - 64, center + 150);

  return (
    <div ref={ref} className={`sky ${phase === "reserved" ? "is-live" : ""} ${phase === "listening" ? "is-listen" : ""}`}>
      <div className="scan" aria-hidden="true" />
      <svg
        className="sky-svg"
        viewBox={`0 0 ${width} 160`}
        preserveAspectRatio="none"
        role="img"
        aria-label="A skyline waiting to switch on"
      >
        <defs>
          <linearGradient id="skyHz" x1="0" x2="1">
            <stop offset="0%" stopColor="#1ad4c8" stopOpacity="0" />
            <stop offset="50%" stopColor="#1ad4c8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1ad4c8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g opacity="0.9">
          {Array.from({ length: Math.ceil(width / 22) }, (_, i) => {
            const h = 22 + ((i * 19) % 36);
            const w = 12 + (i % 4) * 4;
            const x = i * 22 - 4;
            return <rect key={`far-${i}`} x={x} y={ground - h} width={w} height={h} fill="#0c141b" />;
          })}
        </g>

        {buildings.map((b, i) => (
          <Tower key={`t-${i}`} b={b} ground={ground} />
        ))}
        {buildings.map((b, i) => (
          <Windows key={`w-${i}`} b={b} ground={ground} id={i + 1} center={center} />
        ))}

        {width > 560 && <Crane x={craneX} ground={ground} />}

        <rect x="0" y={ground - 10} width={width} height="18" fill="#1ad4c8" opacity="0.05" />
        <line x1="0" y1={ground} x2={width} y2={ground} stroke="url(#skyHz)" strokeWidth="1.4" className="horizon" />
      </svg>
    </div>
  );
}
