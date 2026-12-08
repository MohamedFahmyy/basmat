"use client";

import { useCatalog } from "@/components/CatalogContext";
import { SafeImage } from "@/components/Placeholder";
import { SectionHeading } from "@/components/SectionHeading";

const TOP_CATEGORY_TILES = [
  { slug: "spices", title: "البهارات المفردة" },
  { slug: "blends", title: "الخلطات والتوابل" },
  { slug: "herbs", title: "الأعشاب المجففة" },
  { slug: "legumes", title: "البقوليات والحبوب" },
  { slug: "sauces", title: "الصلصات والمخللات" },
] as const;

export function CategoryTiles() {
  const { selectCategory, hasAsset } = useCatalog();

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="bg-[var(--plaster)] py-[56px] md:py-[96px]"
    >
      <div className="mx-auto max-w-[1400px] px-[24px]">
        <SectionHeading
          id="categories-heading"
          eyebrow="CATEGORIES"
          title="الأقسام"
        />

        <div className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-5 md:gap-[24px] md:overflow-visible md:pb-0">
          {TOP_CATEGORY_TILES.map((tile) => {
            const imagePath = `/categories/${tile.slug}.jpg`;
            return (
              <button
                key={tile.slug}
                type="button"
                onClick={() => selectCategory(tile.slug, { scroll: true })}
                className="group shrink-0 w-[68vw] max-w-[240px] snap-start md:w-auto md:max-w-none text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--spice)] rounded-[2px]"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[2px] border border-[var(--line)] bg-[var(--card)] p-2 transition-shadow duration-200 ease-out group-hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.06)]">
                  <SafeImage
                    src={imagePath}
                    alt={tile.title}
                    available={hasAsset(imagePath)}
                    label={tile.title}
                    aspect="square"
                    variant="category"
                    fill
                    sizes="(max-width: 768px) 68vw, 20vw"
                    className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <span className="mt-3 inline-flex flex-col items-center">
                  <span className="text-[0.9rem] font-medium text-[var(--ink)] transition-colors duration-200 ease-out group-hover:text-[var(--spice)]">
                    {tile.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-[1px] w-full origin-center scale-x-0 bg-[var(--gold)] transition-transform duration-200 ease-out group-hover:scale-x-100"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
