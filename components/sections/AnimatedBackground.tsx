"use client";

import { useMemo } from "react";

// Seeded PRNG so positions are identical every render (avoids hydration mismatch)
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

const AnimatedBackground = () => {
  const { lines, dots } = useMemo(() => {
    const rng = seededRandom(42);
    const _lines = Array.from({ length: 20 }, (_, i) => {
      const isVertical = rng() > 0.5;
      return {
        id: i,
        isVertical,
        width: isVertical ? "2px" : `${rng() * 300 + 100}px`,
        height: isVertical ? `${rng() * 300 + 100}px` : "2px",
        left: `${rng() * 100}%`,
        top: `${rng() * 100}%`,
        delay: `${rng() * 3}s`,
      };
    });

    const _dots = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${rng() * 100}%`,
      top: `${rng() * 100}%`,
      delay: `${rng() * 6}s`,
    }));

    return { lines: _lines, dots: _dots };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {lines.map((l) => (
        <div
          key={`line-${l.id}`}
          className="absolute bg-teal animate-circuit-pulse"
          style={{
            width: l.width,
            height: l.height,
            left: l.left,
            top: l.top,
            animationDelay: l.delay,
          }}
        />
      ))}
      {dots.map((d) => (
        <div
          key={`dot-${d.id}`}
          className="absolute w-2.5 h-2.5 bg-gold rounded-full animate-float"
          style={{
            left: d.left,
            top: d.top,
            animationDelay: d.delay,
          }}
        />
      ))}
    </div>
  );
}

export default AnimatedBackground;