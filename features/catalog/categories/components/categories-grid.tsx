"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Package } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Locale } from "@/app/lib/types/general-types";

interface Category {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  parent?: { name: string } | null;
}

interface CategoriesGridProps {
  categories: Category[];
  locale?: Locale;
}

export function CategoriesGrid({ categories, locale = "en" }: CategoriesGridProps) {
  const isRtl = locale === "ar";
  const t = useTranslations("CategoriesGrid");

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    direction: isRtl ? "rtl" : "ltr",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateButtons = useCallback((api: NonNullable<typeof emblaApi>) => {
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    updateButtons(emblaApi);
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
    return () => {
      emblaApi.off("select", updateButtons);
      emblaApi.off("reInit", updateButtons);
    };
  }, [emblaApi, updateButtons]);

  const btnClass =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 shadow-md backdrop-blur transition hover:border-primary/50 hover:text-primary disabled:pointer-events-none disabled:opacity-0";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="mx-auto max-w-7xl px-4 py-0 sm:px-6 sm:py-5 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-8 flex items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h2>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            {t("description")}
          </p>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-14 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-7 w-7 text-primary"
            >
              <path
                d="M4 5.5A1.5 1.5 0 0 1 5.5 4h4A1.5 1.5 0 0 1 11 5.5v4A1.5 1.5 0 0 1 9.5 11h-4A1.5 1.5 0 0 1 4 9.5v-4ZM13 5.5A1.5 1.5 0 0 1 14.5 4h4A1.5 1.5 0 0 1 20 5.5v4a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 13 9.5v-4ZM4 14.5A1.5 1.5 0 0 1 5.5 13h4a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 9.5 20h-4A1.5 1.5 0 0 1 4 18.5v-4ZM13 14.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-4Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h3 className="text-base font-semibold text-foreground">
            {t("empty.title")}
          </h3>

          <p className="mt-1 max-w-sm text-sm leading-6 text-muted-foreground">
            {t("empty.description")}
          </p>
        </div>
      ) : (
        /* Embla viewport */
        <div className="relative">
          {/* Left button (دايماً على الشمال الفعلي للشاشة) */}
          <button
            type="button"
            onClick={() => (isRtl ? emblaApi?.scrollNext() : emblaApi?.scrollPrev())}
            disabled={isRtl ? !canNext : !canPrev}
            aria-label={isRtl ? t("next") : t("prev")}
            className={`${btnClass} left-0 -translate-x-1/3`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right button (دايماً على اليمين الفعلي للشاشة) */}
          <button
            type="button"
            onClick={() => (isRtl ? emblaApi?.scrollPrev() : emblaApi?.scrollNext())}
            disabled={isRtl ? !canPrev : !canNext}
            aria-label={isRtl ? t("prev") : t("next")}
            className={`${btnClass} right-0 translate-x-1/3`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

        <div className="overflow-hidden p-1" ref={emblaRef}>
          <div className="flex -ms-3">
            {categories.map((cat) => (
  <div key={cat.id} className="min-w-0 shrink-0 grow-0 basis-auto ps-3">
    <Link
      href={`/categories/${cat.slug}`}
      draggable={false}
      className="group flex h-full w-28 flex-col items-center gap-3
    rounded-t-xl rounded-b-none border-0 p-3
    bg-linear-to-b from-primary/10 via-primary/5 to-background
    transition-all duration-300 ease-out
    hover:-translate-y-1 hover:from-primary/20 hover:via-primary/10
    active:translate-y-0 active:scale-[0.98]
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
    motion-reduce:transition-none motion-reduce:hover:translate-y-0
    sm:w-36 sm:p-4"
    >
      {/* Image */}
      <div
        className="relative aspect-square w-full overflow-hidden rounded-lg
          bg-muted/40 ring-1 ring-inset ring-border/60
          transition-colors duration-300 group-hover:bg-primary/5"
      >
        {cat.logo_url ? (
          <Image
            src={cat.logo_url}
            alt={cat.name}
            fill
            sizes="(min-width: 640px) 144px, 112px"
            draggable={false}
            className="object-contain p-3 transition-transform duration-300
              group-hover:scale-110 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Package className="h-8 w-8 text-muted-foreground" strokeWidth={1.5} />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex min-h-10 w-full flex-col items-center justify-center gap-0.5">
        <h3 className="line-clamp-2 text-center text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
          {cat.name}
        </h3>
        {cat.parent?.name && (
          <span className="line-clamp-1 text-center text-xs text-muted-foreground">
            {cat.parent.name}
          </span>
        )}
      </div>
    </Link>
  </div>
))}
          </div>
        </div>
      </div>
      )}
    </section>
  );
}