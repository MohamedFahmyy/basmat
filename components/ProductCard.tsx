"use client";

import { CATEGORY_MAP, type Product } from "@/data/products";
import { useCatalog } from "@/components/CatalogContext";
import { SafeImage } from "@/components/Placeholder";

type ProductCardProps = {
  product: Product;
  className?: string;
};

// Photos should be shot on a plain background, product centred, same crop for every pack.
export function ProductCard({ product, className = "" }: ProductCardProps) {
  const { hasAsset } = useCatalog();
  const categoryNameAr = CATEGORY_MAP[product.category]?.nameAr ?? "";
  const imageAvailable = hasAsset(product.image);

  return (
    <a
      href="#"
      onClick={(event) => event.preventDefault()}
      aria-label={`${product.nameAr} — ${categoryNameAr}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[2px] border border-[var(--line)] bg-[var(--card)] transition-shadow duration-200 ease-out hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--spice)] ${className}`}
    >
      {/* Square image area with 12% padding */}
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--card)] p-[12%]">
        <div className="relative flex h-full w-full items-center justify-center">
          <SafeImage
            src={product.image}
            alt={product.nameAr}
            available={imageAvailable}
            label={product.nameAr}
            aspect="square"
            variant="product"
            fill
            sizes="(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 23vw"
            className="object-contain transition-transform duration-200 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </div>

      {/* Cream footer band — fixed minimum height keeps grid rows aligned */}
      <div className="flex flex-1 flex-col bg-[var(--cream)] px-[16px] pt-[14px] pb-[16px] text-start min-h-[168px]">
        <h3 className="line-clamp-2 text-[1rem] font-bold leading-[1.4] text-[var(--ink)]">
          {product.nameAr}
        </h3>

        <p
          dir="ltr"
          className="font-latin mt-1 line-clamp-1 text-end text-[0.7rem] font-normal text-[var(--muted)]"
        >
          {product.nameEn}
        </p>

        <hr className="my-[10px] border-0 border-t border-[var(--line)]" />

        <div className="flex flex-col gap-1.5">
          {product.retail.length > 0 ? (
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-[1.4]">
              <span className="text-[0.7rem] text-[var(--muted)]">التجزئة</span>
              <span
                dir="ltr"
                className="text-[0.8rem] font-medium text-[var(--ink)]"
              >
                {product.retail.join(" · ")}
              </span>
            </p>
          ) : null}

          {product.horeca.length > 0 ? (
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-[1.4]">
              <span className="text-[0.7rem] text-[var(--muted)]">
                هوتيل ومطاعم
              </span>
              <span
                dir="ltr"
                className="text-[0.8rem] font-medium text-[var(--ink)]"
              >
                {product.horeca.join(" · ")}
              </span>
            </p>
          ) : null}
        </div>
      </div>
    </a>
  );
}
