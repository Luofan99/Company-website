"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { ensureGsap } from "@/lib/gsap";

type Node = { x: number; y: number; r: number; a: number };
type Link = { a: number; b: number; w: number; o: number };
type Particle = { x: number; y: number; r: number; o: number; dx: number; dy: number };

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

export function GlobalTechBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // 少量“主轨道”保留你原来的味道，但更克制
  const orbitARef = useRef<SVGPathElement>(null);
  const orbitBRef = useRef<SVGPathElement>(null);
  const dotARef = useRef<SVGCircleElement>(null);
  const dotBRef = useRef<SVGCircleElement>(null);

  // 扫描光束
  const scanRef = useRef<SVGRectElement>(null);

  // 粒子 & 网络节点
  const nodesGRef = useRef<SVGGElement>(null);
  const linksGRef = useRef<SVGGElement>(null);
  const particlesGRef = useRef<SVGGElement>(null);

  const seed = 20260129;

  const { nodes, links, particles } = useMemo(() => {
    const rnd = mulberry32(seed);

    // 节点：分布成“偏向中心”的网状（更像系统拓扑）
    const N = 44;
    const nodes: Node[] = Array.from({ length: N }).map(() => {
      // 把点更多聚在中间区域
      const x = 80 + rnd() * 840;
      const y = 80 + rnd() * 840;
      const r = 0.9 + rnd() * 1.8;
      const a = 0.18 + rnd() * 0.35;
      return { x, y, r, a };
    });

    // 连接线：每个点连接最近的 2~3 个点（稀疏但有“网络感”）
    const links: Link[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const base = nodes[i];
      const dist = nodes
        .map((n, j) => ({
          j,
          d: (n.x - base.x) ** 2 + (n.y - base.y) ** 2,
        }))
        .filter((x) => x.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2 + Math.floor(rnd() * 2));

      dist.forEach((k, idx) => {
        // 去重：只连 i < j
        if (i < k.j) {
          links.push({
            a: i,
            b: k.j,
            w: idx === 0 ? 1.2 : 1,
            o: 0.06 + rnd() * 0.12,
          });
        }
      });
    }

    // 漂移粒子：少量，避免太花
    const P = 26;
    const particles: Particle[] = Array.from({ length: P }).map(() => {
      const x = rnd() * 1000;
      const y = rnd() * 1000;
      const r = 0.8 + rnd() * 1.6;
      const o = 0.05 + rnd() * 0.14;
      const speed = 0.08 + rnd() * 0.22;
      const ang = rnd() * Math.PI * 2;
      return { x, y, r, o, dx: Math.cos(ang) * speed, dy: Math.sin(ang) * speed };
    });

    return { nodes, links, particles };
  }, []);

  useLayoutEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const { gsap } = ensureGsap();

    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;

    const orbitA = orbitARef.current;
    const orbitB = orbitBRef.current;
    const dotA = dotARef.current;
    const dotB = dotBRef.current;
    const scan = scanRef.current;

    const nodesG = nodesGRef.current;
    const linksG = linksGRef.current;
    const particlesG = particlesGRef.current;

    if (!nodesG || !linksG || !particlesG) return;

    const ctx = gsap.context(() => {
      // 轻微呼吸式层级漂移（背景更“活”）
      gsap.to(svg, {
        duration: 10,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        attr: { "data-breathe": 1 },
      });

      // 扫描光束：一条窄矩形从上到下，带 blur + 渐隐
      if (scan && !reduced) {
        gsap.set(scan, { y: -220, opacity: 0.0 });
        gsap.to(scan, {
          y: 1220,
          opacity: 0.22,
          duration: 6.8,
          ease: "none",
          repeat: -1,
          repeatDelay: 1.2,
          onRepeat: () => {
            gsap.set(scan, { y: -220, opacity: 0.0 });
          },
        });
        gsap.to(scan, {
          opacity: 0.0,
          duration: 6.8,
          ease: "none",
          repeat: -1,
          repeatDelay: 1.2,
          delay: 0.4,
        });
      }

      // 网络“闪烁”节奏（线条轻微明暗变化）
      if (!reduced) {
        gsap.to(linksG, {
          opacity: 0.9,
          duration: 3.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        gsap.to(nodesG, {
          opacity: 0.95,
          duration: 2.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: 0.4,
        });
      }

      // 粒子轻漂移（不用频繁 DOM 读写，只更新 transform）
      if (!reduced) {
        const particleEls = particlesG.querySelectorAll<SVGCircleElement>("[data-p]");
        const state = particles.map((p) => ({ ...p }));

        gsap.ticker.add(() => {
          // 这里每帧只做少量 setAttribute，不多
          for (let i = 0; i < state.length; i++) {
            const p = state[i];
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < -40) p.x = 1040;
            if (p.x > 1040) p.x = -40;
            if (p.y < -40) p.y = 1040;
            if (p.y > 1040) p.y = -40;

            const el = particleEls[i];
            if (el) {
              el.setAttribute("cx", `${p.x}`);
              el.setAttribute("cy", `${p.y}`);
            }
          }
        });
      }

      // 少量轨道点（保留你原来“沿线运动”的科技感）
      if (orbitA && orbitB && dotA && dotB && !reduced) {
        const lenA = orbitA.getTotalLength();
        const lenB = orbitB.getTotalLength();

        const a = { t: 0 };
        const b = { t: 0.42 };

        const updateA = () => {
          const p = orbitA.getPointAtLength(lenA * a.t);
          dotA.setAttribute("cx", `${p.x}`);
          dotA.setAttribute("cy", `${p.y}`);
        };
        const updateB = () => {
          const p = orbitB.getPointAtLength(lenB * b.t);
          dotB.setAttribute("cx", `${p.x}`);
          dotB.setAttribute("cy", `${p.y}`);
        };

        updateA();
        updateB();

        gsap.to(a, { t: 1, duration: 18, ease: "none", repeat: -1, onUpdate: updateA });
        gsap.to(b, { t: 1, duration: 22, ease: "none", repeat: -1, onUpdate: updateB });

        // 点的“脉冲”发光
        gsap.to([dotA, dotB], {
          duration: 1.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          attr: { r: "+=0.9" },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [nodes, links, particles]);

  // 两条主轨道：更像“系统总线”
  const ORBIT_A = "M -120 220 C 220 220 300 320 520 320 S 860 360 1120 360";
  const ORBIT_B = "M -160 740 C 160 740 300 620 520 620 S 860 640 1200 520";

  // Hex 点阵（静态，便宜但很“科技”）
  const hexDots = useMemo(() => {
    const rnd = mulberry32(seed + 99);
    const res: { x: number; y: number; r: number; o: number }[] = [];
    const stepX = 56;
    const stepY = 48;

    for (let y = 0; y <= 1000; y += stepY) {
      for (let x = 0; x <= 1000; x += stepX) {
        const jitterX = (rnd() - 0.5) * 10;
        const jitterY = (rnd() - 0.5) * 10;
        const rr = 0.35 + rnd() * 1.0;
        const oo = 0.03 + rnd() * 0.08;
        // 稀疏一点：随机丢弃
        if (rnd() < 0.42) continue;
        // 偏中心更明显
        const cx = x + ((y / stepY) % 2) === 0 ? 0 : stepX / 2;
        res.push({ x: clamp(cx + jitterX, 0, 1000), y: clamp(y + jitterY, 0, 1000), r: rr, o: oo });
      }
    }
    return res;
  }, []);

  return (
    <div ref={rootRef} data-global-bg className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {/* 建议你在页面主体内容容器上加相对层级：z-10 之类 */}
      <svg ref={svgRef} viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          {/* 轻微辉光 */}
          <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* 扫描光束渐变 */}
          <linearGradient id="scanGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(56,189,248,0)" />
            <stop offset="0.5" stopColor="rgba(56,189,248,0.28)" />
            <stop offset="1" stopColor="rgba(99,102,241,0)" />
          </linearGradient>

          {/* 背景网格渐变（更“控制台”） */}
          <linearGradient id="gridFade" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(180,200,255,0.04)" />
            <stop offset="0.55" stopColor="rgba(180,200,255,0.02)" />
            <stop offset="1" stopColor="rgba(180,200,255,0.05)" />
          </linearGradient>
        </defs>

        {/* 1) 细网格 */}
        <g opacity="0.8">
          <rect x="0" y="0" width="1000" height="1000" fill="transparent" />
          <g stroke="url(#gridFade)" strokeWidth="1" shapeRendering="crispEdges">
            {Array.from({ length: 22 }).map((_, i) => {
              const x = i * 48;
              return <line key={`vx-${i}`} x1={x} y1="0" x2={x} y2="1000" />;
            })}
            {Array.from({ length: 22 }).map((_, i) => {
              const y = i * 48;
              return <line key={`hy-${i}`} x1="0" y1={y} x2="1000" y2={y} />;
            })}
          </g>
        </g>

        {/* 2) Hex 点阵 */}
        {/* <g>
          {hexDots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={`rgba(180,200,255,${d.o})`} />
          ))}
        </g> */}

        {/* 3) 网络连接线 */}
        <g ref={linksGRef} opacity="0.7">
          {links.map((l, i) => {
            const A = nodes[l.a];
            const B = nodes[l.b];
            return (
              <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={`rgba(56,189,248,${l.o})`} strokeWidth={l.w} />
            );
          })}
        </g>

        {/* 4) 网络节点 */}
        <g ref={nodesGRef} filter="url(#glow)">
          {nodes.map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={`rgba(180,200,255,${n.a})`} />
          ))}
        </g>

        {/* 5) 主轨道 + dash */}
        <g fill="none" strokeDasharray="8 14" strokeWidth={1.2} opacity="0.7">
          <path ref={orbitARef} d={ORBIT_A} stroke="rgba(180,200,255,0.22)" />
          <path ref={orbitBRef} d={ORBIT_B} stroke="rgba(180,200,255,0.16)" />
        </g>

        {/* 6) 轨道移动点 */}
        <g filter="url(#glow)">
          <circle ref={dotARef} r="2.2" fill="rgba(56,189,248,0.72)" />
          <circle ref={dotBRef} r="1.8" fill="rgba(99,102,241,0.6)" />
        </g>

        {/* 7) 扫描光束 */}
        <rect
          ref={scanRef}
          x="-40"
          y="-220"
          width="1080"
          height="180"
          fill="url(#scanGrad)"
          opacity="0.0"
          filter="url(#glow)"
        />

        {/* 8) 漂移粒子 */}
        <g ref={particlesGRef} filter="url(#glow)">
          {particles.map((p, i) => (
            <circle key={i} data-p cx={p.x} cy={p.y} r={p.r} fill={`rgba(180,200,255,${p.o})`} />
          ))}
        </g>
      </svg>
    </div>
  );
}
