export interface NoiseProps {
  opacity?: number;
  className?: string;
}

export function Noise({ opacity = 0.03, className = '' }: NoiseProps) {
  return (
    <svg
      aria-hidden="true"
      style={{ opacity }}
      className={`pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay ${className}`}
    >
      <filter id="cbNoiseFilter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="2"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#cbNoiseFilter)" />
    </svg>
  );
}
