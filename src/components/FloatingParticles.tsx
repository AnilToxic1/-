import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  startX: number;
  endX: number;
  startY: number;
  endY: number;
  size: number;
  duration: number;
  delay: number;
  char: string;
  opacity: number;
  rotateFrom: number;
  rotateTo: number;
}

export const FloatingParticles: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const chars = ['✨', '💖', '💅', '🌸', '✨', '💎', '💫', '🎀', '🪄', '⭐', '🌺', '🧿'];
    const generated: Particle[] = Array.from({ length: 28 }, (_, i) => {
      const x = Math.random() * 95;
      const y = Math.random() * 95;
      return {
        id: i,
        startX: x,
        endX: x + (Math.random() * 16 - 8),
        startY: y,
        endY: Math.max(0, y - (Math.random() * 25 + 15)),
        size: Math.random() * 18 + 14,
        duration: Math.random() * 6 + 5,
        delay: Math.random() * 5,
        char: chars[Math.floor(Math.random() * chars.length)],
        opacity: Math.random() * 0.45 + 0.25,
        rotateFrom: Math.random() * 30 - 15,
        rotateTo: Math.random() * 60 - 30
      };
    });
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Subtle glowing ambient gradient orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-pink-300/30 blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-rose-300/25 blur-3xl animate-float-gentle pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute -bottom-20 left-1/4 w-80 h-80 rounded-full bg-fuchsia-300/20 blur-3xl animate-float-slow pointer-events-none" style={{ animationDelay: '4s' }} />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute select-none pointer-events-none"
          initial={{
            x: `${p.startX}vw`,
            y: `${p.startY}vh`,
            opacity: 0,
            scale: 0.6,
            rotate: p.rotateFrom
          }}
          animate={{
            x: [`${p.startX}vw`, `${p.endX}vw`, `${p.startX}vw`],
            y: [`${p.startY}vh`, `${p.endY}vh`, `${p.startY}vh`],
            opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.5],
            scale: [0.85, 1.2, 0.9],
            rotate: [p.rotateFrom, p.rotateTo, p.rotateFrom]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay
          }}
          style={{
            fontSize: `${p.size}px`,
            filter: 'drop-shadow(0 2px 8px rgba(244, 63, 94, 0.25))'
          }}
        >
          {p.char}
        </motion.span>
      ))}
    </div>
  );
};

