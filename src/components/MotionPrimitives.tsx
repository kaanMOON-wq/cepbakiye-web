import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Wallet } from 'lucide-react';

export const CB_EASE: [number, number, number, number] = [0.2, 0, 0, 1];

/**
 * Exact 1:1 web replica of CepBakiyeMark from minimal_widgets.dart.
 */
export function CepBakiyeMark({ size = 40 }: { size?: number }) {
  const radius = Math.round(size * 0.28);
  const iconSize = Math.round(size * 0.44);
  const dotSize = Math.max(6, Math.round(size * 0.16));
  const dotOffset = Math.round(size * 0.16);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: 'var(--cb-surface)',
        border: '1px solid var(--cb-card-ring)',
        boxShadow: 'var(--cb-card-shadow)',
      }}
      className="relative inline-flex shrink-0 items-center justify-center"
      aria-hidden="true"
    >
      <Wallet
        size={iconSize}
        strokeWidth={2}
        style={{ color: 'var(--cb-ink-primary)' }}
      />
      <span
        style={{
          width: dotSize,
          height: dotSize,
          top: dotOffset,
          insetInlineEnd: dotOffset,
          backgroundColor: 'var(--cb-accent)',
        }}
        className="absolute rounded-full"
      />
    </div>
  );
}

/**
 * React Bits BlurText + better-ui 4px blur, 12px translateY, 100ms stagger entrance.
 * Under prefers-reduced-motion, fades opacity only.
 */
export function BlurReveal({
  children,
  index = 0,
  immediate = false,
  className = '',
}: {
  children: React.ReactNode;
  index?: number;
  immediate?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const visible = reduceMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0, filter: 'blur(0px)' };

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 12, filter: 'blur(4px)' }
      }
      animate={immediate ? visible : undefined}
      whileInView={immediate ? undefined : visible}
      viewport={immediate ? undefined : { once: true, margin: '-20px' }}
      transition={{
        duration: reduceMotion ? 0.15 : 0.3,
        delay: reduceMotion ? 0 : Math.min(index, 4) * 0.08,
        ease: CB_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Magic UI Border Beam inspired card matching BorderBeamCard in Flutter.
 */
export function BorderBeamCard({
  children,
  className = '',
  radius = 24,
  showCornerGlow = true,
}: {
  children: React.ReactNode;
  className?: string;
  radius?: number;
  showCornerGlow?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      style={{
        borderRadius: radius,
        backgroundColor: 'var(--cb-surface)',
        border: '1px solid var(--cb-card-ring)',
        boxShadow: 'var(--cb-card-shadow)',
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {showCornerGlow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 96% 4%, color-mix(in srgb, var(--cb-accent-glow) 13%, transparent), transparent 60%)',
          }}
        />
      )}

      {/* Subtle top specular rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, color-mix(in srgb, var(--cb-accent-glow) 45%, transparent), transparent)',
        }}
      />

      {/* Animated perimeter light beam */}
      {!reduceMotion && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <rect
            x="0.75"
            y="0.75"
            width="calc(100% - 1.5px)"
            height="calc(100% - 1.5px)"
            rx={radius}
            ry={radius}
            fill="none"
            stroke="var(--cb-accent-glow)"
            strokeWidth="1.6"
            strokeLinecap="round"
            pathLength={100}
            className="cb-beam-path"
          />
        </svg>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * React Bits SpotlightCard inspired interactive surface matching TouchSpotlightCard.
 */
export function TouchSpotlightCard({
  children,
  className = '',
  radius = 20,
}: {
  children: React.ReactNode;
  className?: string;
  radius?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={handleMove}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
      style={{
        borderRadius: radius,
        backgroundColor: 'var(--cb-surface)',
        borderColor: spot.active
          ? 'var(--cb-accent-border)'
          : 'var(--cb-card-ring)',
        boxShadow: spot.active
          ? 'var(--cb-card-shadow-hover)'
          : 'var(--cb-card-shadow)',
      }}
      className={`relative overflow-hidden border transition-[border-color,box-shadow] duration-150 ease-out ${className}`}
    >
      {!reduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-150 ease-out"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(260px circle at ${spot.x}px ${spot.y}px, color-mix(in srgb, var(--cb-accent-glow) 12%, transparent), transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * NumberFlow inspired rolling-digit ticker matching NumberFlowCounter in Flutter.
 */
export function NumberFlow({
  value,
  className = '',
}: {
  value: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <span dir="ltr" className={`tabular-nums inline-flex ${className}`}>
        {value}
      </span>
    );
  }

  return (
    <span dir="ltr" className={`tabular-nums inline-flex items-baseline ${className}`}>
      {Array.from(value).map((ch, idx) => {
        const isDigit = ch >= '0' && ch <= '9';
        if (!isDigit) {
          return (
            <span key={`sep-${idx}`} className="inline-block">
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          );
        }
        return (
          <span
            key={`pos-${value.length - idx}`}
            className="relative inline-flex overflow-hidden leading-none"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={ch}
                initial={{ y: '65%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-65%', opacity: 0 }}
                transition={{ duration: 0.34, ease: CB_EASE }}
                className="inline-block"
              >
                {ch}
              </motion.span>
            </AnimatePresence>
          </span>
        );
      })}
    </span>
  );
}

/**
 * Exact better-ui contextual icon cross-fade:
 * scale 0.25 -> 1, opacity 0 -> 1, blur 4px -> 0px over 300ms cubic-bezier(0.2, 0, 0, 1).
 */
export function BlurIconSwap({
  iconKey,
  children,
}: {
  iconKey: string;
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={iconKey}
        initial={
          reduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.25, filter: 'blur(4px)' }
        }
        animate={
          reduceMotion
            ? { opacity: 1 }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }
        }
        exit={
          reduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.25, filter: 'blur(4px)' }
        }
        transition={{ duration: reduceMotion ? 0.15 : 0.28, ease: CB_EASE }}
        className="inline-flex items-center justify-center"
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * Magic UI Shimmer Button with better-ui optical icon padding & 0.96 press scale.
 */
export function ShimmerDownloadLink({
  href,
  download,
  icon,
  children,
  size = 'lg',
  className = '',
}: {
  href: string;
  download?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  size?: 'sm' | 'lg';
  className?: string;
}) {
  const paddingClass =
    size === 'sm'
      ? icon
        ? 'ps-3.5 pe-4 py-2 text-[13.5px]'
        : 'px-4 py-2 text-[13.5px]'
      : icon
        ? 'ps-[22px] pe-6 py-3.5 text-[15px]'
        : 'px-6 py-3.5 text-[15px]';

  return (
    <a
      href={href}
      download={download}
      style={{
        backgroundColor: 'var(--cb-accent)',
        color: 'var(--cb-on-accent)',
        borderRadius: size === 'sm' ? 999 : 14,
        border: '1px solid oklch(1 0 0 / 0.18)',
        boxShadow:
          '0 8px 20px -4px color-mix(in srgb, var(--cb-accent) 34%, transparent)',
      }}
      className={`cb-pressable group relative inline-flex items-center justify-center gap-2 overflow-hidden font-bold tracking-[-0.01em] hover:brightness-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cb-accent)] ${paddingClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className="cb-shimmer-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3"
        style={{
          background:
            'linear-gradient(90deg, transparent, oklch(1 0 0 / 0.24), transparent)',
        }}
      />
      {icon && <span className="relative z-10 inline-flex shrink-0">{icon}</span>}
      <span className="relative z-10 whitespace-nowrap">{children}</span>
    </a>
  );
}
