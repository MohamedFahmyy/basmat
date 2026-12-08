"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useCatalog } from "@/components/CatalogContext";
import { BrandLogo } from "@/components/Placeholder";

const NAV_LINKS = [
  { label: "المنتجات", href: "#catalog" },
  { label: "الأقسام", href: "#categories" },
  { label: "من نحن", href: "#about" },
  { label: "قطاع الأعمال", href: "#horeca" },
  { label: "اتصل بنا", href: "#contact" },
] as const;

export function Header() {
  const { searchQuery, setSearchQuery, submitSearch, hasAsset } = useCatalog();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleDesktopSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitSearch(searchQuery);
  };

  const handleMobileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    submitSearch(searchQuery);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[72px] w-full border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--paper)_92%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-[24px]">
          {/* Start (Right in RTL): Company logo */}
          <a
            href="#top"
            aria-label="شركة بسمة الكويت — الصفحة الرئيسية"
            className="shrink-0 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--spice)]"
          >
            <BrandLogo available={hasAsset("/brand/logo.svg")} />
          </a>

          {/* Centre (Desktop >= 900px): Search input */}
          <form
            role="search"
            onSubmit={handleDesktopSubmit}
            className="hidden min-[900px]:flex flex-1 max-w-[360px] items-center"
          >
            <label htmlFor="header-search" className="sr-only">
              ابحث بالاسم العربي أو الإنجليزي
            </label>
            <div className="relative flex w-full items-center">
              <input
                id="header-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="ابحث بالاسم العربي أو الإنجليزي..."
                className="h-[40px] w-full rounded-full border border-[var(--line)] bg-[var(--card)] ps-4 pe-10 text-[0.875rem] text-[var(--ink)] placeholder:text-[var(--muted)] transition-colors duration-200 ease-out focus:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
              />
              <button
                type="submit"
                aria-label="بحث"
                className="absolute end-1.5 flex h-[30px] w-[30px] items-center justify-center rounded-full text-[var(--muted)] transition-colors duration-200 ease-out hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--spice)]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </button>
            </div>
          </form>

          {/* End (Left in RTL, Desktop >= 900px): Nav links + CTA */}
          <div className="hidden min-[900px]:flex items-center gap-6 shrink-0">
            <nav aria-label="التنقل الرئيسي" className="flex items-center gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative py-1 text-[0.9rem] font-medium text-[var(--ink)] transition-colors duration-200 ease-out hover:text-[var(--spice)] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-center after:scale-x-0 after:bg-[var(--gold)] after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--spice)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="inline-flex h-[40px] items-center justify-center rounded-full bg-[var(--spice)] px-5 text-[0.875rem] font-medium text-[var(--card)] transition-opacity duration-200 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
            >
              اطلب عرض سعر
            </a>
          </div>

          {/* Mobile (< 900px): Hamburger trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="فتح القائمة"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-sheet"
            className="flex min-[900px]:hidden h-[42px] w-[42px] items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile full-height right-side sheet */}
      {menuOpen ? (
        <div
          className="fixed inset-0 z-50 min-[900px]:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="القائمة الرئيسية"
          id="mobile-menu-sheet"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[var(--ink)]/40"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Right-side drawer (start-0 in RTL) */}
          <div className="fixed inset-y-0 start-0 flex h-full w-full max-w-[340px] flex-col border-e border-[var(--line)] bg-[var(--paper)] p-6">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
              <BrandLogo available={hasAsset("/brand/logo.svg")} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="إغلاق القائمة"
                className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <form
              role="search"
              onSubmit={handleMobileSubmit}
              className="mt-6"
            >
              <label htmlFor="mobile-search" className="sr-only">
                ابحث بالاسم العربي أو الإنجليزي
              </label>
              <div className="relative flex items-center">
                <input
                  id="mobile-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="ابحث بالاسم العربي أو الإنجليزي..."
                  className="h-[44px] w-full rounded-full border border-[var(--line)] bg-[var(--card)] ps-4 pe-11 text-[0.9rem] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                />
                <button
                  type="submit"
                  aria-label="بحث"
                  className="absolute end-1.5 flex h-[34px] w-[34px] items-center justify-center rounded-full text-[var(--muted)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--spice)]"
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
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                </button>
              </div>
            </form>

            <nav
              aria-label="التنقل الرئيسي للجوال"
              className="mt-6 flex flex-1 flex-col divide-y divide-[var(--line)]"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-4 text-[1.05rem] font-medium text-[var(--ink)] transition-colors duration-200 ease-out hover:text-[var(--spice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-[var(--line)]">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex h-[46px] w-full items-center justify-center rounded-full bg-[var(--spice)] px-6 text-[0.95rem] font-medium text-[var(--card)] transition-opacity duration-200 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
              >
                اطلب عرض سعر
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
