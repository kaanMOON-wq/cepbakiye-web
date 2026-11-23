import type { CSSProperties, ReactNode } from 'react';

export interface ShinyTextProps {
  children: ReactNode;
  isDark?: boolean;
  speedSeconds?: number;
  className?: string;
}

export function ShinyText({
  children,
  isDark = false,
  speedSeconds = 4.6,
  className = '',
}: ShinyTextProps) {
  const style: CSSProperties = {
    ['--shiny-speed' as string]: `${speedSeconds}s`,
    backgroundImage: isDark
      ? 'linear-gradient(110deg, rgba(243,246,244,0.72) 35%, rgba(255,255,255,1) 50%, rgba(243,246,244,0.72) 65%)'
      : 'linear-gradient(110deg, rgba(11,17,14,0.78) 35%, rgba(11,122,83,1) 50%, rgba(11,17,14,0.78) 65%)',
    color: 'transparent',
  };

  return (
    <span style={style} className={`cb-shiny-text inline-block ${className}`}>
      {children}
    </span>
  );
}
