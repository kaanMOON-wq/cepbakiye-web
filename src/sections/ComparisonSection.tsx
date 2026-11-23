import { Check, X } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/content';
import { StarBorder } from '../components/reactbits/StarBorder';

export function ComparisonSection() {
  return (
    <section
      id="karsilastirma"
      className="px-6 py-20 sm:px-10 lg:py-24"
    >
      <div className="max-w-2xl">
        <p
          style={{ color: 'var(--cb-accent-ink)' }}
          className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em]"
        >
          NEDEN CEP BAKİYE?
        </p>
        <h2
          style={{ color: 'var(--cb-ink-primary)' }}
          className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold leading-[1.12] tracking-[-0.03em] [text-wrap:balance]"
        >
          Bulut abonelikleri yerine{' '}
          <span className="font-editorial font-normal">tam yerel mülkiyet.</span>
        </h2>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {/* Classical Cloud Apps */}
        <div
          style={{
            backgroundColor: 'var(--cb-surface-subtle)',
            borderColor: 'var(--cb-border)',
          }}
          className="rounded-[24px] border p-6 sm:p-8"
        >
          <div className="flex items-center justify-between gap-2 pb-5">
            <h3
              style={{ color: 'var(--cb-ink-secondary)' }}
              className="text-[17px] font-bold tracking-[-0.015em]"
            >
              Klasik Bulut Uygulamaları
            </h3>
            <span
              style={{
                color: 'var(--cb-ink-muted)',
                borderColor: 'var(--cb-border)',
              }}
              className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
            >
              Sunucu Bağımlı
            </span>
          </div>

          <ul className="divide-y divide-[var(--cb-border)] border-t border-[var(--cb-border)]">
            {COMPARISON_ROWS.map((row) => (
              <li key={row.feature} className="flex items-start gap-3 py-4">
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: 'var(--cb-surface-tonal)',
                    color: 'var(--cb-ink-muted)',
                  }}
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                >
                  <X size={12} />
                </span>
                <div>
                  <p
                    style={{ color: 'var(--cb-ink-primary)' }}
                    className="text-[14px] font-semibold"
                  >
                    {row.feature}
                  </p>
                  <p
                    style={{ color: 'var(--cb-ink-muted)' }}
                    className="mt-0.5 text-[13.5px] leading-snug"
                  >
                    {row.cloudApps}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Cep Bakiye Local Architecture */}
        <StarBorder radius={24} speedSeconds={7.5} innerClassName="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2 pb-5">
            <h3
              style={{ color: 'var(--cb-ink-primary)' }}
              className="text-[17px] font-extrabold tracking-[-0.015em]"
            >
              Cep Bakiye · Yerel Mimari
            </h3>
            <span
              style={{
                backgroundColor: 'var(--cb-accent-soft)',
                color: 'var(--cb-accent-ink)',
                borderColor: 'var(--cb-accent-border)',
              }}
              className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold"
            >
              %100 Cihazda
            </span>
          </div>

          <ul className="divide-y divide-[var(--cb-border)] border-t border-[var(--cb-border)]">
            {COMPARISON_ROWS.map((row) => (
              <li key={row.feature} className="flex items-start gap-3 py-4">
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: 'var(--cb-accent-soft)',
                    color: 'var(--cb-accent-ink)',
                  }}
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                >
                  <Check size={12} />
                </span>
                <div>
                  <p
                    style={{ color: 'var(--cb-ink-primary)' }}
                    className="text-[14px] font-bold"
                  >
                    {row.feature}
                  </p>
                  <p
                    style={{ color: 'var(--cb-ink-secondary)' }}
                    className="mt-0.5 text-[13.5px] leading-snug"
                  >
                    {row.cepBakiye}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </StarBorder>
      </div>
    </section>
  );
}
