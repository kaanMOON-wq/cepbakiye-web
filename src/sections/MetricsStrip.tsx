import { METRICS } from '../data/content';
import { CountUp } from '../components/reactbits/CountUp';

export function MetricsStrip() {
  return (
    <section
      aria-label="Teknik özet metrikleri"
      style={{
        backgroundColor: 'var(--cb-surface-subtle)',
      }}
      className="px-5 sm:px-10"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {METRICS.map((item, idx) => (
          <div
            key={item.label}
            style={{ borderColor: 'var(--cb-border)' }}
            className={`py-6 sm:py-8 ${
              idx % 2 === 1 ? 'border-s ps-5 sm:ps-6' : 'pe-4 sm:pe-6'
            } ${idx >= 2 ? 'border-t lg:border-t-0' : ''} ${
              idx > 0 ? 'lg:border-s lg:ps-8' : 'lg:ps-0'
            } lg:pe-8`}
          >
            <div
              style={{ color: 'var(--cb-ink-primary)' }}
              className="text-[26px] font-extrabold leading-none tracking-[-0.035em] sm:text-[34px]"
            >
              <CountUp
                to={item.value}
                decimals={item.decimals ?? 0}
                suffix={item.suffix ?? ''}
              />
            </div>
            <p
              style={{ color: 'var(--cb-ink-primary)' }}
              className="mt-2.5 text-[13.5px] font-bold tracking-[-0.01em] sm:text-[14px]"
            >
              {item.label}
            </p>
            <p
              style={{ color: 'var(--cb-ink-muted)' }}
              className="mt-0.5 text-[12px] leading-snug sm:text-[12.5px]"
            >
              {item.sublabel}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
