"use client";

import Image from "next/image";
import { useState } from "react";

export type PlaceholderAspect = "square" | "4/3" | "hero" | "auto";
export type PlaceholderVariant =
  | "default"
  | "product"
  | "category"
  | "hero"
  | "photo";

type PlaceholderProps = {
  label: string;
  aspect?: PlaceholderAspect;
  variant?: PlaceholderVariant;
  className?: string;
};

const ASPECT_CLASSES: Record<PlaceholderAspect, string> = {
  square: "aspect-square w-full",
  "4/3": "aspect-[4/3] w-full",
  hero: "h-full w-full min-h-[70vh] md:min-h-[82vh]",
  auto: "h-full w-full",
};

export function Placeholder({
  label,
  aspect = "square",
  variant = "default",
  className = "",
}: PlaceholderProps) {
  const variantPadding =
    variant === "product" || variant === "category"
      ? "p-4"
      : variant === "hero"
        ? "p-8"
        : "p-6";

  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center rounded-[2px] border border-dashed border-[var(--line)] bg-[var(--plaster)] text-center ${ASPECT_CLASSES[aspect]} ${variantPadding} ${className}`}
    >
      <span className="max-w-[85%] text-[0.75rem] leading-[1.6] text-[var(--muted)]">
        {label}
      </span>
    </div>
  );
}

type SafeImageProps = {
  src: string;
  alt: string;
  available: boolean;
  label: string;
  aspect?: PlaceholderAspect;
  variant?: PlaceholderVariant;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  placeholderClassName?: string;
};

export function SafeImage({
  src,
  alt,
  available,
  label,
  aspect = "square",
  variant = "default",
  fill = false,
  width,
  height,
  sizes,
  priority = false,
  className = "",
  placeholderClassName = "",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!available || failed) {
    return (
      <Placeholder
        label={label}
        aspect={aspect}
        variant={variant}
        className={placeholderClassName}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        priority={priority}
        className={className}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 800}
      height={height ?? 800}
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

type BrandLogoProps = {
  available: boolean;
  inverted?: boolean;
};

export function BrandLogo({ available, inverted = false }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const src = inverted ? "/brand/logo-white.svg" : "/brand/logo.svg";

  if (available && !failed) {
    return (
      <Image
        src={src}
        alt="شركة بسمة الكويت"
        width={160}
        height={40}
        className="h-[40px] w-auto object-contain"
        priority={!inverted}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className="inline-flex h-[40px] flex-col justify-center leading-none">
      <span
        className={`text-[1.1rem] font-bold leading-[1.15] ${
          inverted ? "text-[var(--paper)]" : "text-[var(--ink)]"
        }`}
      >
        بسمة الكويت
      </span>
      <span
        dir="ltr"
        className={`font-latin mt-[3px] text-[0.6rem] font-normal leading-none ${
          inverted ? "text-[var(--gold)]" : "text-[var(--muted)]"
        }`}
      >
        BASMA KUWAIT
      </span>
    </span>
  );
}
