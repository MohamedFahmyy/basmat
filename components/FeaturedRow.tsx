"use client";

import { useRef } from "react";
import { FEATURED_PRODUCTS } from "@/data/products";
import { useCatalog } from "@/components/CatalogContext";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";

export function FeaturedRow() {
  const { selectCategory } = useCatalog();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const node = trackRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const step = Math.max(280, Math.round(node.clientWidth * 0.72));
    // In RTL, scrolling forward (next) moves left (negative), scrolling backward (prev) moves right (positive).
    const delta = direction === "next" ? -step : step;
    node.scrollBy({
      left: delta,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="bg-[var(--paper)] py-[56px] md:py-[96px]"
    >
      <div className="mx-auto max-w-[1400px] px-[24px]">
        <SectionHeading
          id="featured-heading"
          title="مختارات"
          action={
            <a
              href="#catalog"
              onClick={(event) => {
                event.preventDefault();
                selectCategory("all", { scroll: true });
              }}
              className="relative py-1 text-[0.9rem] font-medium text-[var(--ink)] transition-colors duration-200 ease-out hover:text-[var(--spice)] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--spice)]"
            >
              عرض الكل
            </a>
          }
        />

        <div className="relative">
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-[24px] overflow-x-auto snap-x snap-mandatory pb-2"
          >
            {FEATURED_PRODUCTS.map((item) => (
              <div
                key={item.slug}
                className="w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-[290px] lg:w-[310px]"
              >
                <ProductCard product={item} />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="المنتجات السابقة"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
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
              onClick={() => scrollTrack("next")}
              aria-label="المنتجات التالية"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-colors duration-200 ease-out hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)]"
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
          </div>
        </div>
      </div>
    </section>
  );
}
