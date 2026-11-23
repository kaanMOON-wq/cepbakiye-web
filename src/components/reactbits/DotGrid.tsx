import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface DotGridProps {
  isDark: boolean;
  accentRgb?: [number, number, number];
  gap?: number;
  dotSize?: number;
  className?: string;
}

export function DotGrid({
  isDark,
  accentRgb,
  gap = 26,
  dotSize = 1.25,
  className = '',
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pointer = { x: -9999, y: -9999 };
    let rafId = 0;
    let width = 0;
    let height = 0;

    const baseColor = isDark
      ? 'rgba(243, 246, 244, 0.12)'
      : 'rgba(11, 17, 14, 0.11)';
    const accentColor = accentRgb ?? (isDark ? [52, 199, 139] : [11, 122, 83]);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = 150;
      const offsetX = (width % gap) / 2;
      const offsetY = (height % gap) / 2;

      for (let y = offsetY; y <= height; y += gap) {
        for (let x = offsetX; x <= width; x += gap) {
          let r = dotSize;
          ctx.fillStyle = baseColor;

          if (!reduceMotion && pointer.x > -1000) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              const t = 1 - dist / radius;
              r = dotSize + t * 1.45;
              const alpha = (isDark ? 0.18 : 0.16) + t * 0.45;
              ctx.fillStyle = `rgba(${accentColor[0]}, ${accentColor[1]}, ${accentColor[2]}, ${alpha.toFixed(3)})`;
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const scheduleDraw = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        draw();
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      scheduleDraw();
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      scheduleDraw();
    };

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }
    resize();

    if (!reduceMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    return () => {
      ro.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [accentRgb, gap, dotSize, isDark, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        maskImage:
          'radial-gradient(ellipse 72% 68% at 50% 34%, black 22%, transparent 82%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 72% 68% at 50% 34%, black 22%, transparent 82%)',
      }}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
