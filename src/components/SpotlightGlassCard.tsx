import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface SpotlightGlassCardProps {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
  onClick?: () => void;
  asButton?: boolean;
  strong?: boolean;
  tone?: 'dark' | 'light';
}

export const SpotlightGlassCard: React.FC<SpotlightGlassCardProps> = ({
  children,
  className = '',
  active = false,
  onClick,
  asButton = false,
  strong = false,
  tone = 'dark',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -300, y: -300 });
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const surfaceClass =
    tone === 'light'
      ? 'glass-light'
      : strong
        ? 'glass-dark-strong'
        : 'glass-dark';

  const borderClass =
    tone === 'light'
      ? active
        ? 'border-[#FF6B00] shadow-[0_20px_50px_-15px_rgba(255,107,0,0.22)]'
        : 'border-zinc-200/90 hover:border-[#FF6B00]/55'
      : active
        ? 'border-[#FF6B00]/85 shadow-[0_0_40px_-12px_rgba(255,107,0,0.35)]'
        : 'border-white/[0.12] hover:border-white/[0.25]';

  const rimClass =
    tone === 'light'
      ? active
        ? 'via-[#FF6B00]/75'
        : 'via-white'
      : active
        ? 'via-[#FF6B00]/80'
        : 'via-white/30';

  const spotlightGradient =
    tone === 'light'
      ? `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 107, 0, 0.12), rgba(255, 107, 0, 0.02) 45%, transparent 72%)`
      : `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 107, 0, 0.16), rgba(255, 255, 255, 0.04) 40%, transparent 72%)`;

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onClick={onClick}
      role={asButton ? 'button' : undefined}
      tabIndex={asButton ? 0 : undefined}
      onKeyDown={
        asButton && onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      whileHover={asButton ? { y: -3 } : undefined}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl overflow-hidden border transition-colors duration-200 ${surfaceClass} ${borderClass} ${
        asButton ? 'cursor-pointer select-none' : ''
      } ${className}`}
    >
      {/* Top Luminous Specular Rim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent ${rimClass} to-transparent`}
      />

      {/* Pointer-Tracked Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: spotlightGradient,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
