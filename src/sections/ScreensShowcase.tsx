import { useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutDashboard,
  ListChecks,
  Moon,
  PlusCircle,
  Settings,
} from 'lucide-react';
import { SCREENS } from '../data/content';
import CardSwap, { type CardSwapHandle } from '../components/reactbits/CardSwap';

export interface ScreensShowcaseProps {
  isDark: boolean;
}

export function ScreensShowcase({ isDark }: ScreensShowcaseProps) {
  const [activeScreen, setActiveScreen] = useState(0);
  const swapRef = useRef<CardSwapHandle | null>(null);
  const reduceMotion = useReducedMotion();

  const cardSwapItems = useMemo(
    () => [
      {
        title: SCREENS[0].label,
        image: SCREENS[0].src,
        alt: SCREENS[0].label,
        icon: <LayoutDashboard size={13} />,
      },
      {
        title: SCREENS[1].label,
        image: SCREENS[1].src,
        alt: SCREENS[1].label,
        icon: <Moon size={13} />,
      },
      {
        title: SCREENS[2].label,
        image: SCREENS[2].src,
        alt: SCREENS[2].label,
        icon: <ListChecks size={13} />,
      },
      {
        title: SCREENS[3].label,
        image: SCREENS[3].src,
        alt: SCREENS[3].label,
        icon: <FileText size={13} />,
      },
      {
        title: SCREENS[4].label,
        image: SCREENS[4].src,
        alt: SCREENS[4].label,
        icon: <PlusCircle size={13} />,
      },
      {
        title: SCREENS[5].label,
        image: SCREENS[5].src,
        alt: SCREENS[5].label,
        icon: <Settings size={13} />,
      },
    ],
    [],
  );

  return (
    <section
      id="ekranlar"
      style={{
        backgroundColor: 'var(--cb-surface-subtle)',
      }}
      className="overflow-hidden px-6 py-20 sm:px-10 lg:py-24"
    >
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              style={{ color: 'var(--cb-accent-ink)' }}
              className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em]"
            >
              GERÇEK UYGULAMA EKRANLARI
            </p>
            <h2
              style={{ color: 'var(--cb-ink-primary)' }}
              className="mt-2.5 text-[clamp(1.75rem,3vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.03em]"
            >
              Uygulama ekranları
            </h2>
            <p
              style={{ color: 'var(--cb-ink-secondary)' }}
              className="mt-2 text-[15px]"
            >
              Kartları sürükle, arkadaki karta tıkla veya soldan istediğin
              ekranı seç.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Önceki ekran"
              onClick={() => swapRef.current?.prev()}
              style={{
                backgroundColor: 'var(--cb-surface)',
                borderColor: 'var(--cb-border)',
                color: 'var(--cb-ink-primary)',
              }}
              className="cb-pressable inline-flex h-10 w-10 items-center justify-center rounded-full border"
            >
              <ChevronLeft size={18} />
            </button>
            <span
              style={{ color: 'var(--cb-ink-muted)' }}
              className="tabular-nums min-w-[46px] text-center font-mono text-[13px] font-semibold"
            >
              {activeScreen + 1} / {SCREENS.length}
            </span>
            <button
              type="button"
              aria-label="Sonraki ekran"
              onClick={() => swapRef.current?.next()}
              style={{
                backgroundColor: 'var(--cb-surface)',
                borderColor: 'var(--cb-border)',
                color: 'var(--cb-ink-primary)',
              }}
              className="cb-pressable inline-flex h-10 w-10 items-center justify-center rounded-full border"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,430px)] lg:gap-12">
          <div
            role="tablist"
            aria-label="Uygulama ekran seçici"
            className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1"
          >
            {SCREENS.map((s, idx) => {
              const selected = idx === activeScreen;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => {
                    setActiveScreen(idx);
                    swapRef.current?.select(idx);
                  }}
                  style={{
                    backgroundColor: selected
                      ? 'var(--cb-surface)'
                      : 'transparent',
                    borderColor: selected
                      ? 'var(--cb-accent-border)'
                      : 'transparent',
                    boxShadow: selected ? 'var(--cb-card-shadow)' : 'none',
                  }}
                  className="cb-pressable rounded-[16px] border px-4 py-3.5 text-start transition-colors duration-150 hover:bg-[var(--cb-surface)]"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: selected
                          ? 'var(--cb-accent)'
                          : 'var(--cb-border-strong)',
                      }}
                      className="h-2 w-2 shrink-0 rounded-full"
                    />
                    <span
                      style={{
                        color: selected
                          ? 'var(--cb-ink-primary)'
                          : 'var(--cb-ink-secondary)',
                      }}
                      className="text-[14.5px] font-bold"
                    >
                      {s.label}
                    </span>
                  </div>
                  <p
                    style={{ color: 'var(--cb-ink-secondary)' }}
                    className="mt-1 ps-[18px] text-[13px] leading-[1.48]"
                  >
                    {s.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="relative flex h-[540px] w-full items-center justify-center sm:h-[570px]">
            <CardSwap
              ref={swapRef}
              items={cardSwapItems}
              width={220}
              height={496}
              cardDistance={32}
              verticalDistance={18}
              depth={70}
              skewAmount={3}
              visibleCards={4}
              delay={4200}
              autoplay={!reduceMotion}
              pauseOnHover={true}
              draggable={true}
              cardRadius={22}
              theme={isDark ? 'dark' : 'light'}
              onChange={(idx) => setActiveScreen(idx)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
