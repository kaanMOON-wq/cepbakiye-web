import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowRight, CheckCircle2, Download, Moon, Sun } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import {
  APK_FILENAME,
  APK_SIZE,
  APK_URL,
  APP_VERSION,
  NAV_ITEMS,
} from './data/content';
import {
  ACCENT_PALETTES,
  getAccentPalette,
  type AccentId,
} from './data/themes';
import {
  BlurIconSwap,
  BlurReveal,
  CepBakiyeMark,
} from './components/MotionPrimitives';
import { InteractivePhonePreview } from './components/InteractivePhonePreview';
import { RailDivider } from './components/RailDivider';
import PillNav from './components/reactbits/PillNav';
import { DotGrid } from './components/reactbits/DotGrid';
import { BlurText } from './components/reactbits/BlurText';
import { ShinyText } from './components/reactbits/ShinyText';
import { Magnet } from './components/reactbits/Magnet';
import { ClickSpark } from './components/reactbits/ClickSpark';
import { MetricsStrip } from './sections/MetricsStrip';
import { BentoFeatures } from './sections/BentoFeatures';
import { ScreensShowcase } from './sections/ScreensShowcase';
import { ComparisonSection } from './sections/ComparisonSection';
import { InstallDownloadSection } from './sections/InstallDownloadSection';
import { FaqSection } from './sections/FaqSection';
import { SiteFooter } from './sections/SiteFooter';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true,
  );
  const [accentId, setAccentId] = useState<AccentId>(() => {
    try {
      const saved = localStorage.getItem('cepbakiye-accent') as AccentId | null;
      if (saved && ACCENT_PALETTES.some((p) => p.id === saved)) return saved;
    } catch (_) {}
    return 'emerald';
  });
  const [activeNav, setActiveNav] = useState<string>('#ozellikler');

  const palette = getAccentPalette(accentId);
  const activeTokens = isDark ? palette.dark : palette.light;

  const selectAccent = useCallback((nextId: AccentId) => {
    setAccentId(nextId);
    try {
      localStorage.setItem('cepbakiye-accent', nextId);
    } catch (_) {}
  }, []);

  useEffect(() => {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--cb-accent', activeTokens.accent);
    rootStyle.setProperty('--cb-accent-hover', activeTokens.hover);
    rootStyle.setProperty('--cb-accent-ink', activeTokens.ink);
    rootStyle.setProperty('--cb-accent-soft', activeTokens.soft);
    rootStyle.setProperty('--cb-accent-border', activeTokens.border);
    rootStyle.setProperty('--cb-accent-glow', activeTokens.glow);
    rootStyle.setProperty('--cb-on-accent', activeTokens.onAccent);
  }, [activeTokens]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    const nextDark = !isDark;
    root.classList.toggle('dark', nextDark);
    setIsDark(nextDark);
    try {
      localStorage.setItem('cepbakiye-theme', nextDark ? 'dark' : 'light');
    } catch (_) {}
    void root.offsetHeight;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });
  }, [isDark]);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          backgroundColor: 'var(--cb-canvas)',
          color: 'var(--cb-ink-primary)',
        }}
        className="min-h-dvh overflow-x-clip"
      >
        {/* Sticky Floating Navigation */}
        <header
          style={{
            backgroundColor:
              'color-mix(in srgb, var(--cb-canvas) 86%, transparent)',
            borderColor: 'var(--cb-border)',
          }}
          className="sticky top-0 z-40 border-b backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-3 px-5 py-2.5 sm:px-6">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <PillNav
                logo={<CepBakiyeMark size={24} />}
                logoAlt="Cep Bakiye"
                logoHref="#"
                items={NAV_ITEMS}
                activeHref={activeNav}
                onItemClick={(item) => {
                  if (item.href) setActiveNav(item.href);
                }}
                theme={isDark ? 'dark' : 'light'}
                layout="split"
                size="md"
                surface="glass"
                itemStyle="pill"
                hoverEffect="fill"
                indicator="dot"
                highlightColor={activeTokens.accent}
                highlightTextColor={activeTokens.onAccent}
                collapse="auto"
                ariaLabel="Ana gezinme"
              />
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
                style={{
                  backgroundColor: 'var(--cb-surface)',
                  borderColor: 'var(--cb-border)',
                  color: 'var(--cb-ink-primary)',
                }}
                className="cb-pressable inline-flex h-10 w-10 items-center justify-center rounded-full border"
              >
                <BlurIconSwap iconKey={isDark ? 'sun' : 'moon'}>
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </BlurIconSwap>
              </button>

              <Magnet padding={28} strength={5}>
                <a
                  href={APK_URL}
                  download={APK_FILENAME}
                  style={{
                    backgroundColor: 'var(--cb-accent)',
                    color: 'var(--cb-on-accent)',
                  }}
                  className="cb-pressable inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-[11px] ps-3.5 pe-4 text-[13.5px] font-bold"
                >
                  <Download size={14} />
                  APK İndir
                </a>
              </Magnet>
            </div>
          </div>
        </header>

        {/* Continuous Architectural Guide Rail Container (Freebuff-style vertical lines + □ nodes) */}
        <div
          style={{ borderColor: 'var(--cb-border)' }}
          className="mx-auto max-w-[1080px] overflow-x-clip lg:border-x"
        >
          <main>
            {/* HERO — Editorial Centered Display + Subtle DotGrid + Giant Live Interactive Stage */}
            <section className="relative overflow-hidden px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-14">
              <DotGrid
                isDark={isDark}
                accentRgb={activeTokens.rgb}
                gap={28}
                dotSize={1.2}
              />

              <div className="relative z-10 mx-auto flex max-w-[800px] flex-col items-center text-center">
                <BlurReveal immediate index={0}>
                  <div
                    style={{
                      backgroundColor: 'var(--cb-surface)',
                      borderColor: 'var(--cb-border)',
                      boxShadow: 'var(--cb-card-shadow)',
                    }}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.05em] sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.11em]"
                  >
                    <span
                      style={{ backgroundColor: 'var(--cb-accent)' }}
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <ShinyText
                      isDark={isDark}
                      speedSeconds={4.5}
                      className="whitespace-nowrap"
                    >
                      Android v{APP_VERSION} · Çevrimdışı · Hesapsız
                    </ShinyText>
                  </div>
                </BlurReveal>

                <h1
                  style={{ color: 'var(--cb-ink-primary)' }}
                  className="mt-7 text-[clamp(2.55rem,5.4vw,4.65rem)] font-extrabold leading-[1.01] tracking-[-0.04em]"
                >
                  <span className="block">
                    <BlurText text="Borç ve" delay={0.05} />{' '}
                    <span style={{ color: 'var(--cb-accent-ink)' }}>
                      <BlurText text="alacaklarını" delay={0.14} />
                    </span>
                  </span>
                  <span className="font-editorial mt-1 block text-[clamp(2.8rem,5.9vw,5.05rem)] leading-[1.04] tracking-[-0.02em]">
                    <BlurText text="tek yerden takip et." delay={0.24} />
                  </span>
                </h1>

                <BlurReveal immediate index={2}>
                  <p
                    style={{ color: 'var(--cb-ink-secondary)' }}
                    className="mt-6 max-w-[52ch] text-[clamp(0.98rem,1.15vw,1.1rem)] leading-[1.62] [text-wrap:pretty]"
                  >
                    Bulut hesabı, reklam ve internet izni olmadan. Yaklaşan
                    vadeleri, taksitleri, kişi bazında net bakiyeni ve A4 PDF
                    ekstrelerini telefonunda sakla.
                  </p>
                </BlurReveal>

                <BlurReveal immediate index={3}>
                  <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
                    <ClickSpark
                      sparkColor={activeTokens.accent}
                      className="w-full sm:w-auto"
                    >
                      <Magnet
                        padding={34}
                        strength={5}
                        className="w-full sm:w-auto"
                      >
                        <a
                          href={APK_URL}
                          download={APK_FILENAME}
                          style={{
                            backgroundColor: 'var(--cb-accent)',
                            color: 'var(--cb-on-accent)',
                            boxShadow: `0 0 0 4px rgba(${activeTokens.rgb[0]}, ${activeTokens.rgb[1]}, ${activeTokens.rgb[2]}, ${isDark ? 0.16 : 0.14}), 0 14px 30px -8px rgba(${activeTokens.rgb[0]}, ${activeTokens.rgb[1]}, ${activeTokens.rgb[2]}, ${isDark ? 0.44 : 0.36})`,
                          }}
                          className="cb-pressable flex w-full items-center justify-center gap-2.5 rounded-full py-2.5 pe-2.5 ps-6 text-[14.5px] font-bold tracking-[-0.01em] hover:brightness-105 sm:inline-flex sm:w-auto sm:text-[15px]"
                        >
                          <span>Android APK İndir ({APK_SIZE})</span>
                          <span
                            style={{
                              backgroundColor: isDark
                                ? 'rgba(0, 0, 0, 0.16)'
                                : 'rgba(255, 255, 255, 0.2)',
                            }}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                          >
                            <ArrowRight size={15} />
                          </span>
                        </a>
                      </Magnet>
                    </ClickSpark>

                    <a
                      href="#ekranlar"
                      style={{
                        backgroundColor: 'var(--cb-surface)',
                        color: 'var(--cb-ink-primary)',
                        borderColor: 'var(--cb-border-strong)',
                      }}
                      className="cb-pressable inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-full border px-6 text-[15px] font-semibold hover:bg-[var(--cb-surface-subtle)] sm:w-auto"
                    >
                      Ekranları Gör
                    </a>
                  </div>
                </BlurReveal>

                <BlurReveal immediate index={4}>
                  <p
                    style={{ color: 'var(--cb-ink-muted)' }}
                    className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] font-medium"
                  >
                    <CheckCircle2
                      size={14}
                      style={{ color: 'var(--cb-accent-ink)' }}
                    />
                    <span>İnternet izni yok (0)</span>
                    <span aria-hidden="true">·</span>
                    <span>Yerel SQLite</span>
                    <span aria-hidden="true">·</span>
                    <span>Çevrimdışı A4 PDF</span>
                  </p>
                </BlurReveal>
              </div>

              {/* Curved Horizon Arc + Live Accent Swatches + Giant Interactive Workspace */}
              <div className="relative z-10 mt-10 sm:mt-14">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -top-2 h-24 overflow-hidden"
                >
                  <div
                    style={{
                      borderColor: 'var(--cb-border)',
                      background: `radial-gradient(60% 100% at 50% 0%, rgba(${activeTokens.rgb[0]}, ${activeTokens.rgb[1]}, ${activeTokens.rgb[2]}, ${isDark ? 0.16 : 0.09}) 0%, transparent 72%)`,
                    }}
                    className="mx-auto h-[420px] w-[140%] -translate-x-[14.3%] rounded-[100%] border-t"
                  />
                </div>

                {/* Live 5-Color Theme Accent Swatches (Freebuff-style) */}
                <div className="relative mx-auto mb-3.5 flex max-w-[980px] items-center justify-center gap-2.5 pt-2 sm:justify-start">
                  <div
                    role="radiogroup"
                    aria-label="Vurgu rengi seç"
                    className="inline-flex items-center gap-2"
                  >
                    {ACCENT_PALETTES.map((p) => {
                      const active = p.id === accentId;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          aria-label={`${p.label} vurgu rengi`}
                          title={p.label}
                          onClick={() => selectAccent(p.id)}
                          style={{
                            backgroundColor: p.swatch,
                            boxShadow: active
                              ? `0 0 0 2px var(--cb-canvas), 0 0 0 3.5px var(--cb-ink-primary)`
                              : 'none',
                          }}
                          className="cb-pressable h-[18px] w-[18px] rounded-[5px] transition-transform hover:scale-110"
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="relative">
                  <BlurReveal immediate index={3}>
                    <InteractivePhonePreview
                      isDark={isDark}
                      onToggleTheme={toggleTheme}
                    />
                  </BlurReveal>
                </div>
              </div>
            </section>

            <RailDivider />
            <MetricsStrip />

            <RailDivider />
            <BentoFeatures isDark={isDark} accentRgb={activeTokens.rgb} />

            <RailDivider />
            <ScreensShowcase isDark={isDark} />

            <RailDivider />
            <ComparisonSection />

            <RailDivider />
            <InstallDownloadSection accentHex={activeTokens.accent} />

            <RailDivider />
            <FaqSection />
          </main>

          <RailDivider />
          <SiteFooter isDark={isDark} />
        </div>
        <Analytics />
      </div>
    </MotionConfig>
  );
}
