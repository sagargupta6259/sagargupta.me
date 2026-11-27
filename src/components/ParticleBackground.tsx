"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

interface ElementalColor {
  name: string;
  rgb: string;
}

const ELEMENTS: ElementalColor[] = [
  { name: "Anemo", rgb: "52, 211, 153" },
  { name: "Geo", rgb: "251, 191, 36" },
  { name: "Electro", rgb: "168, 85, 247" },
  { name: "Dendro", rgb: "74, 222, 128" },
  { name: "Hydro", rgb: "56, 189, 248" },
  { name: "Pyro", rgb: "251, 113, 133" },
  { name: "Cryo", rgb: "186, 230, 253" },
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
  elementIdx: number;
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
  elementIdx: number;
}

function drawElementSigil(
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
  ctx.lineWidth = 1.35;
  ctx.shadowColor = `rgba(${colorRgb}, ${Math.min(1, alpha + 0.18)})`;
  ctx.shadowBlur = 18;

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
    ctx.arc(0, 0, size * 0.72, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function ParticleBackground({
  actIndex = 2,
}: {
  actIndex?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const actRef = useRef(actIndex);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    actRef.current = actIndex;
  }, [actIndex]);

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
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = width < 768 ? 90 : 180;
      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: 0.45 + Math.random() * 1.3,
        depth: 0.3 + Math.random() * 0.9,
        tint:
          i % 4 === 0
            ? ELEMENTS[i % ELEMENTS.length].rgb
            : "226, 232, 240",
      }));

      // Spread particles evenly across the ENTIRE screen width and height
      const particleCount = width < 768 ? 55 : 110;
      particles = Array.from({ length: particleCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (0.18 + Math.random() * 0.38) * (i % 3 === 0 ? -1 : 1),
        vy: -0.12 - Math.random() * 0.28,
        size: 1.2 + Math.random() * 2.2,
        elementIdx: i % ELEMENTS.length,
        phase: Math.random() * Math.PI * 2,
        hasTail: i % 2 === 0,
      }));

      // Place 7 elemental sigils across wide full-screen peripheral zones
      const placements: [number, number][] = [
        [0.12, 0.2],
        [0.86, 0.22],
        [0.08, 0.56],
        [0.91, 0.54],
        [0.18, 0.82],
        [0.82, 0.8],
        [0.5, 0.12],
      ];
      sigils = placements.map(([xFrac, yFrac], i) => ({
        xFrac,
        yFrac,
        driftX: 28 + (i % 3) * 14,
        driftY: 18 + (i % 2) * 12,
        speed: 0.35 + (i % 4) * 0.1,
        phase: i * 1.1,
        size: width < 640 ? 9 : 13,
        elementIdx: i,
      }));
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      pointerX = nx * 22;
      pointerY = ny * 14;
    };

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      const currentAct = actRef.current;

      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const intensity =
        currentAct === 2
          ? 0.9
          : currentAct === 1
            ? 0.78
            : currentAct === 0
              ? 0.62
              : 0.55;

      // 1. Full-screen twinkling starfield with parallax
      for (const s of stars) {
        const twinkle =
          0.22 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        const px =
          (s.x + smoothX * s.depth + width) % width;
        const py =
          (s.y + smoothY * s.depth + height) % height;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${twinkle})`;
        ctx.fill();
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 2. Wide, edge-to-edge sweeping elemental aurora waves across the ENTIRE viewport
      const waveCount = 7;
      for (let w = 0; w < waveCount; w++) {
        const elem = ELEMENTS[w];
        const baseY = height * (0.12 + (w / (waveCount - 1)) * 0.76);
        const amp = height * (0.045 + (w % 3) * 0.02);
        const freq = 0.0022 + (w % 3) * 0.0007;
        const speed = (w % 2 === 0 ? 1 : -1) * (0.45 + w * 0.07);

        ctx.beginPath();
        const step = Math.max(24, Math.floor(width / 36));
        for (let x = -40; x <= width + 40; x += step) {
          const y =
            baseY +
            Math.sin(x * freq + t * speed + w) * amp +
            Math.cos(x * freq * 0.55 - t * 0.35 + w * 1.7) * (amp * 0.55) +
            smoothY * 0.35;
          if (x === -40) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const waveGrad = ctx.createLinearGradient(0, baseY, width, baseY);
        waveGrad.addColorStop(0, `rgba(${elem.rgb}, 0.02)`);
        waveGrad.addColorStop(0.2, `rgba(${elem.rgb}, ${0.16 * intensity})`);
        waveGrad.addColorStop(0.5, `rgba(${elem.rgb}, ${0.1 * intensity})`);
        waveGrad.addColorStop(0.8, `rgba(${elem.rgb}, ${0.18 * intensity})`);
        waveGrad.addColorStop(1, `rgba(${elem.rgb}, 0.02)`);

        ctx.strokeStyle = waveGrad;
        ctx.lineWidth = currentAct === 1 || currentAct === 2 ? 1.8 : 1.3;
        ctx.stroke();
      }

      // 3. Large outer cosmic halo rings spanning the screen periphery (never crowding center text)
      const cx = width * 0.5 + smoothX * 0.5;
      const cy = height * 0.5 + smoothY * 0.5;
      const outerR = Math.max(width, height) * 0.44;
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        const radius = outerR * (0.78 + rIdx * 0.14);
        const elem = ELEMENTS[(rIdx * 2 + currentAct) % ELEMENTS.length];
        ctx.beginPath();
        ctx.arc(
          cx,
          cy,
          radius,
          t * (rIdx % 2 === 0 ? 0.08 : -0.06) + rIdx,
          t * (rIdx % 2 === 0 ? 0.08 : -0.06) + rIdx + Math.PI * 1.15
        );
        ctx.strokeStyle = `rgba(${elem.rgb}, ${0.12 * intensity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // 4. Full-screen drifting particles + luminous trails & subtle constellation links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        const elem = ELEMENTS[p.elementIdx];
        const pulse = 0.45 + 0.45 * Math.sin(t * 1.6 + p.phase);
        const px = p.x + smoothX * 0.45;
        const py = p.y + smoothY * 0.45;

        if (p.hasTail) {
          const tx = px - p.vx * 22;
          const ty = py - p.vy * 22;
          const tailGrad = ctx.createLinearGradient(tx, ty, px, py);
          tailGrad.addColorStop(0, `rgba(${elem.rgb}, 0)`);
          tailGrad.addColorStop(1, `rgba(${elem.rgb}, ${0.55 * pulse * intensity})`);
          ctx.beginPath();
          ctx.strokeStyle = tailGrad;
          ctx.lineWidth = p.size * 0.65;
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${elem.rgb}, ${0.75 * pulse * intensity})`;
        ctx.fill();

        // Connect nearby particles softly across the full screen
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const qx = q.x + smoothX * 0.45;
          const qy = q.y + smoothY * 0.45;
          const dist = Math.hypot(px - qx, py - qy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.strokeStyle = `rgba(${elem.rgb}, ${0.09 * (1 - dist / 145) * intensity})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // 5. Peripheral floating elemental sigils around the full screen
      for (let i = 0; i < sigils.length; i++) {
        const sg = sigils[i];
        const elem = ELEMENTS[sg.elementIdx];
        const sx =
          width * sg.xFrac +
          Math.sin(t * sg.speed + sg.phase) * sg.driftX +
          smoothX * 0.65;
        const sy =
          height * sg.yFrac +
          Math.cos(t * sg.speed * 0.85 + sg.phase) * sg.driftY +
          smoothY * 0.65;

        drawElementSigil(
          ctx,
          sx,
          sy,
          sg.size,
          elem.rgb,
          0.58 * intensity,
          i,
          t * 0.45 + i
        );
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
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Full-viewport multi-corner nebula gradients */}
      <div className="absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-cyan-500/12 blur-[150px]" />
      <div className="absolute top-1/4 -right-24 h-[540px] w-[540px] rounded-full bg-violet-500/14 blur-[150px]" />
      <div className="absolute -bottom-24 left-1/3 h-[460px] w-[620px] rounded-full bg-emerald-500/8 blur-[150px]" />
      <div className="bg-grid-pattern absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_88%)]" />

      {!prefersReduced && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}

      {/* Soft central readability backdrop so foreground typography remains crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,5,10,0.62)_0%,rgba(4,5,10,0.22)_58%,transparent_100%)]" />
    </div>
  );
}

/**
 * Full-screen persistent cosmos canvas fixed behind the entire portfolio so
 * stars, subtle aurora motes, and depth continue across every section.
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

    let anim = 0;
    let width = 0;
    let height = 0;
    let motes: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      rgb: string;
      phase: number;
    }[] = [];

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 40 : 80;
      motes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.1 - Math.random() * 0.24,
        r: 0.75 + Math.random() * 1.6,
        rgb:
          i % 2 === 0
            ? ELEMENTS[i % ELEMENTS.length].rgb
            : "203, 213, 225",
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const tick = (now: number) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const alpha = 0.2 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.1 + m.phase));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.rgb}, ${alpha})`;
        ctx.fill();
      }

      anim = window.requestAnimationFrame(tick);
    };

    setup();
    anim = window.requestAnimationFrame(tick);
    window.addEventListener("resize", setup);

    return () => {
      window.cancelAnimationFrame(anim);
      window.removeEventListener("resize", setup);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    />
  );
}
