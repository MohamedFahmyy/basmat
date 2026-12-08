"use client";

import Image from "next/image";
import { useState } from "react";
import { useCatalog } from "@/components/CatalogContext";
import { SafeImage } from "@/components/Placeholder";
import { SectionHeading } from "@/components/SectionHeading";

const CERTIFICATIONS = [
  { label: "HACCP", src: "/brand/haccp.svg" },
  { label: "ISO 9001", src: "/brand/iso9001.svg" },
  { label: "FDA", src: "/brand/fda.svg" },
] as const;

function CertificationBadge({
  label,
  src,
  available,
}: {
  label: string;
  src: string;
  available: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (available && !failed) {
    return (
      <div className="flex h-[44px] min-w-[104px] items-center justify-center rounded-[2px] border border-[var(--gold)] bg-[var(--paper)] px-4">
        <Image
          src={src}
          alt={label}
          width={72}
          height={28}
          className="h-[26px] w-auto object-contain"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="flex h-[44px] min-w-[104px] items-center justify-center rounded-[2px] border border-[var(--gold)] bg-transparent px-5 text-center">
      <span
        dir="ltr"
        className="font-latin text-[0.75rem] font-normal text-[var(--ink)]"
      >
        {label}
      </span>
    </div>
  );
}

export function AboutSection() {
  const { hasAsset } = useCatalog();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-[72px] bg-[var(--plaster)] py-[56px] md:py-[96px]"
    >
      <div className="mx-auto max-w-[1400px] px-[24px]">
        <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-2 lg:gap-[64px]">
          {/* Text column (Right / start in RTL) */}
          <div className="text-start">
            <SectionHeading id="about-heading" title="من نحن" />

            <div className="space-y-5 text-[1rem] leading-[1.8] text-[var(--ink)]">
              <p>
                تعمل شركة بسمة الكويت للتجارة العامة والوكالات التجارية في توريد
                وتوزيع البهارات والأعشاب المجففة والخلطات والتوابل والبقوليات
                ومنتجات المؤونة لتجار التجزئة والمطاعم والفنادق في الكويت.
              </p>
              <p className="text-[var(--muted)]">
                تتوفر المنتجات بصيغ تعبئة تناسب مختلف الاستخدامات، بين عبوات
                التجزئة بالجرامات المخصصة للأرفف، وعبوات الكيلو والأحجام الكبيرة
                المعدّة لاحتياجات المطابخ التجارية.
              </p>
            </div>

            {/* Trust badges strip */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {CERTIFICATIONS.map((badge) => (
                <CertificationBadge
                  key={badge.label}
                  label={badge.label}
                  src={badge.src}
                  available={hasAsset(badge.src)}
                />
              ))}
            </div>
          </div>

          {/* Image placeholder column (Left / end in RTL) */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[var(--line)] bg-[var(--card)]">
            <SafeImage
              src="/about/company.jpg"
              alt="شركة بسمة الكويت للتجارة العامة والوكالات التجارية"
              available={hasAsset("/about/company.jpg")}
              label="شركة بسمة الكويت"
              aspect="4/3"
              variant="photo"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
