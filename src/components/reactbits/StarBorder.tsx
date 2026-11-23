import type { CSSProperties, ReactNode } from 'react';

export interface StarBorderProps {
  children: ReactNode;
  radius?: number;
  speedSeconds?: number;
  color?: string;
  className?: string;
  innerClassName?: string;
}

export function StarBorder({
  children,
  radius = 24,
  speedSeconds = 7,
  color = 'var(--cb-accent-glow)',
  className = '',
  innerClassName = '',
}: StarBorderProps) {
  const spinStyle: CSSProperties = {
    ['--star-speed' as string]: `${speedSeconds}s`,
    background: `conic-gradient(from 0deg, transparent 0deg 285deg, ${color} 325deg, transparent 360deg)`,
  };

  return (
    <div
      style={{
        borderRadius: `${radius}px`,
        backgroundColor: 'var(--cb-border)',
      }}
      className={`relative overflow-hidden p-[1px] ${className}`}
    >
      <div
        aria-hidden="true"
        style={spinStyle}
        className="cb-star-conic pointer-events-none absolute -inset-[100%] opacity-80"
      />
      <div
        style={{
          borderRadius: `${Math.max(0, radius - 1)}px`,
          backgroundColor: 'var(--cb-surface)',
          boxShadow: 'var(--cb-card-shadow)',
        }}
        className={`relative z-10 h-full w-full overflow-hidden ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
