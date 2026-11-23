import { useRef, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface ClickSparkProps {
  children: ReactNode;
  sparkColor?: string;
  sparkCount?: number;
  sparkRadius?: number;
  duration?: number;
  className?: string;
}

interface Spark {
  x: number;
  y: number;
  angle: number;
  startTime: number;
}

export function ClickSpark({
  children,
  sparkColor = '#27B882',
  sparkCount = 8,
  sparkRadius = 24,
  duration = 380,
  className = '',
}: ClickSparkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef<number>(0);
  const reduceMotion = useReducedMotion();

  const drawFrame = (now: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    sparksRef.current = sparksRef.current.filter((spark) => {
      const elapsed = now - spark.startTime;
      if (elapsed >= duration) return false;

      const t = elapsed / duration;
      const eased = 1 - Math.pow(1 - t, 3);
      const distance = eased * sparkRadius;
      const lineLen = 8 * (1 - eased);

      const x1 = spark.x + Math.cos(spark.angle) * distance;
      const y1 = spark.y + Math.sin(spark.angle) * distance;
      const x2 = spark.x + Math.cos(spark.angle) * (distance + lineLen);
      const y2 = spark.y + Math.sin(spark.angle) * (distance + lineLen);

      ctx.strokeStyle = sparkColor;
      ctx.globalAlpha = 1 - t;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      return true;
    });

    if (sparksRef.current.length > 0) {
      rafRef.current = window.requestAnimationFrame(drawFrame);
    } else {
      rafRef.current = 0;
    }
  };

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width));
    canvas.height = Math.max(1, Math.floor(rect.height));

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const now = performance.now();

    for (let i = 0; i < sparkCount; i++) {
      sparksRef.current.push({
        x,
        y,
        angle: (2 * Math.PI * i) / sparkCount,
        startTime: now,
      });
    }

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(drawFrame);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`relative inline-block ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full sm:-inset-4 sm:h-[calc(100%+32px)] sm:w-[calc(100%+32px)]"
      />
      {children}
    </div>
  );
}
