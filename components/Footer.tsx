"use client";

import { CATEGORIES, CONTACT } from "@/data/products";
import { useCatalog } from "@/components/CatalogContext";
import { BrandLogo } from "@/components/Placeholder";

export function Footer() {
  const { selectCategory, hasAsset } = useCatalog();

  return (
    <>
      <footer className="border-t border-[var(--line)] bg-[var(--plaster)] pt-[56px] pb-[32px] md:pt-[72px]">
        <div className="mx-auto max-w-[1400px] px-[24px]">
          <div className="grid grid-cols-1 gap-[40px] sm:grid-cols-2 lg:grid-cols-4">
            {/* Column A: Logo, short Arabic line, social placeholders */}
            <div className="text-start">
              <a
                href="#top"
                aria-label="شركة بسمة الكويت — العودة إلى الأعلى"
                className="inline-block rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--spice)]"
              >
                <BrandLogo available={hasAsset("/brand/logo.svg")} />
              </a>

              <p className="mt-4 max-w-[280px] text-[0.9rem] leading-[1.8] text-[var(--muted)]">
                توريد وتوزيع البهارات والأعشاب والخلطات والبقوليات ومنتجات المؤونة
                في الكويت.
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="إنستغرام"
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--gold)] hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="واتساب"
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--gold)] hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                  </svg>
                </a>

                <a
                  href={CONTACT.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="إكس"
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--gold)] hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4l16 16" />
                    <path d="M20 4 4 20" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column B: Categories */}
            <div className="text-start">
              <h3 className="text-[1rem] font-bold leading-[1.15] text-[var(--ink)]">
                الأقسام
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {CATEGORIES.map((category) => (
                  <li key={category.slug}>
                    <a
                      href={`#cat=${category.slug}`}
                      onClick={(event) => {
                        event.preventDefault();
                        selectCategory(category.slug, { scroll: true });
                      }}
                      className="text-[0.9rem] text-[var(--muted)] transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                    >
                      {category.nameAr}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column C: Pages */}
            <div className="text-start">
              <h3 className="text-[1rem] font-bold leading-[1.15] text-[var(--ink)]">
                الصفحات
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href="#about"
                    className="text-[0.9rem] text-[var(--muted)] transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                  >
                    من نحن
                  </a>
                </li>
                <li>
                  <a
                    href="#horeca"
                    className="text-[0.9rem] text-[var(--muted)] transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                  >
                    قطاع الأعمال
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-[0.9rem] text-[var(--muted)] transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                  >
                    اتصل بنا
                  </a>
                </li>
              </ul>
            </div>

            {/* Column D: Contact */}
            <div className="text-start">
              <h3 className="text-[1rem] font-bold leading-[1.15] text-[var(--ink)]">
                تواصل
              </h3>
              <ul className="mt-4 space-y-2.5 text-[0.9rem] text-[var(--muted)]">
                <li>
                  <a
                    href={CONTACT.phoneHref}
                    className="inline-flex items-baseline gap-2 transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                  >
                    <span>الهاتف:</span>
                    <span dir="ltr">{CONTACT.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-baseline gap-2 transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                  >
                    <span>واتساب:</span>
                    <span dir="ltr">{CONTACT.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT.emailHref}
                    className="inline-flex items-baseline gap-2 transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                  >
                    <span>البريد:</span>
                    <span dir="ltr">{CONTACT.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom hairline row */}
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--line)] pt-6 text-[0.75rem] text-[var(--muted)] md:flex-row md:items-center md:pe-[64px]">
            <p>
              © 2026 شركة بسمة الكويت للتجارة العامة والوكالات التجارية. جميع
              الحقوق محفوظة.
            </p>
            <p>
              صُنع بواسطة{" "}
              <a
                href={CONTACT.developerUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-block font-medium text-[var(--ink)] underline decoration-[var(--gold)] underline-offset-4 transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
              >
                {CONTACT.developerName}
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button — fixed bottom-left 24px, 56px circle in --spice */}
      <a
        href={CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="راسلنا على واتساب"
        className="fixed bottom-[24px] left-[24px] z-30 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[var(--spice)] text-[var(--card)] transition-all duration-200 ease-out hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.06)] hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        </svg>
      </a>
    </>
  );
}
