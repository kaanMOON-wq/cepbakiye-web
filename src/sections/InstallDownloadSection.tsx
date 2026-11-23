import { ArrowRight } from 'lucide-react';
import {
  APK_FILENAME,
  APK_SIZE,
  APK_URL,
  APP_VERSION,
  INSTALL_STEPS,
} from '../data/content';
import { ClickSpark } from '../components/reactbits/ClickSpark';
import { Magnet } from '../components/reactbits/Magnet';
import { Noise } from '../components/reactbits/Noise';
import { StarBorder } from '../components/reactbits/StarBorder';

export interface InstallDownloadSectionProps {
  accentHex: string;
}

export function InstallDownloadSection({
  accentHex,
}: InstallDownloadSectionProps) {
  return (
    <section
      id="kurulum"
      style={{
        backgroundColor: 'var(--cb-surface-subtle)',
      }}
      className="px-6 py-20 sm:px-10 lg:py-24"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,430px)] lg:gap-12">
        <div>
          <p
            style={{ color: 'var(--cb-accent-ink)' }}
            className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em]"
          >
            DOĞRUDAN KURULUM
          </p>
          <h2
            style={{ color: 'var(--cb-ink-primary)' }}
            className="mt-2.5 text-[clamp(1.75rem,3vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.03em]"
          >
            Üç adımda kurulum
          </h2>
          <p
            style={{ color: 'var(--cb-ink-secondary)' }}
            className="mt-3 max-w-[46ch] text-[15.5px] leading-[1.6]"
          >
            Play Store veya hesap gerekmeden doğrudan Android telefonuna
            yükleyebilirsin.
          </p>

          <ol className="mt-8 space-y-6">
            {INSTALL_STEPS.map((s) => (
              <li key={s.num} className="flex items-start gap-4">
                <span
                  style={{
                    backgroundColor: 'var(--cb-surface)',
                    borderColor: 'var(--cb-border)',
                    color: 'var(--cb-accent-ink)',
                  }}
                  className="tabular-nums inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border font-mono text-[12px] font-bold"
                >
                  {s.num}
                </span>
                <div>
                  <p
                    style={{ color: 'var(--cb-ink-primary)' }}
                    className="text-[15.5px] font-bold"
                  >
                    {s.title}
                  </p>
                  <p
                    style={{ color: 'var(--cb-ink-secondary)' }}
                    className="mt-1 text-[14px] leading-[1.55]"
                  >
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <StarBorder radius={26} speedSeconds={6.5} innerClassName="relative p-6 sm:p-8">
          <Noise opacity={0.025} />
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ color: 'var(--cb-ink-primary)' }}
                className="text-[18px] font-extrabold tracking-[-0.02em]"
              >
                Cep Bakiye APK
              </span>
              <span
                style={{
                  backgroundColor: 'var(--cb-accent-soft)',
                  color: 'var(--cb-accent-ink)',
                  borderColor: 'var(--cb-accent-border)',
                }}
                className="tabular-nums rounded-full border px-2.5 py-0.5 font-mono text-[11.5px] font-semibold"
              >
                v{APP_VERSION}
              </span>
            </div>

            <dl
              style={{ borderColor: 'var(--cb-border)' }}
              className="mt-6 divide-y divide-[var(--cb-border)] border-y text-[13.5px]"
            >
              {[
                { k: 'Dosya', v: APK_FILENAME },
                { k: 'Boyut', v: APK_SIZE },
                { k: 'Gereksinim', v: 'Android 8.0+ (Universal)' },
                { k: 'Ağ izni', v: 'Yok · %100 Çevrimdışı' },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <dt style={{ color: 'var(--cb-ink-muted)' }}>{row.k}</dt>
                  <dd
                    style={{ color: 'var(--cb-ink-primary)' }}
                    className="tabular-nums font-semibold"
                  >
                    {row.v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <ClickSpark sparkColor={accentHex} className="w-full">
                <Magnet padding={28} strength={6} className="w-full">
                  <a
                    href={APK_URL}
                    download={APK_FILENAME}
                    style={{
                      backgroundColor: 'var(--cb-accent)',
                      color: 'var(--cb-on-accent)',
                    }}
                    className="cb-pressable flex w-full items-center justify-between rounded-full py-2.5 pe-2.5 ps-6 text-[15px] font-bold hover:brightness-105"
                  >
                    <span>Android APK İndir</span>
                    <span
                      style={{
                        backgroundColor: 'rgba(0, 0, 0, 0.14)',
                      }}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full"
                    >
                      <ArrowRight size={16} />
                    </span>
                  </a>
                </Magnet>
              </ClickSpark>
            </div>
          </div>
        </StarBorder>
      </div>
    </section>
  );
}
