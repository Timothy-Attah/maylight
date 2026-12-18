"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  count: number;
  title: string;
  images?: string[];
};

/** Bottom auto-sliding strip */
export function ProjectGallery({ count, title, images = [] }: Props) {
  const slides =
    images.length > 0
      ? images
      : Array.from({ length: Math.max(count, 4) }, (_, i) => `placeholder-${i}`);
  const [selected, setSelected] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true },
    [
      Autoplay({
        delay: 2800,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-3">
          {slides.map((src, i) => (
            <div
              key={i}
              className="min-w-0 shrink-0 grow-0 basis-[70%] sm:basis-[40%] lg:basis-[28%]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-navy-300">
                {src.startsWith("placeholder") ? (
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(${120 + i * 30}deg, #94a3b8 0%, #64748b 50%, #475569 100%)`,
                    }}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt={`${title} ${i + 1}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`h-1.5 rounded-full transition-all ${
              selected === i ? "w-7 bg-navy-800" : "w-2.5 bg-navy-300"
            }`}
          />
        ))}
      </div>
      <p className="sr-only">
        {title} gallery slide {selected + 1}
      </p>
    </div>
  );
}

/** Top mosaic gallery */
export function ProjectMosaic({
  count,
  images = [],
}: {
  count: number;
  images?: string[];
}) {
  const total = Math.max(count, images.length, 7);
  const slots = Array.from({ length: total }, (_, i) => images[i] || null);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-3">
        <div className="relative aspect-[4/3] overflow-hidden bg-navy-300 md:col-span-7 md:aspect-auto md:min-h-[420px]">
          {slots[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={slots[0]} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-navy-400 via-navy-500 to-navy-700" />
          )}
          <span className="absolute bottom-4 left-4 text-[11px] font-medium uppercase tracking-wider text-white/50">
            Project image 1
          </span>
        </div>
        <div className="grid gap-3 md:col-span-5 md:grid-rows-2">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="relative aspect-[16/10] overflow-hidden bg-navy-300 md:aspect-auto"
            >
              {slots[n] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={slots[n]!} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(${100 + n * 40}deg, #a8b4c4, #64748b)`,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {Array.from({ length: Math.min(5, Math.max(total - 3, 0)) }, (_, i) => (
          <div key={i} className="relative aspect-[4/3] overflow-hidden bg-navy-300">
            {slots[i + 3] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={slots[i + 3]!} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(${140 + i * 25}deg, #94a3b8, #475569)`,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
