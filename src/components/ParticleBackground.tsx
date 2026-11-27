"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

interface ElementalColor {
  name: string;
  rgb: string;
  hex: string;
}

const ELEMENTS: ElementalColor[] = [
  { name: "Anemo", rgb: "52, 211, 153", hex: "#34d399" },
  { name: "Geo", rgb: "251, 191, 36", hex: "#fbbf24" },
  { name: "Electro", rgb: "168, 85, 247", hex: "#a855f7" },
  { name: "Dendro", rgb: "74, 222, 128", hex: "#4ade80" },
  { name: "Hydro", rgb: "56, 189, 248", hex: "#38bdf8" },
  { name: "Pyro", rgb: "251, 113, 133", hex: "#fb7185" },
  { name: "Cryo", rgb: "186, 230, 253", hex: "#bae6fd" },
];

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  tint: string;
}

interface OrbitMote {
  angle: number;
  radiusNorm: number;
  speed: number;
  size: number;
  elementIdx: number;
  yTilt: number;
  trail: number;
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
  ctx.fillStyle = `rgba(${colorRgb}, ${alpha * 0.25})`;
  ctx.lineWidth = 1.4;
  ctx.shadowColor = `rgba(${colorRgb}, ${Math.min(1, alpha + 0.2)})`;
  ctx.shadowBlur = 14;

  ctx.beginPath();
  if (kind % 4 === 0) {
    // 4-point star / resonance sigil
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
    // Diamond crest
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.72, 0);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.72, 0);
    ctx.closePath();
  } else if (kind % 4 === 2) {
    // Hexagram / snowflake resonance
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
    }
  } else {
    // Crescent / orbital ring sigil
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
    let motes: OrbitMote[] = [];
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let startTime = performance.now();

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

      const starCount = width < 768 ? 75 : 140;
      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 1.4,
        tint:
          i % 5 === 0
            ? ELEMENTS[i % ELEMENTS.length].rgb
            : "226, 232, 240",
      }));

      const moteCount = width < 768 ? 48 : 88;
      motes = Array.from({ length: moteCount }, (_, i) => ({
        angle: Math.random() * Math.PI * 2,
        radiusNorm: 0.42 + Math.random() * 0.72,
        speed: (0.14 + Math.random() * 0.36) * (i % 2 === 0 ? 1 : -0.65),
        size: 1.4 + Math.random() * 2.8,
        elementIdx: i % ELEMENTS.length,
        yTilt: 0.42 + Math.random() * 0.48,
        trail: 0.14 + Math.random() * 0.22,
      }));
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      pointerX = nx * 18;
      pointerY = ny * 12;
    };

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      const currentAct = actRef.current;

      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + smoothX;
      const cy = height * 0.44 + smoothY;
      const baseRadius = Math.min(width, height) * 0.34;

      // 1. Twinkling Cosmic Starfield
      for (const s of stars) {
        const twinkle = 0.28 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        const px = s.x + smoothX * (s.r * 0.4);
        const py = s.y + smoothY * (s.r * 0.4);
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${twinkle})`;
        ctx.fill();
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 2. Prismatic Radial Rays & Aurora Halo Ring (strongest in Act 2 / Traveler)
      const burstIntensity =
        currentAct === 2 ? 1.0 : currentAct === 1 ? 0.72 : currentAct === 0 ? 0.5 : 0.42;
      const haloRadius = baseRadius * (currentAct === 2 ? 1.08 : 0.92);

      // Soft multi-spectrum ring glow
      const rayCount = 28;
      for (let i = 0; i < rayCount; i++) {
        const angle = (i / rayCount) * Math.PI * 2 + t * 0.08;
        const elem = ELEMENTS[i % ELEMENTS.length];
        const innerR = haloRadius * 0.52;
        const outerR =
          haloRadius * (1.15 + 0.28 * Math.sin(t * 1.4 + i * 0.7));
        const grad = ctx.createLinearGradient(
          cx + Math.cos(angle) * innerR,
          cy + Math.sin(angle) * innerR,
          cx + Math.cos(angle) * outerR,
          cy + Math.sin(angle) * outerR
        );
        grad.addColorStop(0, `rgba(${elem.rgb}, 0)`);
        grad.addColorStop(0.45, `rgba(${elem.rgb}, ${0.13 * burstIntensity})`);
        grad.addColorStop(1, `rgba(${elem.rgb}, 0)`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = currentAct === 2 ? 2.4 : 1.6;
        ctx.moveTo(
          cx + Math.cos(angle) * innerR,
          cy + Math.sin(angle) * innerR
        );
        ctx.lineTo(
          cx + Math.cos(angle) * outerR,
          cy + Math.sin(angle) * outerR
        );
        ctx.stroke();
      }

      // 3. Swirling 7-Element Ribbon Arcs around the portrait
      for (let i = 0; i < ELEMENTS.length; i++) {
        const elem = ELEMENTS[i];
        const orbitAngle = t * (0.28 + (i % 3) * 0.06) + (i * Math.PI * 2) / 7;
        const tilt = 0.42 + (i % 3) * 0.14;
        const rx = baseRadius * (0.95 + (i % 4) * 0.15);
        const ry = rx * tilt;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((i - 3) * 0.18 + Math.sin(t * 0.2 + i) * 0.08);

        ctx.beginPath();
        const arcSpan = 1.65;
        for (let step = 0; step <= 26; step++) {
          const frac = step / 26;
          const a = orbitAngle - frac * arcSpan;
          const px = Math.cos(a) * rx;
          const py = Math.sin(a) * ry;
          if (step === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        const headX = Math.cos(orbitAngle) * rx;
        const headY = Math.sin(orbitAngle) * ry;
        const tailX = Math.cos(orbitAngle - arcSpan) * rx;
        const tailY = Math.sin(orbitAngle - arcSpan) * ry;

        const ribbonGrad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        ribbonGrad.addColorStop(0, `rgba(${elem.rgb}, 0)`);
        ribbonGrad.addColorStop(0.65, `rgba(${elem.rgb}, ${0.28 * burstIntensity})`);
        ribbonGrad.addColorStop(1, `rgba(${elem.rgb}, ${0.72 * burstIntensity})`);

        ctx.strokeStyle = ribbonGrad;
        ctx.lineWidth = currentAct === 1 || currentAct === 2 ? 2.4 : 1.7;
        ctx.stroke();
        ctx.restore();

        // Orbiting Elemental Sigil at the head of each ribbon
        const rot = (i - 3) * 0.18 + Math.sin(t * 0.2 + i) * 0.08;
        const worldX = cx + headX * Math.cos(rot) - headY * Math.sin(rot);
        const worldY = cy + headX * Math.sin(rot) + headY * Math.cos(rot);

        drawElementSigil(
          ctx,
          worldX,
          worldY,
          width < 640 ? 7 : 10,
          elem.rgb,
          0.68 * burstIntensity,
          i,
          t * 0.9 + i
        );
      }

      // 4. Prismatic Orbiting Energy Motes with micro-trails
      for (const m of motes) {
        const a = m.angle + t * m.speed;
        const elem = ELEMENTS[m.elementIdx];
        const rx = baseRadius * m.radiusNorm;
        const ry = rx * m.yTilt;
        const x1 = cx + Math.cos(a) * rx;
        const y1 = cy + Math.sin(a) * ry;
        const x0 = cx + Math.cos(a - m.trail * Math.sign(m.speed)) * rx;
        const y0 = cy + Math.sin(a - m.trail * Math.sign(m.speed)) * ry;

        const moteGrad = ctx.createLinearGradient(x0, y0, x1, y1);
        moteGrad.addColorStop(0, `rgba(${elem.rgb}, 0)`);
        moteGrad.addColorStop(1, `rgba(${elem.rgb}, ${0.72 * burstIntensity})`);

        ctx.beginPath();
        ctx.strokeStyle = moteGrad;
        ctx.lineWidth = m.size * 0.65;
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x1, y1, m.size * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${elem.rgb}, ${0.85 * burstIntensity})`;
        ctx.fill();
      }

      ctx.restore();
      animationId = window.requestAnimationFrame(render);
    };

    setup();
    startTime = performance.now();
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
      {/* Cosmic deep-space nebula backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(56,189,248,0.14),rgba(139,92,246,0.1)_38%,rgba(4,5,10,0.96)_76%)]" />
      <div className="bg-grid-pattern absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />
      <div className="absolute top-1/4 left-1/5 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="absolute top-1/3 right-1/5 h-[420px] w-[420px] rounded-full bg-violet-500/12 blur-[130px]" />
      <div className="absolute bottom-0 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-amber-400/8 blur-[140px]" />
      {!prefersReduced && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}

/**
 * Subtle persistent cosmos canvas fixed behind the entire portfolio so
 * the cosmic starfield and drifting elemental motes carry across sections.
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

      const count = width < 768 ? 30 : 58;
      motes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.08 - Math.random() * 0.2,
        r: 0.7 + Math.random() * 1.5,
        rgb:
          i % 3 === 0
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

        const alpha = 0.16 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.1 + m.phase));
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
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
