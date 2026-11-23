import type { MouseEvent, ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export interface TiltedCardProps {
  children: ReactNode;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  className?: string;
}

export function TiltedCard({
  children,
  rotateAmplitude = 6,
  scaleOnHover = 1.012,
  className = '',
}: TiltedCardProps) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), {
    stiffness: 260,
    damping: 24,
    mass: 0.7,
  });
  const rotateY = useSpring(useMotionValue(0), {
    stiffness: 260,
    damping: 24,
    mass: 0.7,
  });
  const scale = useSpring(useMotionValue(1), {
    stiffness: 300,
    damping: 26,
  });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * rotateAmplitude * 2);
    rotateY.set(px * rotateAmplitude * 2);
  };

  const handleEnter = () => {
    if (reduceMotion) return;
    scale.set(scaleOnHover);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  };

  return (
    <div style={{ perspective: '900px' }} className="h-full">
      <motion.div
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                scale,
                transformStyle: 'preserve-3d',
              }
        }
        className={`h-full will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
