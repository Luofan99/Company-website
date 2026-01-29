"use client";

import React, { useEffect, useId, useMemo, useRef } from "react";

type P = { x: number; y: number };

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

type Size = number | string;

type MorphDotMapInteractiveProps = {
  size?: Size;
  width?: Size;
  height?: Size;

  count?: number;
  seed?: number;
  viewBoxSize?: number;

  durationMs?: number;
  paused?: boolean;

  spread?: number;
  gridSteps?: number;

  dotRadiusRange?: [number, number];
  dotAlphaRange?: [number, number];

  dotColor?: string;

  glow?: { enabled?: boolean; blur?: number };
  backgroundBlobs?: boolean;
  background?: boolean;

  interactive?: boolean;
  hoverRadius?: number;
  hoverStrength?: number;
  pressInvert?: boolean;
  damping?: number;
  maxOffset?: number;

  fps?: 60 | 30 | 24 | 15;

  className?: string;
};

export function MorphDotMapInteractive({
  size = 360,
  width,
  height,

  count = 90,
  seed = 20260121,
  viewBoxSize = 100,

  durationMs = 1800,
  paused = false,

  spread = 0.82,
  gridSteps = 10,

  dotRadiusRange = [1.2, 3.0],
  dotAlphaRange = [0.25, 0.8],
  dotColor = "rgba(56,189,248,0.9)",

  glow = { enabled: true, blur: 1.2 },
  backgroundBlobs = true,
  background = true,

  interactive = true,
  hoverRadius = 0.18,
  hoverStrength = 0.6,
  pressInvert = true,
  damping = 0.12,
  maxOffset = 0.06,

  fps = 60,

  className = "",
}: MorphDotMapInteractiveProps) {
  const filterId = useId(); // ✅ 避免多个实例 id 冲突

  const mouseRef = useRef<{ x: number; y: number; inside: boolean; down: boolean }>({
    x: 0.5,
    y: 0.5,
    inside: false,
    down: false,
  });

  const offsetRef = useRef<{ ox: number; oy: number }[]>([]);
  const circleRefs = useRef<SVGCircleElement[]>([]);

  const phaseRef = useRef(0);
  const startRef = useRef<number | null>(null);

  const { A, B, R, baseAlpha } = useMemo(() => {
    const rand = mulberry32(seed);
    const A: P[] = [];
    const B: P[] = [];
    const R: number[] = [];
    const baseAlpha: number[] = [];

    const [minR, maxR] = dotRadiusRange;
    const [minA, maxA] = dotAlphaRange;
    const steps = Math.max(2, Math.floor(gridSteps));

    for (let i = 0; i < count; i++) {
      const ax = rand();
      const ay = rand();

      const gx = Math.round(ax * steps) / steps;
      const gy = Math.round(ay * steps) / steps;

      const cx = 0.5 + (gx - 0.5) * spread;
      const cy = 0.5 + (gy - 0.5) * spread;

      A.push({ x: ax, y: ay });
      B.push({ x: cx, y: cy });

      R.push(minR + rand() * (maxR - minR));

      // ✅ 每个点固定一个 baseAlpha（更自然，不会整片同亮度）
      baseAlpha.push(minA + rand() * (maxA - minA));
    }

    return { A, B, R, baseAlpha };
  }, [count, seed, spread, gridSteps, dotRadiusRange, dotAlphaRange]);

  useEffect(() => {
    // ✅ count 变化时重置 offset
    offsetRef.current = Array.from({ length: count }, () => ({ ox: 0, oy: 0 }));
    // 也清一下 refs（避免旧引用残留）
    circleRefs.current = circleRefs.current.slice(0, count);
  }, [count]);

  useEffect(() => {
    if (paused) return;

    let raf = 0;
    const tick = (now: number) => {
      if (startRef.current == null) startRef.current = now;
      const t = (now - startRef.current) / durationMs;
      const pingpong = 0.5 + 0.5 * Math.sin(t * Math.PI * 2);
      phaseRef.current = smoothstep(pingpong);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      startRef.current = null;
    };
  }, [durationMs, paused]);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    const frameInterval = 1000 / Math.max(1, fps);
    const vb = viewBoxSize;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < frameInterval) return;
      last = now;

      const p = phaseRef.current;
      const m = mouseRef.current;

      // ✅ “呼吸感”更细：用 cos 做一个更柔的 pulse
      const pulse = 0.92 + 0.22 * (0.5 + 0.5 * Math.cos(p * Math.PI * 2));
      const alphaPulse = 0.75 + 0.25 * (0.5 + 0.5 * Math.cos((p + 0.15) * Math.PI * 2));

      if (offsetRef.current.length !== count) {
        offsetRef.current = Array.from({ length: count }, () => ({ ox: 0, oy: 0 }));
      }

      for (let i = 0; i < count; i++) {
        const a = A[i];
        const b = B[i];

        const baseX = lerp(a.x, b.x, p);
        const baseY = lerp(a.y, b.y, p);

        let targetOx = 0;
        let targetOy = 0;

        if (interactive && m.inside) {
          const dx = baseX - m.x;
          const dy = baseY - m.y;
          const d = Math.hypot(dx, dy) + 1e-6;

          if (d < hoverRadius) {
            const falloff = 1 - d / hoverRadius;
            const f = falloff * falloff;

            const dirx = dx / d;
            const diry = dy / d;

            const sign = pressInvert ? (m.down ? -1 : 1) : 1;
            const mo = maxOffset * hoverStrength;

            targetOx = dirx * mo * f * sign;
            targetOy = diry * mo * f * sign;
          }
        }

        const o = offsetRef.current[i];
        o.ox = lerp(o.ox, targetOx, damping);
        o.oy = lerp(o.oy, targetOy, damping);

        const cx = (baseX + o.ox) * vb;
        const cy = (baseY + o.oy) * vb;
        const r = (R[i] / 10) * pulse;

        // ✅ 每点 baseAlpha + 全局 pulse（更像“星点/粒子”）
        const opacity = clamp01(baseAlpha[i] * alphaPulse);

        const el = circleRefs.current[i];
        if (!el) continue;

        // ✅ 直接写 DOM：不触发 React render
        el.setAttribute("cx", cx.toFixed(3));
        el.setAttribute("cy", cy.toFixed(3));
        el.setAttribute("r", r.toFixed(3));
        el.setAttribute("opacity", opacity.toFixed(3));
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [
    A,
    B,
    R,
    baseAlpha,
    count,
    viewBoxSize,
    hoverRadius,
    hoverStrength,
    interactive,
    pressInvert,
    damping,
    maxOffset,
    fps,
  ]);

  const onMouseMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseRef.current.x = clamp01(x);
    mouseRef.current.y = clamp01(y);
    mouseRef.current.inside = true;
  };
  const onMouseLeave: React.MouseEventHandler<HTMLDivElement> = () => {
    mouseRef.current.inside = false;
    mouseRef.current.down = false;
  };
  const onMouseDown: React.MouseEventHandler<HTMLDivElement> = () => {
    if (!interactive) return;
    mouseRef.current.down = true;
  };
  const onMouseUp: React.MouseEventHandler<HTMLDivElement> = () => {
    mouseRef.current.down = false;
  };

  const w = width ?? size;
  const h = height ?? size;

  const glowEnabled = glow?.enabled ?? true;
  const glowBlur = glow?.blur ?? 1.2;
  const showBackground = background;

  return (
    <div className={["relative", className].join(" ")}>
      <div
        className={[
          "relative overflow-hidden",
          showBackground ? "border border-white/10 bg-[#0a0f1d]" : "bg-transparent",
        ].join(" ")}
        style={{ width: w, height: h }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
      >
        {showBackground && (
          <>
            {/* ✅ 美术：微弱网格 + 扫描线 + 暗角（都 pointer-events-none） */}
            <div className="pointer-events-none absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(180,200,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(180,200,255,0.08)_1px,transparent_1px)] bg-size-[64px_64px]" />
            <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_bottom,transparent,rgba(180,200,255,0.18),transparent)] bg-size-[100%_12px]" />
            <div className="pointer-events-none absolute inset-0 mask-[radial-gradient(circle_at_center,black_40%,transparent_70%)] bg-[#070b18]/70" />
          </>
        )}

        {showBackground && backgroundBlobs && (
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-cyan-500/18 blur-3xl" />
            <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-indigo-500/16 blur-3xl" />
          </div>
        )}

        <svg viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`} className="absolute inset-0 h-full w-full">
          <defs>
            {glowEnabled && (
              <filter id={`glow-${filterId}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation={glowBlur} result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            )}
          </defs>

          <g filter={glowEnabled ? `url(#glow-${filterId})` : undefined}>
            {Array.from({ length: count }).map((_, i) => (
              <circle
                key={i}
                ref={(el) => {
                  if (el) circleRefs.current[i] = el;
                }}
                cx={0}
                cy={0}
                r={0}
                fill={dotColor}
                opacity={0}
              />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
