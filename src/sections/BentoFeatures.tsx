import type { ReactNode } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarRange,
  Check,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { TiltedCard } from '../components/reactbits/TiltedCard';
import { Noise } from '../components/reactbits/Noise';

interface AtmosphericFrameProps {
  children: ReactNode;
  isDark: boolean;
  accentRgb: [number, number, number];
}

function AtmosphericFrame({
  children,
  isDark,
  accentRgb,
}: AtmosphericFrameProps) {
  const [r, g, b] = accentRgb;
  return (
    <div
      style={{
        background: isDark
          ? `radial-gradient(115% 95% at 14% 0%, rgba(${r}, ${g}, ${b}, 0.42) 0%, rgba(${r}, ${g}, ${b}, 0.16) 44%, rgba(18, 20, 19, 0.96) 100%)`
          : `radial-gradient(115% 95% at 14% 0%, rgba(${r}, ${g}, ${b}, 0.22) 0%, rgba(${r}, ${g}, ${b}, 0.07) 44%, rgba(242, 245, 243, 1) 100%)`,
        borderColor: 'var(--cb-border-strong)',
      }}
      className="relative overflow-hidden rounded-[22px] border p-3.5 pt-5 sm:p-6 sm:pt-8"
    >
      <Noise opacity={0.04} />
      <div
        style={{
          backgroundColor: 'var(--cb-surface)',
          borderColor: 'var(--cb-card-ring)',
          boxShadow: isDark
            ? '0 24px 48px -16px rgba(0, 0, 0, 0.75)'
            : '0 20px 44px -18px rgba(11, 17, 14, 0.16)',
        }}
        className="relative z-10 overflow-hidden rounded-[16px] border"
      >
        {children}
      </div>
    </div>
  );
}

export interface BentoFeaturesProps {
  isDark: boolean;
  accentRgb: [number, number, number];
}

export function BentoFeatures({ isDark, accentRgb }: BentoFeaturesProps) {
  return (
    <section id="ozellikler" className="px-6 py-20 sm:px-10 lg:py-28">
      <div className="max-w-xl">
        <h2
          style={{ color: 'var(--cb-ink-primary)' }}
          className="text-[clamp(1.9rem,3.4vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.035em] [text-wrap:balance]"
        >
          Borç ve alacak takibinin en temiz yolu
        </h2>
      </div>

      <div className="mt-14 space-y-20 lg:mt-16 lg:space-y-28">
        {/* Showcase Row 1 — Visual Left, Clean Editorial Copy Right */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
          <AtmosphericFrame isDark={isDark} accentRgb={accentRgb}>
            <div
              style={{
                backgroundColor: 'var(--cb-surface-subtle)',
                borderColor: 'var(--cb-border)',
              }}
              className="flex items-center justify-between border-b px-4 py-2.5"
            >
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: 'var(--cb-accent)',
                    color: 'var(--cb-on-accent)',
                  }}
                  className="rounded-md px-2 py-0.5 font-mono text-[10.5px] font-bold"
                >
                  Taksit
                </span>
                <span
                  style={{ color: 'var(--cb-ink-muted)' }}
                  className="font-mono text-[11px]"
                >
                  31 Ocak → 12 Ay
                </span>
              </div>
              <CalendarRange
                size={14}
                style={{ color: 'var(--cb-ink-muted)' }}
              />
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-2">
                <p
                  style={{ color: 'var(--cb-ink-primary)' }}
                  className="truncate text-[14px] font-bold sm:text-[15px]"
                >
                  Mert Demir · Tasarım Sprinti
                </p>
                <span
                  style={{ color: 'var(--cb-accent-ink)' }}
                  className="tabular-nums shrink-0 whitespace-nowrap font-mono text-[12.5px] font-bold sm:text-[13px]"
                >
                  +8.200 ₺
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {[
                  { n: '1/3 Taksit', date: '31 Oca', val: '2.733,33 ₺', done: true },
                  { n: '2/3 Taksit', date: '28 Şub', val: '2.733,33 ₺', active: true },
                  { n: '3/3 Taksit', date: '31 Mar', val: '2.733,34 ₺' },
                ].map((row) => (
                  <div
                    key={row.n}
                    style={{
                      backgroundColor: row.active
                        ? 'var(--cb-accent-soft)'
                        : 'var(--cb-surface-subtle)',
                      borderColor: row.active
                        ? 'var(--cb-accent-border)'
                        : 'var(--cb-border)',
                    }}
                    className="flex items-center justify-between gap-2 rounded-[11px] border px-3 py-2.5 text-[12px] sm:px-3.5 sm:text-[12.5px]"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        style={{
                          backgroundColor: row.done
                            ? 'var(--cb-accent)'
                            : 'var(--cb-border-strong)',
                          color: 'var(--cb-on-accent)',
                        }}
                        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                      >
                        {row.done && <Check size={10} />}
                      </span>
                      <span
                        style={{ color: 'var(--cb-ink-primary)' }}
                        className="whitespace-nowrap font-semibold"
                      >
                        {row.n}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                      <span
                        style={{ color: 'var(--cb-ink-muted)' }}
                        className="whitespace-nowrap font-mono text-[10.5px] sm:text-[11px]"
                      >
                        {row.date}
                      </span>
                      <span
                        style={{ color: 'var(--cb-ink-primary)' }}
                        className="tabular-nums whitespace-nowrap font-bold"
                      >
                        {row.val}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AtmosphericFrame>

          <div className="max-w-[420px]">
            <h3
              style={{ color: 'var(--cb-ink-primary)' }}
              className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.025em] sm:text-[26px]"
            >
              12 aya kadar otomatik taksit
            </h3>
            <p
              style={{ color: 'var(--cb-ink-secondary)' }}
              className="mt-3 text-[15.5px] leading-[1.62]"
            >
              Tek tutarı aylık taksitlere böl. 31 Ocak gibi ay sonu tarihlerini
              Şubat ve 30 günlük aylara taşma olmadan otomatik hizalar, her
              vadeden önce yerelden hatırlatır.
            </p>
          </div>
        </div>

        {/* Showcase Row 2 — Clean Editorial Copy Left, Visual Right (TiltedCard) */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <div className="order-2 max-w-[420px] lg:order-1">
            <h3
              style={{ color: 'var(--cb-ink-primary)' }}
              className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.025em] sm:text-[26px]"
            >
              Gömülü fontlu A4 PDF ekstre
            </h3>
            <p
              style={{ color: 'var(--cb-ink-secondary)' }}
              className="mt-3 text-[15.5px] leading-[1.62]"
            >
              Aktif ve tamamlanan tüm hareketlerini çok sayfalı A4 PDF olarak
              internetsiz üret. Türkçe karakterler gömülü fontlarla eksiksiz
              çıkar; uygulama içinde önizleyip anında paylaşabilirsin.
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <TiltedCard rotateAmplitude={4} scaleOnHover={1.01}>
              <AtmosphericFrame isDark={isDark} accentRgb={accentRgb}>
                <div
                  style={{
                    backgroundColor: 'var(--cb-surface-subtle)',
                    borderColor: 'var(--cb-border)',
                  }}
                  className="flex items-center justify-between border-b px-4 py-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        backgroundColor: 'var(--cb-accent)',
                        color: 'var(--cb-on-accent)',
                      }}
                      className="shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 font-mono text-[10.5px] font-bold"
                    >
                      A4 PDF
                    </span>
                    <span
                      style={{ color: 'var(--cb-ink-muted)' }}
                      className="truncate font-mono text-[11px]"
                    >
                      CepBakiye_Ekstre_2026.pdf
                    </span>
                  </div>
                  <FileText
                    size={14}
                    style={{ color: 'var(--cb-ink-muted)' }}
                    className="shrink-0"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <div
                      style={{
                        backgroundColor: 'var(--cb-surface-subtle)',
                        borderColor: 'var(--cb-border)',
                      }}
                      className="min-w-0 rounded-[12px] border p-3 sm:p-3.5"
                    >
                      <p
                        style={{ color: 'var(--cb-ink-muted)' }}
                        className="flex items-center gap-1 text-[11px] font-medium"
                      >
                        <ArrowUpRight
                          size={12}
                          style={{ color: 'var(--cb-accent-ink)' }}
                        />
                        Aktif Alacak
                      </p>
                      <p
                        style={{ color: 'var(--cb-accent-ink)' }}
                        className="tabular-nums mt-1 whitespace-nowrap text-[13.5px] font-extrabold sm:text-[16px]"
                      >
                        +12.700,00 ₺
                      </p>
                    </div>
                    <div
                      style={{
                        backgroundColor: 'var(--cb-surface-subtle)',
                        borderColor: 'var(--cb-border)',
                      }}
                      className="min-w-0 rounded-[12px] border p-3 sm:p-3.5"
                    >
                      <p
                        style={{ color: 'var(--cb-ink-muted)' }}
                        className="flex items-center gap-1 text-[11px] font-medium"
                      >
                        <ArrowDownLeft size={12} />
                        Aktif Borç
                      </p>
                      <p
                        style={{ color: 'var(--cb-ink-primary)' }}
                        className="tabular-nums mt-1 whitespace-nowrap text-[13.5px] font-extrabold sm:text-[16px]"
                      >
                        −3.050,50 ₺
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: 'var(--cb-surface-subtle)',
                      borderColor: 'var(--cb-border)',
                    }}
                    className="mt-3.5 flex items-center justify-between rounded-[12px] border px-3.5 py-2.5 text-[12px]"
                  >
                    <span style={{ color: 'var(--cb-ink-secondary)' }}>
                      Gömülü Plus Jakarta Sans · Çok Sayfalı
                    </span>
                    <span
                      style={{ color: 'var(--cb-accent-ink)' }}
                      className="font-mono text-[11px] font-bold"
                    >
                      ÇEVRİMDIŞI
                    </span>
                  </div>
                </div>
              </AtmosphericFrame>
            </TiltedCard>
          </div>
        </div>

        {/* Showcase Row 3 — Visual Left, Clean Editorial Copy Right */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
          <AtmosphericFrame isDark={isDark} accentRgb={accentRgb}>
            <div
              style={{
                backgroundColor: 'var(--cb-surface-subtle)',
                borderColor: 'var(--cb-border)',
              }}
              className="flex items-center justify-between border-b px-4 py-2.5"
            >
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: 'var(--cb-accent)',
                    color: 'var(--cb-on-accent)',
                  }}
                  className="rounded-md px-2 py-0.5 font-mono text-[10.5px] font-bold"
                >
                  Gizlilik
                </span>
                <span
                  style={{ color: 'var(--cb-ink-muted)' }}
                  className="font-mono text-[11px]"
                >
                  AndroidManifest.xml
                </span>
              </div>
              <ShieldCheck
                size={14}
                style={{ color: 'var(--cb-accent-ink)' }}
              />
            </div>

            <div className="p-5 font-mono text-[12px]">
              <div className="space-y-2">
                {[
                  { flag: 'android.permission.INTERNET', status: 'KALDIRILDI' },
                  { flag: 'firebase_core / analytics', status: 'YOK' },
                  { flag: 'google_sign_in', status: 'YOK' },
                  { flag: 'sqflite://cepbakiye.db', status: 'YEREL CİHAZ' },
                ].map((line) => (
                  <div
                    key={line.flag}
                    style={{
                      backgroundColor: 'var(--cb-surface-subtle)',
                      borderColor: 'var(--cb-border)',
                    }}
                    className="flex items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5"
                  >
                    <span
                      style={{ color: 'var(--cb-ink-secondary)' }}
                      className="truncate"
                    >
                      {line.flag}
                    </span>
                    <span
                      style={{ color: 'var(--cb-accent-ink)' }}
                      className="shrink-0 font-bold"
                    >
                      {line.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AtmosphericFrame>

          <div className="max-w-[420px]">
            <h3
              style={{ color: 'var(--cb-ink-primary)' }}
              className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.025em] sm:text-[26px]"
            >
              İnternet izni yok, hesap yok
            </h3>
            <p
              style={{ color: 'var(--cb-ink-secondary)' }}
              className="mt-3 text-[15.5px] leading-[1.62]"
            >
              Google girişi, Firebase veya reklam SDK'sı içermez. Kişi bazında
              mahsuplaşma, anında arama ve tüm kayıtlar yalnızca telefonundaki
              yerel SQLite dosyasında saklanır.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
