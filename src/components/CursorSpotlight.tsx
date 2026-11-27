"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function CursorSpotlight() {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const handleMove = (event: PointerEvent) => {
      setPos({ x: event.clientX, y: event.clientY });
    };

    const handleLeave = () => setPos(null);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReduced]);

  if (!pos || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(249, 168, 212, 0.085), rgba(253, 164, 175, 0.03) 42%, transparent 72%)`,
      }}
    />
  );
}
