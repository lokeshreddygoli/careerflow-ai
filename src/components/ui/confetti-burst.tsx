"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const COLORS = ["#2563EB", "#7C3AED", "#10B981", "#F59E0B", "#3B82F6", "#EC4899"];

/** Lightweight confetti burst — no external dependency */
export function ConfettiBurst({ active }: { active: boolean }) {
  const [pieces, setPieces] = useState<
    Array<{ id: number; x: number; delay: number; color: string; rotate: number }>
  >([]);

  useEffect(() => {
    if (!active) {
      setPieces([]);
      return;
    }
    setPieces(
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.35,
        color: COLORS[i % COLORS.length],
        rotate: Math.random() * 360,
      }))
    );
  }, [active]);

  if (!active || pieces.length === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 h-2.5 w-2 rounded-sm"
          style={{ left: `${p.x}%`, backgroundColor: p.color }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: [0, 420 + Math.random() * 120],
            opacity: [1, 1, 0],
            rotate: p.rotate + 180,
            x: (Math.random() - 0.5) * 80,
          }}
          transition={{ duration: 1.8 + Math.random(), delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
