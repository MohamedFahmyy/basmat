"use client";

import { useCatalog } from "@/components/CatalogContext";
import { BrandLogo } from "@/components/Placeholder";

const HORECA_POINTS = [
  "عبوات كيلو وجرامات كبيرة",
  "مقادير ثابتة في كل عبوة",
  "تشكيلة تغطي البهارات والخلطات والبقوليات",
  "تجهيز الطلبات بالكميات المطلوبة",
] as const;

export function HorecaBand() {
  const { hasAsset } = useCatalog();
  const hasWhiteLogo = hasAsset("/brand/logo-white.svg");

  return (
    <section
      id="horeca"
      aria-labelledby="horeca-heading"
      className="scroll-mt-[72px] border-t border-[var(--gold)] bg-[var(--ink)] py-[56px] text-[var(--paper)] md:py-[96px]"
    >
      <div className="mx-auto max-w-[1400px] px-[24px]">
        <div className="grid grid-cols-1 items-start gap-[40px] lg:grid-cols-2 lg:gap-[72px]">
          {/* Right column on desktop (start in RTL): Bullets + ghost pill CTA */}
          <div className="order-2 lg:order-1 text-start">
            <ul className="space-y-4">
              {HORECA_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-4 text-[1rem] leading-[1.8] text-[var(--paper)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[13px] h-[1px] w-[20px] shrink-0 bg-[var(--gold)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <a
                href="#contact"
                className="inline-flex h-[46px] items-center justify-center rounded-full border border-[var(--paper)] bg-transparent px-7 text-[0.95rem] font-medium text-[var(--paper)] transition-colors duration-200 ease-out hover:border-[var(--gold)] hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
              >
                اطلب عرض سعر
              </a>
            </div>
          </div>

          {/* Left column on desktop (end in RTL): H2 + paragraph */}
          <div className="order-1 lg:order-2 text-start">
            {hasWhiteLogo ? (
              <div className="mb-6">
                <BrandLogo available={hasWhiteLogo} inverted />
              </div>
            ) : null}

            <h2
              id="horeca-heading"
              className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.15] text-[var(--paper)]"
            >
              قطاع الفنادق والمطاعم
            </h2>

            <div
              aria-hidden="true"
              className="my-5 h-px w-full bg-[var(--gold)]/35"
            />

            <p className="max-w-[540px] text-[1rem] leading-[1.8] text-[var(--paper)]/85">
              نوفّر عبوات الكيلو والأحجام الكبيرة وتوريد الجملة للمطاعم والفنادق
              وشركات التموين والمخابز، بتشكيلة واسعة من البهارات والخلطات
              والأعشاب والبقوليات الجاهزة للتشغيل اليومي.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
