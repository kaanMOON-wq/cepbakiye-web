import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Calendar,
  Check,
  LayoutGrid,
  Moon,
  ReceiptText,
  RotateCcw,
  Sun,
  TrendingDown,
  TrendingUp,
  Undo2,
  Wallet,
} from 'lucide-react';
import {
  BorderBeamCard,
  CB_EASE,
  NumberFlow,
  BlurIconSwap,
} from './MotionPrimitives';

type TabId = 'ozet' | 'islemler' | 'kasa';

interface DemoItem {
  id: number;
  name: string;
  amount: number;
  isDebt: boolean;
  dueLabel: string;
  dayBadge: string;
  urgent?: boolean;
  overdue?: boolean;
  note: string;
  isPaid: boolean;
}

const INITIAL_ITEMS: DemoItem[] = [
  {
    id: 1,
    name: 'Ahmet Yılmaz',
    amount: 4500,
    isDebt: false,
    dueLabel: '22 Kas',
    dayBadge: 'Bugün',
    urgent: true,
    note: 'Danışmanlık ödemesi',
    isPaid: false,
  },
  {
    id: 2,
    name: 'Zeynep Kaya',
    amount: 1850.5,
    isDebt: true,
    dueLabel: '24 Kas',
    dayBadge: '2 gün',
    note: 'Ofis ortak gider paylaşımı',
    isPaid: false,
  },
  {
    id: 3,
    name: 'Mert Demir',
    amount: 8200,
    isDebt: false,
    dueLabel: '27 Kas',
    dayBadge: '5 gün',
    note: 'Tasarım sprinti 2/3 Taksit',
    isPaid: false,
  },
  {
    id: 4,
    name: 'Caner Aksoy',
    amount: 1200,
    isDebt: true,
    dueLabel: '20 Kas',
    dayBadge: '2g geçti',
    overdue: true,
    note: 'Ekipman kirası',
    isPaid: false,
  },
  {
    id: 5,
    name: 'Elif Arslan',
    amount: 6400,
    isDebt: false,
    dueLabel: '12 Kas',
    dayBadge: 'Tamamlandı',
    note: 'Web arayüz teslimatı',
    isPaid: true,
  },
  {
    id: 6,
    name: 'Burak Şahin',
    amount: 2100,
    isDebt: true,
    dueLabel: '15 Kas',
    dayBadge: 'Tamamlandı',
    note: 'Yazılım lisans paylaşımı',
    isPaid: true,
  },
];

function formatTRY(value: number, showPlus = false, forceDecimals = true): string {
  const isNeg = value < 0;
  const abs = Math.abs(value);
  const hasFrac = Math.abs(abs - Math.trunc(abs)) > 0.004;
  const fixed = forceDecimals || hasFrac ? abs.toFixed(2) : abs.toFixed(0);
  const [intPart, fracPart] = fixed.split('.');
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const num = fracPart ? `${grouped},${fracPart}` : grouped;
  const sign = isNeg ? '−' : showPlus && abs > 0 ? '+' : '';
  return `${sign}${num} ₺`;
}

export function InteractivePhonePreview({
  isDark,
  onToggleTheme,
}: {
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  const [tab, setTab] = useState<TabId>('ozet');
  const [segment, setSegment] = useState<'borc' | 'alacak'>('borc');
  const [items, setItems] = useState<DemoItem[]>(INITIAL_ITEMS);
  const reduceMotion = useReducedMotion();

  const togglePaid = (id: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isPaid: !item.isPaid } : item,
      ),
    );
  };

  const isDirty = useMemo(
    () =>
      items.some(
        (item, idx) => item.isPaid !== INITIAL_ITEMS[idx].isPaid,
      ),
    [items],
  );

  const stats = useMemo(() => {
    const active = items.filter((i) => !i.isPaid);
    const done = items.filter((i) => i.isPaid);
    const activeRec = active
      .filter((i) => !i.isDebt)
      .reduce((s, i) => s + i.amount, 0);
    const activeDebt = active
      .filter((i) => i.isDebt)
      .reduce((s, i) => s + i.amount, 0);
    const net = activeRec - activeDebt;
    const total = activeRec + activeDebt;
    const recPct = total > 0 ? Math.round((activeRec / total) * 100) : 50;

    const kasaRec = done
      .filter((i) => !i.isDebt)
      .reduce((s, i) => s + i.amount, 0);
    const kasaDebt = done
      .filter((i) => i.isDebt)
      .reduce((s, i) => s + i.amount, 0);
    const kasaNet = kasaRec - kasaDebt;
    const kasaTotal = kasaRec + kasaDebt;
    const kasaPct = kasaTotal > 0 ? Math.round((kasaRec / kasaTotal) * 100) : 0;

    const pts = [0];
    let run = 0;
    for (const it of active) {
      run += it.isDebt ? -it.amount : it.amount;
      pts.push(run);
    }

    return {
      active,
      done,
      borclar: active.filter((i) => i.isDebt),
      alacaklar: active.filter((i) => !i.isDebt),
      activeRec,
      activeDebt,
      net,
      recPct,
      kasaRec,
      kasaDebt,
      kasaNet,
      kasaPct,
      sparkPoints: pts,
    };
  }, [items]);

  const sparkSvg = useMemo(() => {
    const pts = stats.sparkPoints;
    if (pts.length < 2) return null;
    const w = 360;
    const h = 56;
    const min = Math.min(...pts);
    const max = Math.max(...pts);
    const range = Math.abs(max - min) || 1;
    const coords = pts.map((v, idx) => ({
      x: 6 + ((w - 12) * idx) / (pts.length - 1),
      y: 8 + (h - 16) * (1 - (v - min) / range),
    }));
    let d = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i];
      const p1 = coords[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    const last = coords[coords.length - 1];
    const area = `${d} L ${last.x} ${h} L ${coords[0].x} ${h} Z`;
    return { d, area, last, w, h };
  }, [stats.sparkPoints]);

  const visibleList =
    tab === 'ozet'
      ? stats.active
      : tab === 'islemler'
        ? segment === 'borc'
          ? stats.borclar
          : stats.alacaklar
        : stats.done;

  return (
    <div className="relative mx-auto w-full max-w-[980px]">
      {/* Wide Expansive App Stage (Kiln-style giant product frame underneath hero) */}
      <div
        style={{
          backgroundColor: 'var(--cb-surface)',
          borderColor: 'var(--cb-card-ring)',
          boxShadow: isDark
            ? '0 32px 90px -20px oklch(0 0 0 / 0.8), 0 0 0 1px oklch(1 0 0 / 0.09)'
            : '0 28px 80px -24px oklch(0 0 0 / 0.14), 0 0 0 1px var(--cb-border)',
        }}
        className="overflow-hidden rounded-[26px] border"
      >
        {/* Top Window Chrome Bar — Stacks cleanly on 375px mobile */}
        <div
          style={{
            backgroundColor: 'var(--cb-surface-subtle)',
            borderColor: 'var(--cb-border)',
          }}
          className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div className="flex items-center justify-between gap-3 sm:justify-start">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--cb-border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--cb-border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--cb-border-strong)]" />
              </div>
              <span
                style={{ color: 'var(--cb-ink-secondary)' }}
                className="font-mono text-[11.5px] font-medium sm:text-[12px]"
              >
                cepbakiye · yerel.sqlite
              </span>
            </div>

            {/* Mobile-only theme & reset controls on row 1 */}
            <div className="flex items-center gap-2 sm:hidden">
              {isDirty && (
                <button
                  type="button"
                  onClick={() => setItems(INITIAL_ITEMS)}
                  style={{
                    backgroundColor: 'var(--cb-surface)',
                    color: 'var(--cb-ink-secondary)',
                    borderColor: 'var(--cb-border)',
                  }}
                  className="cb-pressable inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                >
                  <RotateCcw size={10} />
                  Sıfırla
                </button>
              )}
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Açık tema' : 'Koyu tema'}
                style={{
                  backgroundColor: 'var(--cb-surface)',
                  borderColor: 'var(--cb-border)',
                  color: 'var(--cb-ink-primary)',
                }}
                className="cb-pressable inline-flex h-8 w-8 items-center justify-center rounded-full border"
              >
                <BlurIconSwap iconKey={isDark ? 'sun' : 'moon'}>
                  {isDark ? <Sun size={14} /> : <Moon size={14} />}
                </BlurIconSwap>
              </button>
            </div>
          </div>

          {/* Center Interactive Tabs — Full-width 3-column grid on mobile */}
          <div
            role="tablist"
            aria-label="Canlı önizleme sekmeleri"
            style={{
              backgroundColor: 'var(--cb-surface-tonal)',
              borderColor: 'var(--cb-border)',
            }}
            className="grid w-full grid-cols-3 gap-1 rounded-full border p-1 sm:inline-flex sm:w-auto sm:items-center"
          >
            {(
              [
                { id: 'ozet' as const, label: 'Özet', icon: LayoutGrid },
                { id: 'islemler' as const, label: 'İşlemler', icon: ReceiptText },
                { id: 'kasa' as const, label: 'Kasa', icon: Wallet },
              ]
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className="relative flex h-8 items-center justify-center gap-1.5 rounded-full px-2.5 text-[12px] font-semibold sm:px-3.5 sm:text-[12.5px]"
                >
                  {active && (
                    <motion.span
                      layoutId="stage-dock-pill"
                      transition={{
                        duration: reduceMotion ? 0 : 0.24,
                        ease: CB_EASE,
                      }}
                      style={{
                        backgroundColor: 'var(--cb-surface)',
                        borderColor: 'var(--cb-border)',
                      }}
                      className="absolute inset-0 rounded-full border shadow-xs"
                    />
                  )}
                  <span
                    style={{
                      color: active
                        ? 'var(--cb-accent-ink)'
                        : 'var(--cb-ink-secondary)',
                    }}
                    className="relative z-10 inline-flex items-center gap-1.5"
                  >
                    <Icon size={13} />
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop Right Status + Controls */}
          <div className="hidden items-center gap-2.5 sm:flex">
            {isDirty && (
              <button
                type="button"
                onClick={() => setItems(INITIAL_ITEMS)}
                style={{
                  backgroundColor: 'var(--cb-surface)',
                  color: 'var(--cb-ink-secondary)',
                  borderColor: 'var(--cb-border)',
                }}
                className="cb-pressable inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold"
              >
                <RotateCcw size={11} />
                Sıfırla
              </button>
            )}
            <span
              style={{ color: 'var(--cb-accent-ink)' }}
              className="hidden items-center gap-1.5 font-mono text-[11.5px] font-semibold md:inline-flex"
            >
              <span
                style={{ backgroundColor: 'var(--cb-accent)' }}
                className="h-1.5 w-1.5 rounded-full"
              />
              Çevrimdışı · Kayıtlı
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Açık tema' : 'Koyu tema'}
              style={{
                backgroundColor: 'var(--cb-surface)',
                borderColor: 'var(--cb-border)',
                color: 'var(--cb-ink-primary)',
              }}
              className="cb-pressable inline-flex h-8 w-8 items-center justify-center rounded-full border"
            >
              <BlurIconSwap iconKey={isDark ? 'sun' : 'moon'}>
                {isDark ? <Sun size={14} /> : <Moon size={14} />}
              </BlurIconSwap>
            </button>
          </div>
        </div>

        {/* Main 2-Column Interactive App Workspace — Zero clipping on 375px */}
        <div
          style={{ backgroundColor: 'var(--cb-surface-subtle)' }}
          className="grid grid-cols-1 gap-4 p-3.5 sm:gap-5 sm:p-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6"
        >
          {/* Left Panel: Hero Balance / Kasa Summary Card */}
          <BorderBeamCard
            radius={20}
            className="flex min-w-0 flex-col justify-between p-4 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ color: 'var(--cb-ink-secondary)' }}
                  className="text-[13px] font-semibold"
                >
                  {tab === 'kasa' ? 'Tamamlanan Net Kasa' : 'Net Bakiye'}
                </span>
                <span
                  style={{
                    backgroundColor:
                      (tab === 'kasa' ? stats.kasaNet : stats.net) >= 0
                        ? 'var(--cb-accent-soft)'
                        : 'var(--cb-surface-tonal)',
                    color:
                      (tab === 'kasa' ? stats.kasaNet : stats.net) >= 0
                        ? 'var(--cb-accent-ink)'
                        : 'var(--cb-ink-secondary)',
                    borderColor:
                      (tab === 'kasa' ? stats.kasaNet : stats.net) >= 0
                        ? 'var(--cb-accent-border)'
                        : 'var(--cb-border)',
                  }}
                  className="inline-flex items-center gap-1 rounded-full border ps-2.5 pe-3 py-0.5 text-[11.5px] font-semibold"
                >
                  {(tab === 'kasa' ? stats.kasaNet : stats.net) >= 0 ? (
                    <TrendingUp size={12} />
                  ) : (
                    <TrendingDown size={12} />
                  )}
                  {(tab === 'kasa' ? stats.kasaNet : stats.net) > 0
                    ? 'Artıda'
                    : (tab === 'kasa' ? stats.kasaNet : stats.net) < 0
                      ? 'Ekside'
                      : 'Dengede'}
                </span>
              </div>

              <div
                style={{ color: 'var(--cb-ink-primary)' }}
                className="mt-2.5 text-[28px] font-extrabold leading-tight tracking-[-0.035em] sm:text-[40px]"
              >
                <NumberFlow
                  value={formatTRY(
                    tab === 'kasa' ? stats.kasaNet : stats.net,
                    (tab === 'kasa' ? stats.kasaNet : stats.net) > 0,
                  )}
                />
              </div>

              {/* Live Bezier Sparkline */}
              {sparkSvg && (
                <div className="mt-4">
                  <svg
                    viewBox={`0 0 ${sparkSvg.w} ${sparkSvg.h}`}
                    className="h-14 w-full overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="cbSparkAreaWide"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="var(--cb-accent-glow)"
                          stopOpacity="0.24"
                        />
                        <stop
                          offset="100%"
                          stopColor="var(--cb-accent-glow)"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <line
                      x1="6"
                      y1={sparkSvg.h / 2}
                      x2={sparkSvg.w - 6}
                      y2={sparkSvg.h / 2}
                      stroke="var(--cb-border)"
                      strokeWidth="1"
                    />
                    <path d={sparkSvg.area} fill="url(#cbSparkAreaWide)" />
                    <path
                      d={sparkSvg.d}
                      fill="none"
                      stroke="var(--cb-accent)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      className="cb-spark-path"
                    />
                    <circle
                      cx={sparkSvg.last.x}
                      cy={sparkSvg.last.y}
                      r="6"
                      fill="var(--cb-accent-glow)"
                      opacity="0.25"
                    />
                    <circle
                      cx={sparkSvg.last.x}
                      cy={sparkSvg.last.y}
                      r="3.8"
                      fill="var(--cb-surface)"
                    />
                    <circle
                      cx={sparkSvg.last.x}
                      cy={sparkSvg.last.y}
                      r="2.4"
                      fill="var(--cb-accent)"
                    />
                  </svg>
                </div>
              )}
            </div>

            <div className="mt-5">
              {/* Alacak / Borç Split */}
              <div
                style={{
                  backgroundColor: 'var(--cb-surface-tonal)',
                  borderColor: 'var(--cb-border)',
                }}
                className="grid grid-cols-2 divide-x divide-[var(--cb-border)] rounded-[14px] border p-3 sm:rounded-[16px] sm:p-4"
              >
                <div className="min-w-0 pe-2.5 sm:pe-3.5">
                  <div
                    style={{ color: 'var(--cb-ink-secondary)' }}
                    className="flex items-center gap-1 text-[11px] font-semibold sm:text-[11.5px]"
                  >
                    <ArrowUpRight
                      size={13}
                      style={{ color: 'var(--cb-accent-ink)' }}
                    />
                    {tab === 'kasa' ? 'Gelen' : 'Alacak'}
                  </div>
                  <div
                    style={{ color: 'var(--cb-accent-ink)' }}
                    className="mt-1 whitespace-nowrap text-[14px] font-bold tracking-[-0.02em] sm:text-[17px]"
                  >
                    <NumberFlow
                      value={formatTRY(
                        tab === 'kasa' ? stats.kasaRec : stats.activeRec,
                        true,
                        false,
                      )}
                    />
                  </div>
                </div>
                <div className="min-w-0 ps-2.5 sm:ps-3.5">
                  <div
                    style={{ color: 'var(--cb-ink-secondary)' }}
                    className="flex items-center gap-1 text-[11px] font-semibold sm:text-[11.5px]"
                  >
                    <ArrowDownLeft size={13} />
                    {tab === 'kasa' ? 'Giden' : 'Borç'}
                  </div>
                  <div
                    style={{ color: 'var(--cb-ink-primary)' }}
                    className="mt-1 whitespace-nowrap text-[14px] font-bold tracking-[-0.02em] sm:text-[17px]"
                  >
                    <NumberFlow
                      value={formatTRY(
                        -(tab === 'kasa' ? stats.kasaDebt : stats.activeDebt),
                        false,
                        false,
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Proportional Emerald Bar */}
              <div className="mt-4">
                <div
                  style={{ backgroundColor: 'var(--cb-border)' }}
                  className="flex h-2 w-full overflow-hidden rounded-full"
                >
                  <div
                    style={{
                      width: `${tab === 'kasa' ? stats.kasaPct : stats.recPct}%`,
                      backgroundColor: 'var(--cb-accent)',
                      transition: 'width 400ms var(--cb-ease)',
                    }}
                  />
                </div>
                <div
                  style={{ color: 'var(--cb-ink-secondary)' }}
                  className="tabular-nums mt-2 flex items-center justify-between text-[11.5px] font-semibold"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: 'var(--cb-accent)' }}
                      className="h-1.5 w-1.5 rounded-full"
                    />
                    {tab === 'kasa' ? 'Gelen' : 'Alacak'} %
                    {tab === 'kasa' ? stats.kasaPct : stats.recPct}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: 'var(--cb-ink-muted)' }}
                      className="h-1.5 w-1.5 rounded-full"
                    />
                    {tab === 'kasa' ? 'Giden' : 'Borç'} %
                    {100 - (tab === 'kasa' ? stats.kasaPct : stats.recPct)}
                  </span>
                </div>
              </div>
            </div>
          </BorderBeamCard>

          {/* Right Panel: Live Interactive Transactions / Upcoming Dues */}
          <div
            style={{
              backgroundColor: 'var(--cb-surface)',
              borderColor: 'var(--cb-card-ring)',
              boxShadow: 'var(--cb-card-shadow)',
            }}
            className="flex min-w-0 flex-col rounded-[20px] border p-4 sm:p-5"
          >
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3
                  style={{ color: 'var(--cb-ink-primary)' }}
                  className="text-[15px] font-bold tracking-[-0.015em]"
                >
                  {tab === 'ozet'
                    ? 'Yaklaşan Vadeler'
                    : tab === 'islemler'
                      ? 'Aktif İşlemler'
                      : 'Tamamlanan Kayıtlar'}
                </h3>
                <span
                  style={{
                    backgroundColor: 'var(--cb-surface-tonal)',
                    color: 'var(--cb-ink-secondary)',
                  }}
                  className="tabular-nums rounded-full px-2 py-0.5 text-[11px] font-bold"
                >
                  {visibleList.length}
                </span>
              </div>

              {tab === 'islemler' && (
                <div
                  style={{
                    backgroundColor: 'var(--cb-surface-tonal)',
                    borderColor: 'var(--cb-border)',
                  }}
                  className="inline-flex rounded-full border p-0.5 text-[11.5px] font-semibold"
                >
                  {(
                    [
                      { id: 'borc' as const, label: `Borç (${stats.borclar.length})` },
                      { id: 'alacak' as const, label: `Alacak (${stats.alacaklar.length})` },
                    ]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSegment(opt.id)}
                      style={{
                        backgroundColor:
                          segment === opt.id ? 'var(--cb-surface)' : 'transparent',
                        color:
                          segment === opt.id
                            ? 'var(--cb-ink-primary)'
                            : 'var(--cb-ink-secondary)',
                      }}
                      className="rounded-full px-3 py-1 transition-colors"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${tab}-${segment}`}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: CB_EASE }}
                className="flex-1 divide-y divide-[var(--cb-border)]"
              >
                {visibleList.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2.5 py-3 first:pt-1 last:pb-1 sm:gap-3.5"
                  >
                    <div
                      style={{
                        backgroundColor: item.isDebt
                          ? 'var(--cb-surface-tonal)'
                          : 'var(--cb-accent-soft)',
                        color: item.isDebt
                          ? 'var(--cb-ink-primary)'
                          : 'var(--cb-accent-ink)',
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] sm:h-10 sm:w-10 sm:rounded-[12px]"
                    >
                      {item.isDebt ? (
                        <ArrowDownLeft size={15} />
                      ) : (
                        <ArrowUpRight size={15} />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p
                          style={{ color: 'var(--cb-ink-primary)' }}
                          className="truncate text-[13px] font-bold sm:text-[14px]"
                        >
                          {item.name}
                        </p>
                        <span
                          style={{
                            backgroundColor: item.overdue
                              ? 'var(--cb-danger-soft)'
                              : item.urgent
                                ? 'var(--cb-ink-primary)'
                                : 'var(--cb-surface-tonal)',
                            color: item.overdue
                              ? 'var(--cb-danger)'
                              : item.urgent
                                ? 'var(--cb-surface)'
                                : 'var(--cb-ink-secondary)',
                          }}
                          className="hidden shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold sm:inline-block"
                        >
                          {item.isPaid ? 'Tamamlandı' : item.dayBadge}
                        </span>
                      </div>
                      <p
                        style={{ color: 'var(--cb-ink-muted)' }}
                        className="mt-0.5 flex items-center gap-1 truncate text-[11px] sm:gap-1.5 sm:text-[12px]"
                      >
                        <Calendar size={10} className="shrink-0" />
                        <span className="shrink-0">{item.dueLabel}</span>
                        <span className="hidden sm:inline">·</span>
                        <span className="hidden truncate sm:inline">{item.note}</span>
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                      <p
                        style={{
                          color: item.isDebt
                            ? 'var(--cb-ink-primary)'
                            : 'var(--cb-accent-ink)',
                        }}
                        className="tabular-nums whitespace-nowrap text-[12.5px] font-bold sm:text-[14px]"
                      >
                        {formatTRY(
                          item.isDebt ? -item.amount : item.amount,
                          !item.isDebt,
                          false,
                        )}
                      </p>

                      <button
                        type="button"
                        onClick={() => togglePaid(item.id)}
                        aria-label={item.isPaid ? 'Geri Al' : 'Tamamla'}
                        style={{
                          backgroundColor: item.isPaid
                            ? 'var(--cb-surface-tonal)'
                            : 'var(--cb-accent-soft)',
                          color: item.isPaid
                            ? 'var(--cb-ink-secondary)'
                            : 'var(--cb-accent-ink)',
                          borderColor: item.isPaid
                            ? 'var(--cb-border)'
                            : 'var(--cb-accent-border)',
                        }}
                        className="cb-pressable inline-flex h-8 w-8 items-center justify-center gap-1 rounded-[9px] border text-[11.5px] font-bold sm:h-auto sm:w-auto sm:rounded-[10px] sm:px-2.5 sm:py-1.5"
                      >
                        {item.isPaid ? (
                          <>
                            <Undo2 size={12} />
                            <span className="hidden sm:inline">Geri Al</span>
                          </>
                        ) : (
                          <>
                            <Check size={13} />
                            <span className="hidden sm:inline">Tamamla</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}

                {visibleList.length === 0 && (
                  <div
                    style={{ color: 'var(--cb-ink-secondary)' }}
                    className="py-10 text-center text-[13.5px]"
                  >
                    Bu görünümde kayıt kalmadı. Üstten sıfırlayabilirsin.
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
