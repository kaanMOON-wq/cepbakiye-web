import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/content';
import { CB_EASE } from '../components/MotionPrimitives';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="sss"
      className="px-6 py-20 sm:px-10 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-12">
        <div>
          <p
            style={{ color: 'var(--cb-accent-ink)' }}
            className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em]"
          >
            SSS
          </p>
          <h2
            style={{ color: 'var(--cb-ink-primary)' }}
            className="mt-2.5 text-[clamp(1.75rem,3vw,2.2rem)] font-extrabold leading-[1.15] tracking-[-0.03em]"
          >
            Sık sorulanlar
          </h2>
          <p
            style={{ color: 'var(--cb-ink-secondary)' }}
            className="mt-2.5 text-[15px] leading-[1.6]"
          >
            Gizlilik, çevrimdışı çalışma ve APK kurulumu hakkında kısa yanıtlar.
          </p>
        </div>

        <div
          style={{ borderColor: 'var(--cb-border)' }}
          className="divide-y divide-[var(--cb-border)] border-y"
        >
          {FAQS.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-4.5 text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cb-accent)]"
                >
                  <span
                    style={{ color: 'var(--cb-ink-primary)' }}
                    className="text-[15px] font-bold leading-snug"
                  >
                    {item.q}
                  </span>
                  <ChevronDown
                    size={17}
                    style={{
                      color: 'var(--cb-ink-muted)',
                      transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 200ms var(--cb-ease)',
                    }}
                    className="shrink-0"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={
                        reduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: CB_EASE }}
                      className="overflow-hidden"
                    >
                      <p
                        style={{ color: 'var(--cb-ink-secondary)' }}
                        className="pb-4.5 text-[14.5px] leading-[1.62]"
                      >
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
