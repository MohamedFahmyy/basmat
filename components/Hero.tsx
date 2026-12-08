"use client";

import { useCallback, useEffect, useState } from "react";
import { useCatalog } from "@/components/CatalogContext";
import { SafeImage } from "@/components/Placeholder";

type HeroSlide = {
  id: number;
  eyebrow: string;
  headline: string;
  subline: string;
  desktopImage: string;
  mobileImage: string;
  placeholderLabel: string;
};

const SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrow: "SPICES & SEASONINGS",
    headline: "نكهة البيت، بمقادير مضبوطة",
    subline:
      "بهارات وأعشاب وخلطات وتوابل وبقوليات، بتعبئة تجزئة وعبوات للفنادق والمطاعم.",
    desktopImage: "/hero/hero-1.jpg",
    mobileImage: "/hero/hero-1-mobile.jpg",
    placeholderLabel: "صورة العرض الرئيسية 1",
  },
  {
    id: 2,
    eyebrow: "HERBS & BLENDS",
    headline: "خلطات جاهزة لكل طبق",
    subline: "خلطات كبسة وبرياني ومندي وشاورما وتندوري، بمقادير ثابتة في كل عبوة.",
    desktopImage: "/hero/hero-2.jpg",
    mobileImage: "/hero/hero-2-mobile.jpg",
    placeholderLabel: "صورة العرض الرئيسية 2",
  },
  {
    id: 3,
    eyebrow: "HORECA PACKS",
    headline: "عبوات تكفي مطبخك",
    subline: "عبوات كيلو وجرامات كبيرة للمطاعم والفنادق والمخابز.",
    desktopImage: "/hero/hero-3.jpg",
    mobileImage: "/hero/hero-3-mobile.jpg",
    placeholderLabel: "صورة العرض الرئيسية 3",
  },
];

export function Hero() {
  const { hasAsset } = useCatalog();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="العروض الرئيسية"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className="relative w-full min-h-[70vh] md:min-h-[82vh] overflow-hidden border-b border-[var(--line)] bg-[var(--plaster)]"
    >
      {SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        const desktopAvailable = hasAsset(slide.desktopImage);
        const mobileAvailable = hasAsset(slide.mobileImage);

        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`الشريحة ${slide.id} من ${SLIDES.length}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 flex items-center transition-opacity duration-700 ease-out ${
              isActive
                ? "opacity-100 z-10 pointer-events-auto"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background image (desktop + mobile variants) with subtle Ken Burns motion */}
            <div
              key={`desk-${slide.id}-${isActive ? "on" : "off"}`}
              className={`absolute inset-0 hidden md:block ${isActive ? "hero-ken-burns" : ""}`}
            >
              <SafeImage
                src={slide.desktopImage}
                alt={slide.headline}
                available={desktopAvailable}
                label={slide.placeholderLabel}
                aspect="hero"
                variant="hero"
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover"
                placeholderClassName="rounded-none border-0"
              />
            </div>

            <div
              key={`mob-${slide.id}-${isActive ? "on" : "off"}`}
              className={`absolute inset-0 md:hidden ${isActive ? "hero-ken-burns" : ""}`}
            >
              <SafeImage
                src={slide.mobileImage}
                alt={slide.headline}
                available={mobileAvailable}
                label={slide.placeholderLabel}
                aspect="hero"
                variant="hero"
                fill
                sizes="100vw"
                priority={index === 0}
                className="object-cover"
                placeholderClassName="rounded-none border-0"
              />
            </div>

            {/* Light --paper overlay fading across the slide */}
            <div className="hero-overlay absolute inset-0" aria-hidden="true" />

            {/* Slide content, right-aligned (start in RTL) in a 560px column */}
            <div className="relative z-10 mx-auto w-full max-w-[1400px] px-[24px] py-[64px] md:py-[96px]">
              <div
                key={`content-${slide.id}-${isActive ? "on" : "off"}`}
                className="max-w-[560px] text-start ps-2 pe-2 md:ps-10"
              >
                <p
                  dir="ltr"
                  style={{ animationDelay: "60ms" }}
                  className={`font-latin mb-4 inline-block text-[0.75rem] font-normal text-[var(--gold)] ${isActive ? "hero-text-in" : ""}`}
                >
                  {slide.eyebrow}
                </p>

                {index === 0 ? (
                  <h1
                    style={{ animationDelay: "140ms" }}
                    className={`text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.15] text-[var(--ink)] ${isActive ? "hero-text-in" : ""}`}
                  >
                    {slide.headline}
                  </h1>
                ) : (
                  <p
                    aria-level={1}
                    role="heading"
                    style={{ animationDelay: "140ms" }}
                    className={`text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.15] text-[var(--ink)] ${isActive ? "hero-text-in" : ""}`}
                  >
                    {slide.headline}
                  </p>
                )}

                <p
                  style={{ animationDelay: "230ms" }}
                  className={`mt-5 max-w-[480px] text-[1rem] leading-[1.8] text-[var(--muted)] ${isActive ? "hero-text-in" : ""}`}
                >
                  {slide.subline}
                </p>

                <div
                  style={{ animationDelay: "320ms" }}
                  className={`mt-8 flex flex-wrap items-center gap-3 ${isActive ? "hero-text-in" : ""}`}
                >
                  <a
                    href="#contact"
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex h-[46px] items-center justify-center rounded-full bg-[var(--spice)] px-7 text-[0.95rem] font-medium text-[var(--card)] transition-opacity duration-200 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                  >
                    اطلب عرض سعر
                  </a>

                  <a
                    href="#catalog"
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex h-[46px] items-center justify-center rounded-full border border-[var(--ink)] bg-transparent px-7 text-[0.95rem] font-medium text-[var(--ink)] transition-colors duration-200 ease-out hover:bg-[var(--ink)] hover:text-[var(--card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                  >
                    تصفح المنتجات
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Outer-edge circular arrow controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="الشريحة السابقة"
        className="absolute start-3 md:start-6 top-1/2 z-20 -translate-y-1/2 flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="الشريحة التالية"
        className="absolute end-3 md:end-6 top-1/2 z-20 -translate-y-1/2 flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      {/* Bottom centred dots */}
      <div
        role="tablist"
        aria-label="اختيار الشريحة"
        className="absolute inset-x-0 bottom-6 z-20 flex items-center justify-center gap-3"
      >
        {SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-current={isActive ? "true" : undefined}
              aria-label={`الانتقال إلى الشريحة ${slide.id}`}
              onClick={() => setActiveIndex(index)}
              className={`relative h-[10px] overflow-hidden rounded-full transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)] ${
                isActive
                  ? "w-[36px] bg-[var(--ink)]/20"
                  : "w-[10px] bg-[var(--ink)]/25 hover:bg-[var(--ink)]/50"
              }`}
            >
              {isActive ? (
                <span
                  key={`progress-${slide.id}-${activeIndex}`}
                  aria-hidden="true"
                  className={`hero-progress-bar absolute inset-0 block rounded-full bg-[var(--spice)] ${
                    isPaused ? "hero-progress-paused" : ""
                  }`}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
