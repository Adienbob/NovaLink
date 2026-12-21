"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Brand {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
}

interface BrandsGridProps {
  brands: Brand[];
  locale?: string;
}

export function BrandsGrid({ brands, locale = "en" }: BrandsGridProps) {
  const isArabic = locale === "ar";
  const dir = isArabic ? "rtl" : "ltr";

  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: dir,
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateButtons = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateButtons();
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
    emblaApi.on("scroll", updateButtons);
    return () => {
      emblaApi.off("select", updateButtons);
      emblaApi.off("reInit", updateButtons);
      emblaApi.off("scroll", updateButtons);
    };
  }, [emblaApi, updateButtons]);

  return (
    <section
      dir={dir}
      className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8"
    >
      {brands.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="text-sm font-medium text-foreground">
            {isArabic
              ? "لا توجد علامات تجارية متاحة حاليًا"
              : "No brands available right now"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {isArabic
              ? "يرجى العودة لاحقًا لاستكشاف العلامات التجارية."
              : "Please check back later to explore our brands."}
          </p>
        </div>
      ) : (
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef} dir={dir}>
            <div className="flex gap-3 sm:gap-4">
              {brands.map((brand) => (
                <Link
                  key={brand.id}
                  href={`/${locale}/brands/${brand.slug}`}
                  className="group flex h-16 w-28 shrink-0 items-center justify-center rounded-lg p-2 transition-all duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-[72px] sm:w-32"
                >
                  <div className="flex h-full w-full items-center justify-center rounded-md bg-gradient-to-b from-slate-300 from-0% via-slate-100 via-75% to-white to-100% p-2">
                    {brand.logo_url ? (
                      <div className="relative h-full w-full">
                        <Image
                          src={brand.logo_url}
                          alt={brand.name}
                          fill
                          sizes="128px"
                          draggable={false}
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <span className="truncate text-xs font-semibold text-slate-700">
                        {brand.name}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canScrollPrev}
            aria-label={isArabic ? "السابق" : "Previous"}
            className="absolute start-0 top-1/2 hidden -translate-y-1/2 rounded-full border bg-background p-1.5 shadow transition-opacity disabled:opacity-0 sm:block"
          >
            <ChevronLeft className="size-4 rtl:rotate-180" />
          </button>

          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canScrollNext}
            aria-label={isArabic ? "التالي" : "Next"}
            className="absolute end-0 top-1/2 hidden -translate-y-1/2 rounded-full border bg-background p-1.5 shadow transition-opacity disabled:opacity-0 sm:block"
          >
            <ChevronRight className="size-4 rtl:rotate-180" />
          </button>
        </div>
      )}
    </section>
  );
}