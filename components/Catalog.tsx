"use client";

import { useMemo } from "react";
import { CATEGORIES, CATEGORY_MAP, PRODUCTS } from "@/data/products";
import { useCatalog } from "@/components/CatalogContext";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";

export function Catalog() {
  const {
    activeCategory,
    searchQuery,
    setSearchQuery,
    selectCategory,
    resetFilters,
  } = useCatalog();

  const filteredProducts = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      if (activeCategory !== "all" && product.category !== activeCategory) {
        return false;
      }

      if (!trimmed) {
        return true;
      }

      const category = CATEGORY_MAP[product.category];
      const nameArMatch = product.nameAr.toLowerCase().includes(trimmed);
      const nameEnMatch = product.nameEn.toLowerCase().includes(trimmed);
      const categoryArMatch =
        category?.nameAr.toLowerCase().includes(trimmed) ?? false;
      const categoryEnMatch =
        category?.nameEn.toLowerCase().includes(trimmed) ?? false;

      return nameArMatch || nameEnMatch || categoryArMatch || categoryEnMatch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="border-t border-[var(--line)] bg-[var(--paper)] py-[56px] md:py-[96px]"
    >
      <div className="mx-auto max-w-[1400px] px-[24px]">
        <SectionHeading
          id="catalog-heading"
          title="منتجاتنا"
          subtitle={
            <p aria-live="polite" aria-atomic="true">
              <span dir="ltr" className="inline-block font-medium text-[var(--ink)]">
                {filteredProducts.length}
              </span>{" "}
              منتج
            </p>
          }
        />

        {/* Search input above the chips on the right (start in RTL) */}
        <div className="mb-5 flex justify-start">
          <div className="relative w-full max-w-[380px]">
            <label htmlFor="catalog-search" className="sr-only">
              ابحث بالاسم العربي أو الإنجليزي
            </label>
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="ابحث بالاسم العربي أو الإنجليزي..."
              className="h-[44px] w-full rounded-full border border-[var(--line)] bg-[var(--card)] ps-4 pe-11 text-[0.9rem] text-[var(--ink)] placeholder:text-[var(--muted)] transition-colors duration-200 ease-out focus:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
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
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </span>
          </div>
        </div>

        {/* Filter chips row: wraps on desktop, horizontally scrollable on mobile */}
        <div
          role="group"
          aria-label="تصفية حسب القسم"
          className="no-scrollbar mb-8 flex flex-nowrap gap-2.5 overflow-x-auto pb-2 md:mb-10 md:flex-wrap md:overflow-visible md:pb-0"
        >
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => selectCategory("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-[0.875rem] font-medium transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)] ${
              activeCategory === "all"
                ? "border border-[var(--spice)] bg-[var(--spice)] text-[var(--card)]"
                : "border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gold)]"
            }`}
          >
            الكل
          </button>

          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectCategory(category.slug)}
                className={`shrink-0 rounded-full px-4 py-2 text-[0.875rem] font-medium transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)] ${
                  isActive
                    ? "border border-[var(--spice)] bg-[var(--spice)] text-[var(--card)]"
                    : "border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--gold)]"
                }`}
              >
                {category.nameAr}
              </button>
            );
          })}
        </div>

        {/* Product grid or empty state */}
        {filteredProducts.length > 0 ? (
          <div
            key={activeCategory}
            className="catalog-reflow grid grid-cols-2 gap-[24px] md:grid-cols-3 lg:grid-cols-4"
          >
            {filteredProducts.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2px] border border-[var(--line)] bg-[var(--card)] px-6 py-16 text-center">
            <p className="text-[1rem] text-[var(--muted)]">
              لا توجد منتجات في هذا القسم.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center justify-center rounded-full px-4 py-2 text-[0.9rem] font-medium text-[var(--spice)] underline decoration-[var(--gold)] underline-offset-4 transition-opacity duration-200 ease-out hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
            >
              إظهار الكل
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
