import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'motion/react';

export const InteractiveBackdrop: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 24 });

  const { scrollYProgress } = useScroll();
  const orbShiftY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const orbRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 140;
      const ny = (e.clientY / window.innerHeight - 0.5) * 100;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base multi-stop smoky charcoal field (never static pure black) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-10%,#1f1814_0%,#0c0d13_48%,#08090d_100%)]" />

      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-dark opacity-70" />

      {/* Primary Mouse-Reactive Warm Orange Aurora */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="absolute -top-36 left-1/2 -translate-x-1/2 w-[780px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.24)_0%,rgba(255,107,0,0.06)_45%,transparent_72%)] blur-3xl"
      />

      {/* Secondary Scroll-Reactive Cool Smoky Halo */}
      <motion.div
        style={{ y: orbShiftY, rotate: orbRotate }}
        className="animate-aurora-slow absolute top-1/4 -right-24 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.07)_0%,rgba(255,107,0,0.08)_38%,transparent_70%)] blur-3xl"
      />

      {/* Tertiary Ambient Amber Counter-Glow */}
      <div className="animate-aurora-slow absolute -bottom-32 -left-24 w-[580px] h-[580px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.14)_0%,transparent_70%)] blur-3xl" />
    </div>
  );
};
