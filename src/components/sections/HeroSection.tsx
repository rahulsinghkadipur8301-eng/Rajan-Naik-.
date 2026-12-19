import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AtmosphericCanvas } from '../three/AtmosphericCanvas';
import { getPhoto } from '../../data/photos';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const copyWrapRef = useRef<HTMLDivElement | null>(null);

  const heroPortrait = getPhoto('14');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Subtle entrance (immediate readability: start opacity >= 0.25 or crisp fast settle)
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.fromTo(
        portraitWrapRef.current,
        { scale: 1.035, opacity: 0.75 },
        { scale: 1, opacity: 1, duration: 0.95, ease: 'power3.out', clearProps: 'transform' },
      );

      // Bidirectional scroll-linked parallax
      gsap.to(portraitWrapRef.current, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to(copyWrapRef.current, {
        yPercent: -8,
        opacity: 0.65,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(id === 'journey' ? '/journey' : '/work');
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#071321]"
    >
      {/* Layered Atmospheric Foundation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 30%, rgba(232, 121, 36, 0.16) 0%, rgba(11, 28, 48, 0.45) 36%, rgba(7, 19, 33, 0.96) 72%, #050A10 100%)',
        }}
      />

      {/* Shared Three.js Architectural Heritage Scene */}
      <AtmosphericCanvas className="z-[1]" />

      {/* Subtle Warm Ambient Depth (replaces dotted film-grain grid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 72% 42%, rgba(201, 165, 104, 0.08) 0%, transparent 65%), linear-gradient(180deg, rgba(5,10,16,0.22) 0%, transparent 24%, transparent 78%, rgba(7,19,33,0.92) 100%)',
        }}
      />

      {/* Desktop & Mobile Hero Grid */}
      <div className="editorial-container relative z-[4] flex flex-1 flex-col justify-center pt-[74px] pb-24 lg:grid lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-24 lg:pb-0">
        {/* Right/Top Portrait Column (positioned prominently on mobile, right 50% on desktop) */}
        <div
          ref={portraitWrapRef}
          className="relative order-1 mx-auto mb-5 w-full max-w-[268px] sm:max-w-[360px] lg:order-2 lg:col-span-6 lg:mb-0 lg:max-w-[580px] lg:justify-self-end"
        >
          {/* Architectural Arch Backing Frame (subtle champagne-gold contour) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 bottom-0 rounded-t-[999px] border border-b-0 border-[#C9A568]/28 lg:-inset-4 lg:bottom-0"
          />
          <div className="relative aspect-[5/5.4] w-full overflow-hidden rounded-t-[999px] bg-[#0B1C30] shadow-[0_32px_96px_rgba(0,0,0,0.52)] lg:aspect-[5/6] lg:max-h-[86svh]">
            <img
              src={heroPortrait.src}
              alt={heroPortrait.alt[lang] || heroPortrait.alt.en}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              style={{
                objectPosition: '76% 18%',
                transform: 'scale(1.36)',
                transformOrigin: '94% 28%',
              }}
              className="h-full w-full object-cover"
            />
            {/* Progressive lower blend into Midnight Navy */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(7,19,33,0.08) 0%, rgba(7,19,33,0.0) 35%, rgba(7,19,33,0.22) 76%, rgba(7,19,33,0.96) 100%)',
              }}
            />
            {/* Subtle side vignette blending portrait naturally into background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(7,19,33,0.45) 0%, rgba(7,19,33,0.05) 18%, rgba(7,19,33,0) 40%)',
              }}
            />
          </div>
        </div>

        {/* Left Copy Column */}
        <div
          ref={copyWrapRef}
          className="relative order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:self-center lg:pb-16 lg:pt-8 lg:items-start lg:text-left"
        >
          <div className="hero-stagger flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#C9A568]" />
            <span className="eyebrow-label text-[#E8D3A3]">{t('brand.eyebrow')}</span>
          </div>

          <p className="hero-stagger mt-2.5 text-sm font-medium tracking-[0.12em] text-[#C9A568] lg:mt-4">
            {t('brand.shri')}
          </p>

          <h1 className="hero-stagger type-hero mt-0.5 text-[#FAF7F0] lg:mt-1">
            {t('brand.name')}
          </h1>

          <p className="hero-stagger mt-1 font-display text-lg font-medium text-[#E8D3A3]/90 sm:text-2xl lg:mt-2">
            {t('brand.devanagari')}
          </p>

          <div className="hero-stagger gold-rule-left my-3 w-full max-w-[260px] lg:mx-0 lg:my-5" />

          <p className="hero-stagger text-sm font-medium text-[#E7EDF4] sm:text-lg">
            {t('brand.title')}
          </p>
          <p className="hero-stagger mt-0.5 text-xs text-[#B7C2D0] sm:text-base">
            {t('brand.constituency')}
          </p>

          <p className="hero-stagger mt-3 hidden max-w-md text-sm leading-relaxed text-[#B7C2D0] sm:block sm:text-base lg:mt-4">
            {t('hero.supporting')}
          </p>

          <div className="hero-stagger mt-4 flex w-full flex-row gap-2.5 sm:w-auto sm:items-center lg:mt-7 lg:gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('journey')}
              className="group inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#E87924] px-4 py-2.5 text-xs font-semibold text-[#071321] transition-colors hover:bg-[#f18c3c] sm:flex-none sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>{t('hero.primaryCta')}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('infrastructure')}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center border border-[#C9A568]/50 bg-[#071321]/60 px-4 py-2.5 text-xs font-medium text-[#FAF7F0] transition-colors hover:border-[#E8D3A3] hover:bg-[#0B1C30] sm:flex-none sm:px-6 sm:py-3 sm:text-sm"
            >
              {t('hero.secondaryCta')}
            </button>
          </div>

          {/* Scroll Indicator integrated cleanly beneath left copy on desktop */}
          <div className="hero-stagger mt-10 hidden items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#C9A568]/80 lg:flex">
            <span>{t('hero.scrollCue')}</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>

      {/* Seamless lower fade to next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-16 bg-gradient-to-t from-[#071321] to-transparent"
      />
    </section>
  );
};
