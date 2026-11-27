"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

interface PaletteColor {
  rgb: string;
}

const TECH_CYAN_PALETTE: PaletteColor[] = [
  { rgb: "34, 211, 238" },  // #22D3EE
  { rgb: "94, 234, 212" },  // #5EEAD4
  { rgb: "230, 250, 255" }, // #E6FAFF
  { rgb: "56, 189, 248" },  // sky-cyan bridge
  { rgb: "45, 212, 191" },  // teal-mint bridge
];

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  tint: string;
  depth: number;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  colorIdx: number;
  phase: number;
  hasTail: boolean;
}

interface FloatingSigil {
  xFrac: number;
  yFrac: number;
  driftX: number;
  driftY: number;
  speed: number;
  phase: number;
  size: number;
  colorIdx: number;
}

function drawStarSigil(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  colorRgb: string,
  alpha: number,
  kind: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(${colorRgb}, ${alpha})`;
  ctx.fillStyle = `rgba(${colorRgb}, ${alpha * 0.22})`;
  ctx.lineWidth = 1.3;
  ctx.shadowColor = `rgba(${colorRgb}, ${Math.min(1, alpha + 0.18)})`;
  ctx.shadowBlur = 16;

  ctx.beginPath();
  if (kind % 4 === 0) {
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? size : size * 0.36;
      const a = (i * Math.PI) / 4;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  } else if (kind % 4 === 1) {
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.7, 0);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.7, 0);
    ctx.closePath();
  } else if (kind % 4 === 2) {
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
    }
  } else {
    ctx.arc(0, 0, size * 0.7, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Full-screen fixed background animation in the #071923 / #0D2935 / #22D3EE / #5EEAD4 / #E6FAFF
 * palette running smoothly behind the Hero and every lower section.
 */
export function AmbientCosmosBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let particles: FloatingParticle[] = [];
    let sigils: FloatingSigil[] = [];
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    const startTime = performance.now();

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = width < 768 ? 85 : 170;
      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: 0.45 + Math.random() * 1.3,
        depth: 0.3 + Math.random() * 0.9,
        tint:
          i % 3 === 0
            ? TECH_CYAN_PALETTE[i % TECH_CYAN_PALETTE.length].rgb
            : "230, 250, 255",
      }));

      const particleCount = width < 768 ? 50 : 96;
      particles = Array.from({ length: particleCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (0.16 + Math.random() * 0.34) * (i % 3 === 0 ? -1 : 1),
        vy: -0.1 - Math.random() * 0.24,
        size: 1.1 + Math.random() * 2.0,
        colorIdx: i % TECH_CYAN_PALETTE.length,
        phase: Math.random() * Math.PI * 2,
        hasTail: i % 2 === 0,
      }));

      const placements: [number, number][] = [
        [0.1, 0.18],
        [0.88, 0.2],
        [0.07, 0.54],
        [0.92, 0.52],
        [0.15, 0.84],
        [0.85, 0.82],
        [0.5, 0.1],
      ];
      sigils = placements.map(([xFrac, yFrac], i) => ({
        xFrac,
        yFrac,
        driftX: 26 + (i % 3) * 14,
        driftY: 18 + (i % 2) * 12,
        speed: 0.32 + (i % 4) * 0.08,
        phase: i * 1.1,
        size: width < 640 ? 9 : 12,
        colorIdx: i % TECH_CYAN_PALETTE.length,
      }));
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      pointerX = nx * 20;
      pointerY = ny * 12;
    };

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      const scrollRatio = window.scrollY * 0.04;

      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // 1. Full-screen twinkling stars
      for (const s of stars) {
        const twinkle =
          0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        const px = (s.x + smoothX * s.depth + width) % width;
        const py =
          ((s.y + smoothY * s.depth - scrollRatio * s.depth * 0.4) % height +
            height) %
          height;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${twinkle})`;
        ctx.fill();
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 2. Wide edge-to-edge #22D3EE / #5EEAD4 aurora waves
      const waveCount = 6;
      for (let w = 0; w < waveCount; w++) {
        const elem = TECH_CYAN_PALETTE[w % TECH_CYAN_PALETTE.length];
        const baseY = height * (0.14 + (w / (waveCount - 1)) * 0.72);
        const amp = height * (0.04 + (w % 3) * 0.018);
        const freq = 0.002 + (w % 3) * 0.0006;
        const speed = (w % 2 === 0 ? 1 : -1) * (0.4 + w * 0.06);

        ctx.beginPath();
        const step = Math.max(24, Math.floor(width / 34));
        for (let x = -40; x <= width + 40; x += step) {
          const y =
            baseY +
            Math.sin(x * freq + t * speed + w) * amp +
            Math.cos(x * freq * 0.55 - t * 0.3 + w * 1.5) * (amp * 0.5) +
            smoothY * 0.3;
          if (x === -40) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const waveGrad = ctx.createLinearGradient(0, baseY, width, baseY);
        waveGrad.addColorStop(0, `rgba(${elem.rgb}, 0.02)`);
        waveGrad.addColorStop(0.18, `rgba(${elem.rgb}, 0.14)`);
        waveGrad.addColorStop(0.5, `rgba(${elem.rgb}, 0.05)`);
        waveGrad.addColorStop(0.82, `rgba(${elem.rgb}, 0.15)`);
        waveGrad.addColorStop(1, `rgba(${elem.rgb}, 0.02)`);

        ctx.strokeStyle = waveGrad;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 3. Large outer peripheral rings
      const cx = width * 0.5 + smoothX * 0.45;
      const cy = height * 0.5 + smoothY * 0.45;
      const outerR = Math.max(width, height) * 0.45;
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        const radius = outerR * (0.78 + rIdx * 0.13);
        const elem = TECH_CYAN_PALETTE[rIdx % TECH_CYAN_PALETTE.length];
        ctx.beginPath();
        ctx.arc(
          cx,
          cy,
          radius,
          t * (rIdx % 2 === 0 ? 0.07 : -0.05) + rIdx,
          t * (rIdx % 2 === 0 ? 0.07 : -0.05) + rIdx + Math.PI * 1.1
        );
        ctx.strokeStyle = `rgba(${elem.rgb}, 0.1)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 4. Full-screen drifting particles + trails + constellation links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        const elem = TECH_CYAN_PALETTE[p.colorIdx];
        const pulse = 0.42 + 0.45 * Math.sin(t * 1.5 + p.phase);
        const px = p.x + smoothX * 0.4;
        const py = p.y + smoothY * 0.4;

        if (p.hasTail) {
          const tx = px - p.vx * 20;
          const ty = py - p.vy * 20;
          const tailGrad = ctx.createLinearGradient(tx, ty, px, py);
          tailGrad.addColorStop(0, `rgba(${elem.rgb}, 0)`);
          tailGrad.addColorStop(1, `rgba(${elem.rgb}, ${0.42 * pulse})`);
          ctx.beginPath();
          ctx.strokeStyle = tailGrad;
          ctx.lineWidth = p.size * 0.6;
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${elem.rgb}, ${0.65 * pulse})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const qx = q.x + smoothX * 0.4;
          const qy = q.y + smoothY * 0.4;
          const dist = Math.hypot(px - qx, py - qy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.strokeStyle = `rgba(${elem.rgb}, ${0.075 * (1 - dist / 135)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // 5. Peripheral floating sigils
      for (let i = 0; i < sigils.length; i++) {
        const sg = sigils[i];
        const elem = TECH_CYAN_PALETTE[sg.colorIdx];
        const sx =
          width * sg.xFrac +
          Math.sin(t * sg.speed + sg.phase) * sg.driftX +
          smoothX * 0.6;
        const sy =
          height * sg.yFrac +
          Math.cos(t * sg.speed * 0.85 + sg.phase) * sg.driftY +
          smoothY * 0.6;

        drawStarSigil(ctx, sx, sy, sg.size, elem.rgb, 0.5, i, t * 0.45 + i);
      }

      ctx.restore();
      animationId = window.requestAnimationFrame(render);
    };

    setup();
    animationId = window.requestAnimationFrame(render);
    window.addEventListener("resize", setup);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", setup);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ambient #22D3EE / #5EEAD4 / #0D2935 glows across the full page */}
      <div className="absolute -top-32 -left-24 h-[540px] w-[540px] rounded-full bg-[#22D3EE]/12 blur-[155px]" />
      <div className="absolute top-1/3 -right-24 h-[560px] w-[560px] rounded-full bg-[#5EEAD4]/10 blur-[155px]" />
      <div className="absolute -bottom-32 left-1/3 h-[500px] w-[620px] rounded-full bg-[#0D2935]/70 blur-[160px]" />
      <div className="bg-grid-pattern absolute inset-0 opacity-40" />

      {!prefersReduced && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
