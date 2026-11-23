import { ArrowUp, Download } from 'lucide-react';
import { APK_FILENAME, APK_URL, NAV_ITEMS } from '../data/content';

export interface SiteFooterProps {
  isDark: boolean;
}

export function SiteFooter({ isDark }: SiteFooterProps) {
  return (
    <footer className="overflow-hidden pt-10">
      <div className="px-6 sm:px-10">
        {/* Minimalist Top Bar (exact Freebuff footer rhythm) */}
        <div className="flex flex-wrap items-center justify-between gap-5">
          <nav
            aria-label="Alt gezinme"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{ color: 'var(--cb-ink-muted)' }}
                className="text-[13.5px] font-medium transition-colors hover:text-[var(--cb-ink-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={APK_URL}
              download={APK_FILENAME}
              style={{
                backgroundColor: 'var(--cb-accent)',
                color: 'var(--cb-on-accent)',
              }}
              className="cb-pressable inline-flex h-9 items-center gap-1.5 rounded-[10px] ps-3.5 pe-4 text-[13px] font-bold"
            >
              <Download size={13} />
              APK İndir
            </a>
            <a
              href="#"
              aria-label="Yukarı çık"
              style={{
                backgroundColor: 'var(--cb-surface)',
                borderColor: 'var(--cb-border)',
                color: 'var(--cb-ink-secondary)',
              }}
              className="cb-pressable inline-flex h-9 w-9 items-center justify-center rounded-[10px] border hover:text-[var(--cb-ink-primary)]"
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Massive Bottom-Cropped Gradient-Fade Wordmark */}
      <div
        aria-hidden="true"
        className="mt-10 select-none overflow-hidden px-4 text-center sm:mt-14"
      >
        <p
          style={{
            backgroundImage: isDark
              ? 'linear-gradient(180deg, rgba(243,245,244,0.92) 0%, rgba(243,245,244,0.34) 58%, rgba(243,245,244,0) 100%)'
              : 'linear-gradient(180deg, rgba(11,17,14,0.88) 0%, rgba(11,17,14,0.28) 58%, rgba(11,17,14,0) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
          className="-mb-[0.16em] whitespace-nowrap text-[clamp(2.5rem,13.5vw,10.5rem)] font-extrabold leading-[0.88] tracking-[-0.055em]"
        >
          Cep Bakiye
        </p>
      </div>
    </footer>
  );
}
