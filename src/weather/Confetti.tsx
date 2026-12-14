import type { CSSProperties } from 'react';

const COLORS = ['#FFC857', '#42B9D5', '#20B486', '#F7FAFC'];

const PIECES = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2;
  const radius = 54 + (i % 5) * 18;
  return {
    x: Math.round(Math.cos(angle) * radius),
    y: Math.round(Math.sin(angle) * radius * 0.55 - 24),
    rotate: 90 + (i * 47) % 280,
    delay: (i % 6) * 0.025,
    color: COLORS[i % COLORS.length],
    width: i % 3 === 0 ? 5 : 7,
    height: i % 4 === 0 ? 5 : 10,
  };
});

type ConfettiStyle = CSSProperties & {
  '--x': string;
  '--y': string;
  '--r': string;
  '--c': string;
  '--d': string;
};

export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {PIECES.map((piece, i) => (
        <span
          key={i}
          style={
            {
              '--x': `${piece.x}px`,
              '--y': `${piece.y}px`,
              '--r': `${piece.rotate}deg`,
              '--c': piece.color,
              '--d': `${piece.delay}s`,
              width: piece.width,
              height: piece.height,
            } as ConfettiStyle
          }
        />
      ))}
    </div>
  );
}
