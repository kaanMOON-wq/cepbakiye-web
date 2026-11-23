import { motion, useReducedMotion } from 'framer-motion';

export interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  stepDelay?: number;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BlurText({
  text,
  className = '',
  delay = 0,
  stepDelay = 0.055,
}: BlurTextProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(' ');

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.48,
            delay: delay + index * stepDelay,
            ease: EASE,
          }}
          className="inline-block will-change-[transform,opacity,filter]"
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
}
