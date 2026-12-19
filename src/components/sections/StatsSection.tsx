import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HOME_STATS } from '../../data/profile';

const formatIndian = (num: number, isYear?: boolean) =>
  isYear ? String(num) : num.toLocaleString('en-IN');

export const StatsSection: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const ref = useRef<HTMLElement | null>(null);
  const [counts, setCounts] = useState<number[]>(HOME_STATS.map((s) => s.value));
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const start = performance.now();
          const duration = 950;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCounts(
              HOME_STATS.map((s) =>
                s.isYear ? s.value : Math.round(s.value * eased),
              ),
            );
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Key electoral and constituency figures"
      className="relative border-y border-[#C9A568]/20 bg-[#050A10] text-[#FAF7F0]"
    >
      <div className="editorial-container py-12 md:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[#C9A568]/22">
          {HOME_STATS.map((item, idx) => (
            <div
              key={item.index}
              className="flex flex-col lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#C9A568]/80 tabular-nums">
                {item.index}
              </span>
              <span className="mt-2 font-sans text-[clamp(2rem,3.6vw,3.35rem)] font-semibold leading-none tracking-[-0.02em] text-[#FAF7F0] tabular-nums">
                {formatIndian(counts[idx], item.isYear)}
              </span>
              <span className="mt-3 max-w-[20ch] text-xs leading-relaxed text-[#B7C2D0] sm:text-sm">
                {item.label[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
