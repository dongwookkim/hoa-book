"use client";

import { useEffect, useState } from "react";

const PETAL_GLYPHS = ["✿", "❀", "✦", "❋", "✾"];
const COLORS = ["#E48A5E", "#BC8FA3", "#E8B65A", "#94B084", "#A9C5D8"];

interface Petal {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  glyph: string;
  color: string;
}

// Math.random()을 mount 후 useEffect에서 생성해 SSR 하이드레이션 불일치를 피합니다.
export default function Particles({ count = 16 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPetals(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 18,
        delay: -Math.random() * 18,
        duration: 14 + Math.random() * 14,
        glyph: PETAL_GLYPHS[i % PETAL_GLYPHS.length],
        color: COLORS[i % COLORS.length],
      })),
    );
  }, [count]);

  if (petals.length === 0) return null;

  return (
    <div className="particles" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            color: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          {p.glyph}
        </span>
      ))}
    </div>
  );
}
